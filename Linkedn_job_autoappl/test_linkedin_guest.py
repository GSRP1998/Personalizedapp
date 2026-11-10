import urllib.request
import re

def test_linkedin_guest():
    modules = ["SAP FICO", "SAP MM", "SAP ABAP", "SAP SD"]
    for mod in modules:
        url = f"https://www.linkedin.com/jobs-guest/jobs/api/seeMoreJobPostings/search?keywords={urllib.parse.quote(mod)}&location=India"
        req = urllib.request.Request(url, headers={
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
        })
        try:
            with urllib.request.urlopen(req, timeout=10) as resp:
                html = resp.read().decode('utf-8', errors='ignore')
                cards = html.split('<li')
                print(f"=== Module: {mod} (cards: {len(cards)}) ===")
                for card in cards[1:4]:
                    title_m = re.search(r'class="base-search-card__title"[^>]*>[\s\n]*([^<]+)', card)
                    comp_m = re.search(r'class="base-search-card__subtitle"[^>]*>(?:<a[^>]*>)?[\s\n]*([^<\n\r]+)', card)
                    loc_m = re.search(r'class="job-search-card__location"[^>]*>[\s\n]*([^<\n\r]+)', card)
                    url_m = re.search(r'href="(https://[a-z]+\.linkedin\.com/jobs/view/[^"?]+)', card)
                    
                    if title_m and url_m:
                        title = title_m.group(1).strip()
                        comp = comp_m.group(1).strip() if comp_m else "Enterprise Hiring"
                        loc = loc_m.group(1).strip() if loc_m else "India"
                        job_url = url_m.group(1).strip()
                        print(f" -> {title} @ {comp} | {loc} | {job_url}")
        except Exception as e:
            print(f"Error for {mod}: {e}")

if __name__ == "__main__":
    test_linkedin_guest()

