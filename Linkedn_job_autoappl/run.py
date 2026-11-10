import sys
import os
from pathlib import Path

# Add backend directory to python path
ROOT_DIR = Path(__file__).resolve().parent
BACKEND_DIR = ROOT_DIR / "backend"
sys.path.insert(0, str(BACKEND_DIR))

if __name__ == "__main__":
    import uvicorn
    print("\n" + "=" * 65)
    print("  🚀 SAP JOB HUNTER - AI MONITORING & APPLICATION SYSTEM")
    print("=" * 65)
    print("  • Web Dashboard : http://localhost:8000")
    print("  • API Root      : http://localhost:8000/api")
    print("  • OpenAPI Docs  : http://localhost:8000/docs")
    print("  • Health Status : http://localhost:8000/health")
    print("=" * 65 + "\n")
    uvicorn.run("app.main:app", host="127.0.0.1", port=8000, reload=False)

