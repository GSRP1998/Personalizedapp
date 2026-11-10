import requests

res = requests.get('http://127.0.0.1:8000/api/candidates')
data = res.json()
print(f"Total candidates: {len(data)}")
for c in data:
    print(f"ID: {c['id']} | Name: {c['full_name']} | Resumes count: {len(c.get('resumes', []))}")

