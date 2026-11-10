import re
import json
import logging
from typing import List, Dict, Any, Tuple
from sqlalchemy.orm import Session

from app.models.candidate import Candidate
from app.models.job import JobPost
from app.models.match import JobMatch

logger = logging.getLogger("matching_engine")

class MatchingEngine:
    """
    Intelligent SAP Job Matching Engine.
    Evaluates:
    - SAP Module compatibility (35%)
    - Relevant SAP Experience (25%) + Strict Eligibility Validation
    - Technical Skills overlap (20%)
    - Location preference (10%)
    - Job Title relevance (10%)
    Total: 0 to 100
    """

    @classmethod
    def evaluate_sap_module(cls, candidate: Candidate, job: JobPost) -> float:
        """Weight: 35%"""
        score = 0.0
        job_module = (job.required_sap_module or "").strip().lower()
        job_title = (job.title or "").lower()
        cand_primary = (candidate.primary_sap_module or "").strip().lower()
        cand_secondaries = [m.lower() for m in candidate.secondary_sap_modules]

        # Exact primary module match
        if cand_primary in job_module or job_module in cand_primary:
            score = 35.0
        # Primary module in job title or description
        elif cand_primary in job_title or (candidate.primary_sap_module.upper() in job.description):
            score = 32.0
        # Secondary module match
        elif any(sec in job_module or sec in job_title for sec in cand_secondaries):
            score = 25.0
        # Partial SAP overlap
        elif "sap" in job_module and "sap" in cand_primary:
            score = 10.0
        else:
            score = 0.0

        return min(35.0, score)

    @classmethod
    def evaluate_experience(cls, candidate: Candidate, job: JobPost) -> Tuple[float, bool, str]:
        """
        Weight: 25%
        Treats experience as an eligibility condition, not just ranking factor!
        Flags jobs that exceed candidate's max or fall below min.
        """
        score = 0.0
        is_eligible = True
        reason = "Eligible: Required experience aligns with candidate's qualifications."

        cand_rel_exp = candidate.relevant_sap_experience_years
        cand_total_exp = candidate.total_experience_years
        cand_min_target = candidate.min_target_experience
        cand_max_target = candidate.max_target_experience

        req_min = job.required_min_exp
        req_max = job.required_max_exp if job.required_max_exp > 0 else (req_min + 3.0)

        # 1. Eligibility Check: Exceeds candidate's max or below candidate's min
        if req_min > cand_max_target:
            is_eligible = False
            reason = f"Ineligible: Job requires minimum {req_min:.1f} years, exceeding candidate's target maximum of {cand_max_target:.1f} years."
            score = 5.0
        elif req_max < cand_min_target and req_max > 0:
            is_eligible = False
            reason = f"Ineligible: Job maximum experience of {req_max:.1f} years is below candidate's target minimum of {cand_min_target:.1f} years (overqualified)."
            score = 8.0
        else:
            # Experience is eligible - calculate nuanced score (max 25.0)
            # Perfect fit: candidate experience is comfortably within [req_min, req_max]
            if req_min <= cand_rel_exp <= req_max:
                score = 25.0
                reason = f"Eligible: Candidate's {cand_rel_exp:.1f} years relevant experience fits the required {req_min:.1f}–{req_max:.1f} years perfectly."
            elif cand_total_exp >= req_min and cand_rel_exp >= (req_min - 0.5):
                score = 22.0
                reason = f"Eligible: Candidate's total experience ({cand_total_exp:.1f} yrs) meets the {req_min:.1f} years requirement."
            elif cand_rel_exp >= req_min:
                score = 20.0
                reason = f"Eligible: Candidate meets or exceeds minimum requirement of {req_min:.1f} years."
            else:
                score = 15.0
                reason = f"Eligible: Candidate experience ({cand_rel_exp:.1f} yrs) is near the required {req_min:.1f} years."

        return min(25.0, score), is_eligible, reason

    @classmethod
    def evaluate_skills(cls, candidate: Candidate, job: JobPost) -> Tuple[float, List[str]]:
        """
        Weight: 20%
        Matches candidate skills and keywords against job description.
        """
        desc_lower = (job.description or "").lower()
        matched_skills: List[str] = []

        # Collect candidate skills
        cand_skill_names = [s.skill_name for s in candidate.skills]
        cand_keywords = candidate.search_keywords

        all_target_terms = set(cand_skill_names + cand_keywords)
        if not all_target_terms:
            return 10.0, []

        for term in all_target_terms:
            pattern = r'\b' + re.escape(term.lower()) + r'\b'
            if re.search(pattern, desc_lower):
                matched_skills.append(term)

        # Ratio of matched skills
        match_ratio = len(matched_skills) / max(len(all_target_terms), 1)
        score = min(20.0, match_ratio * 30.0)  # scale up gracefully
        if matched_skills and score < 8.0:
            score = 8.0  # baseline if at least one prominent skill matched

        return min(20.0, score), matched_skills

    @classmethod
    def evaluate_location(cls, candidate: Candidate, job: JobPost) -> float:
        """Weight: 10%"""
        job_loc = (job.location or "").lower()
        job_mode = (job.work_mode or "").lower()

        # If job is remote and candidate accepts remote
        if "remote" in job_mode or "remote" in job_loc:
            if "remote" in [m.lower() for m in candidate.preferred_work_modes]:
                return 10.0

        # Current location exact match
        cand_curr = candidate.current_location.lower()
        if cand_curr in job_loc or job_loc in cand_curr:
            return 10.0

        # Preferred locations match
        for pref in candidate.preferred_locations:
            if pref.lower() in job_loc or job_loc in pref.lower():
                return 9.0

        # Cross India location or undefined
        if "india" in job_loc:
            return 5.0

        return 2.0

    @classmethod
    def evaluate_job_title(cls, candidate: Candidate, job: JobPost) -> float:
        """Weight: 10%"""
        title_lower = (job.title or "").lower()
        cand_module = candidate.primary_sap_module.lower()

        # Module mentioned in job title
        if cand_module in title_lower or cand_module.replace("sap ", "") in title_lower:
            return 10.0

        # Consultant / Architect / Lead matching
        if any(role in title_lower for role in ["consultant", "developer", "lead", "specialist", "engineer"]):
            if "sap" in title_lower:
                return 7.0

        return 3.0

    @classmethod
    def classify_match(cls, score: float) -> str:
        """
        85–100: Excellent Match
        70–84: Good Match
        50–69: Moderate Match
        Below 50: Not Recommended
        """
        if score >= 85.0:
            return "Excellent Match"
        elif score >= 70.0:
            return "Good Match"
        elif score >= 50.0:
            return "Moderate Match"
        else:
            return "Not Recommended"

    @classmethod
    def evaluate_candidate_for_job(cls, candidate: Candidate, job: JobPost) -> Dict[str, Any]:
        """Computes comprehensive score and returns match dictionary."""
        mod_score = cls.evaluate_sap_module(candidate, job)
        exp_score, is_eligible, elig_reason = cls.evaluate_experience(candidate, job)
        skills_score, matched_skills = cls.evaluate_skills(candidate, job)
        loc_score = cls.evaluate_location(candidate, job)
        title_score = cls.evaluate_job_title(candidate, job)

        # Total calculated score (0 to 100)
        raw_score = mod_score + exp_score + skills_score + loc_score + title_score
        total_score = round(min(100.0, max(0.0, raw_score)), 1)

        # Penalize overall score if ineligible
        if not is_eligible and total_score > 60.0:
            total_score = 45.0  # Demote ineligible matches below recommended

        classification = cls.classify_match(total_score)

        return {
            "match_score": total_score,
            "sap_module_score": round(mod_score, 1),
            "experience_score": round(exp_score, 1),
            "skills_score": round(skills_score, 1),
            "location_score": round(loc_score, 1),
            "title_score": round(title_score, 1),
            "match_classification": classification,
            "is_eligible": is_eligible,
            "eligibility_reason": elig_reason,
            "matched_skills": matched_skills
        }

    @classmethod
    def run_all_matches(cls, db: Session) -> List[JobMatch]:
        """
        Iterates over all active candidates and active jobs, creates or updates JobMatch records.
        """
        candidates = db.query(Candidate).filter(Candidate.is_active == True).all()
        jobs = db.query(JobPost).filter(JobPost.is_active == True).all()

        saved_matches: List[JobMatch] = []

        # Pre-fetch all existing matches into memory for instant O(1) matching
        existing_matches_map = {
            (m.candidate_id, m.job_id): m for m in db.query(JobMatch).all()
        }

        for cand in candidates:
            for job in jobs:
                eval_res = cls.evaluate_candidate_for_job(cand, job)

                # Find existing match in O(1) memory map
                existing_match = existing_matches_map.get((cand.id, job.id))

                if existing_match:
                    existing_match.match_score = eval_res["match_score"]
                    existing_match.sap_module_score = eval_res["sap_module_score"]
                    existing_match.experience_score = eval_res["experience_score"]
                    existing_match.skills_score = eval_res["skills_score"]
                    existing_match.location_score = eval_res["location_score"]
                    existing_match.title_score = eval_res["title_score"]
                    existing_match.match_classification = eval_res["match_classification"]
                    existing_match.is_eligible = eval_res["is_eligible"]
                    existing_match.eligibility_reason = eval_res["eligibility_reason"]
                    existing_match.matched_skills = eval_res["matched_skills"]
                    saved_matches.append(existing_match)
                else:
                    new_match = JobMatch(
                        candidate_id=cand.id,
                        job_id=job.id,
                        match_score=eval_res["match_score"],
                        sap_module_score=eval_res["sap_module_score"],
                        experience_score=eval_res["experience_score"],
                        skills_score=eval_res["skills_score"],
                        location_score=eval_res["location_score"],
                        title_score=eval_res["title_score"],
                        match_classification=eval_res["match_classification"],
                        is_eligible=eval_res["is_eligible"],
                        eligibility_reason=eval_res["eligibility_reason"]
                    )
                    new_match.matched_skills = eval_res["matched_skills"]
                    db.add(new_match)
                    saved_matches.append(new_match)

        db.commit()
        logger.info(f"Evaluated and updated {len(saved_matches)} matches across {len(candidates)} candidates and {len(jobs)} jobs.")
        return saved_matches

