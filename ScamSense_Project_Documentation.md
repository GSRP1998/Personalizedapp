# 🛡️ ScamSense — Complete Project Documentation & Specifications

**Project Name:** ScamSense Mobile Application  
**Target Audience:** Teens & Gen-Z (Digital Safety & Financial Literacy)  
**Version:** 2.4  
**Date:** October 10, 2026  

---

## 1. Executive Summary

**ScamSense** is an AI-era scam detection and investment literacy mobile application created for teenagers and young adults. As digital fraud, phishing, fake job offers, and crypto traps become increasingly sophisticated, ScamSense empowers teens with real-time heuristic AI pattern scanning to detect scam messages, URLs, and screenshots, paired with gamified financial literacy.

### Primary Goals:
- 🛡️ **Detect Scams Instantly**: Analyze suspicious SMS, DMs, emails, URLs, and screenshot images.
- 🎓 **Build Safety Skills**: Teach users how to recognize psychological urgency and manipulation tactics.
- 📈 **Invest Wisely**: Educate Gen-Z on compound growth, avoiding get-rich-quick Ponzi traps, and safe money habits.
- 🏆 **Gamified Defense**: Earn XP points, level up Safety Ratings, and contribute to a community threat database.

---

## 2. Technical Specifications & Stack

| Component | Technical Details |
| :--- | :--- |
| **Frontend Framework** | React 19 (ES Modules syntax) |
| **Styling & UI Tokens** | Vanilla CSS3, Custom Glassmorphism System, Google Fonts (`Outfit`, `Plus Jakarta Sans`) |
| **Iconography** | Lucide React Icons (`Shield`, `Bell`, `BookOpen`, `Search`, `ShieldAlert`, `Award`, `User`) |
| **Build Tooling** | Vite 8.3 with HMR |
| **Mobile Native Runtime** | Capacitor 8 (Android Native Platform Integration) |
| **Offline Operation** | Progressive Web App Service Worker (`sw.js`) with Network-First strategy |
| **Compiled Artifact** | `ScamSense.apk` (5.5 MB standalone Android Executable) |

---

## 3. System Architecture & Workflow

```
[User Input (Text, URL, Screenshot)]
              │
              ▼
[Input Normalizer & OCR Extractor]
              │
              ▼
[Dual Heuristic & Pattern AI Engine]
              │
              ├── Urgency & Panic Detection (+25)
              ├── Upfront Fee / Prize Hook (+30)
              ├── Phishing Domain Inspector (+30)
              └── Crypto / Task Scam Scanner (+25)
              │
              ▼
[Risk Score Calculation (0 - 100%)]
              │
      ┌───────┴───────┬──────────────┬──────────────┐
      ▼               ▼              ▼              ▼
[High Risk]    [Be Careful]      [Verify]      [Looks Safe]
 (≥ 50%)       (25% - 49%)      (6% - 24%)      (0% - 5%)
      │               │              │              │
      └───────┬───────┴──────────────┴──────────────┘
              ▼
[Red Flags Breakdown & AI Explanation]
              │
              ▼
[Community Reporting (+30 XP) & Literacy Game]
```

---

## 4. Heuristic AI Analysis Rules

The risk engine evaluates content across 5 primary safety vectors:

1. **Urgency & Panic Tactics (+25 Risk Score)**
   - Flags pressure keywords: *"urgent"*, *"immediately"*, *"within 15 mins"*, *"suspended"*, *"account locked"*, *"action required"*.
2. **Financial Fee & Prize Traps (+30 Risk Score)**
   - Flags upfront payment demands: *"won"*, *"congratulations"*, *"₹50,000"*, *"$50,000"*, *"processing fee"*, *"pay ₹999"*.
3. **Phishing Link & Typosquatting (+30 Risk Score)**
   - Flags suspicious tlds (`.tk`, `.info`, `.xyz`, `.top`) and deceptive authentication endpoints (`login-verify`, `billing-update`).
4. **Crypto & Remote Job Scams (+25 Risk Score)**
   - Flags impossible returns: *"300% daily return"*, *"secret trading bot"*, *"pay deposit to start work"*.
5. **Authentic Safeguard Deductions (-50 Risk Score)**
   - Recognizes standard bank OTP disclaimers (*"will never ask for OTP"*) and educational domains (`.edu`, `.gov`).

---

## 5. Verdict Levels Standard

| Verdict | Risk Range | Color Badge | Recommended User Action |
| :--- | :--- | :--- | :--- |
| **High Risk** | `50% - 98%` | 🚨 Red | **Do NOT click links.** Block sender & report to community DB. |
| **Be Careful** | `25% - 49%` | ⚠️ Orange | Exercise caution. Double check sender email/domain manually. |
| **Verify** | `6% - 24%` | ❓ Blue | Check official website manually by typing URL. |
| **Looks Safe** | `0% - 5%` | ✅ Green | No red flags found. Maintain digital hygiene. |

---

## 6. Key Application Files

- `src/components/DirectMobileApp.jsx`: Main mobile application UI matching reference design.
- `src/data/mockData.js`: Heuristic AI rule engine, preset scam samples, and literacy modules.
- `src/components/ProcessFlow.jsx`: 7-Step scam defense interactive workflow.
- `src/components/RealWorldSimulator.jsx`: Interactive *"Spot the Scam"* decision game.
- `src/components/LearningHub.jsx`: Teen financial & crypto literacy lesson cards.
- `ScamSense.apk`: Compiled Android APK executable (5.5 MB).

---

## 7. How to Install & Run

### Android Emulator / Device:
1. Open Android Emulator.
2. Drag and drop `ScamSense.apk` onto the emulator screen.
3. Tap **ScamSense** to launch.

### Web Browser Dev Server:
```bash
npm run dev
# Open http://localhost:5173/ in browser
```
