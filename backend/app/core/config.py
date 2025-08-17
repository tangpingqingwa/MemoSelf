from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    # 基础配置
    app_name: str = "MemoSelf AI"
    debug: bool = False
    version: str = "1.0.0"
    
    # 数据库配置
    database_url: str = "postgresql://user:password@localhost/memoself"
    
    # Redis配置
    redis_url: str = "redis://localhost:6379"
    
    # AI服务配置
    openai_api_key: Optional[str] = None
    claude_api_key: Optional[str] = None
    
    # 向量数据库配置
    qdrant_url: str = "http://localhost:6333"
    
    # JWT配置
    secret_key: str = "your-secret-key-here"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 30
    
    # 文件上传配置
    upload_dir: str = "uploads"
    max_file_size: int = 10 * 1024 * 1024  # 10MB
    
    class Config:
        env_file = ".env"


settings = Settings()