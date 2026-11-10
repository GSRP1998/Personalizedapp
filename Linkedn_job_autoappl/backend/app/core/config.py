import os
from pathlib import Path
from typing import List, Union
from pydantic_settings import BaseSettings, SettingsConfigDict
from pydantic import field_validator

BASE_DIR = Path(__file__).resolve().parent.parent.parent

class Settings(BaseSettings):
    PROJECT_NAME: str = "SAP Job Hunter"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api"
    DEBUG: bool = True
    
    # Base Directories
    BASE_DIR: Path = BASE_DIR
    UPLOAD_DIR: Path = BASE_DIR / "uploads" / "resumes"
    DATA_DIR: Path = BASE_DIR / "data"
    
    # Database
    DATABASE_URL: str = f"sqlite:///{BASE_DIR}/data/sap_jobs.db"
    
    # AI Engine Configuration
    AI_PROVIDER: str = "heuristic_and_gemini"  # "gemini", "openai", "heuristic"
    GEMINI_API_KEY: str = ""
    OPENAI_API_KEY: str = ""
    
    # Gmail API OAuth 2.0
    GMAIL_CLIENT_SECRETS_FILE: Path = BASE_DIR / "credentials" / "client_secret.json"
    GMAIL_TOKEN_FILE: Path = BASE_DIR / "credentials" / "token.json"
    GMAIL_SENDER_EMAIL: str = ""
    
    # Scheduler & Matching Engine Settings
    SCHEDULER_INTERVAL_MINUTES: int = 60
    DEFAULT_MIN_MATCH_SCORE: int = 70
    AUTO_SEND_ENABLED: bool = False
    
    # CORS
    CORS_ORIGINS: List[str] = [
        "http://localhost:5173",
        "http://localhost:3000",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:3000",
        "http://localhost:8000"
    ]
    
    @field_validator("CORS_ORIGINS", mode="before")
    def assemble_cors_origins(cls, v: Union[str, List[str]]) -> List[str]:
        if isinstance(v, str) and not v.startswith("["):
            return [i.strip() for i in v.split(",")]
        elif isinstance(v, list):
            return v
        return ["*"]

    model_config = SettingsConfigDict(
        env_file=str(BASE_DIR / ".env"),
        env_file_encoding="utf-8",
        extra="ignore"
    )

settings = Settings()

# Ensure directories exist
settings.UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
settings.DATA_DIR.mkdir(parents=True, exist_ok=True)
(settings.BASE_DIR / "credentials").mkdir(parents=True, exist_ok=True)

