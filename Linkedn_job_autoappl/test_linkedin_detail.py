import urllib.request
import re

url = "https://www.linkedin.com/jobs-guest/jobs/api/jobPosting/4486580795"
req = urllib.request.Request(url, headers={
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
})

with urllib.request.urlopen(req, timeout=10) as resp:
    html = resp.read().decode('utf-8', errors='ignore')

title_m = re.search(r'class="top-card-layout__title[^"]*"[^>]*>([^<]+)', html)
comp_m = re.search(r'class="topcard__org-name-link[^"]*"[^>]*>([^<]+)', html) or re.search(r'class="topcard__flavor[^"]*"[^>]*>([^<]+)', html)
desc_m = re.search(r'class="show-more-less-html__markup[^"]*"[^>]*>(.*?)</div>', html, re.DOTALL)

print("Title:", title_m.group(1).strip() if title_m else "N/A")
print("Company:", comp_m.group(1).strip() if comp_m else "N/A")
if desc_m:
    clean = re.sub(r'<[^>]+>', ' ', desc_m.group(1)).strip()
    print("Description snippet:", clean[:200])
