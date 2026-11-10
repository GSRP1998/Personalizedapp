import re
import urllib.request
import urllib.parse

def fetch_live_linkedin_jobs(keyword="SAP FICO", location="India", limit=5):
    encoded_kw = urllib.parse.quote(keyword)
    encoded_loc = urllib.parse.quote(location)
    url = f"https://www.linkedin.com/jobs-guest/jobs/api/seeMoreJobPostings/search?keywords={encoded_kw}&location={encoded_loc}"
    
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
        'Accept-Language': 'en-US,en;q=0.9',
    }
    
    req = urllib.request.Request(url, headers=headers)
    results = []
    
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            html = resp.read().decode('utf-8', errors='ignore')
            cards = html.split('<li')
            
            for card in cards[1:]:
                # Title
                title_m = re.search(r'class="base-search-card__title"[^>]*>[\s\n]*([^<]+)', card)
                # Company
                comp_m = re.search(r'class="base-search-card__subtitle"[^>]*>(?:<a[^>]*>)?[\s\n]*([^<\n\r]+)', card)
                # Location
                loc_m = re.search(r'class="job-search-card__location"[^>]*>[\s\n]*([^<\n\r]+)', card)
                # Job URL & ID
                url_m = re.search(r'href="(https://[a-z]+\.linkedin\.com/jobs/view/[^"?]+)', card)
                id_m = re.search(r'/view/.*?([0-9]{8,12})', card)

                if title_m and url_m:
                    job_id = id_m.group(1) if id_m else re.search(r'([0-9]{8,12})', url_m.group(1)).group(1)
                    title = title_m.group(1).strip()
                    comp = comp_m.group(1).strip() if comp_m else "Enterprise Hiring"
                    loc = loc_m.group(1).strip() if loc_m else location
                    job_url = f"https://www.linkedin.com/jobs/view/{job_id}"
                    
                    results.append({
                        "job_id": job_id,
                        "title": title,
                        "company": comp,
                        "location": loc,
                        "job_url": job_url
                    })
                    if len(results) >= limit:
                        break
    except Exception as e:
        print(f"Error fetching live LinkedIn jobs: {e}")
        
    return results

if __name__ == "__main__":
    jobs = fetch_live_linkedin_jobs("SAP FICO", "Hyderabad", 5)
    print(f"Fetched {len(jobs)} live jobs:")
    for j in jobs:
        print(j)
