import requests
import io

# Test upload to candidate 5
files = {'file': ('suresh_resume.txt', io.BytesIO(b'SAP FICO Consultant with 5 years experience. Skills: General Ledger, AP, AR, Asset Accounting.'), 'text/plain')}
res = requests.post('http://127.0.0.1:8000/api/candidates/5/resume', files=files)
print("Upload Status for Candidate 5:", res.status_code, res.text)
