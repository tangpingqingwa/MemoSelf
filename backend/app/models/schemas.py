from pydantic import BaseModel, EmailStr
from typing import Optional, List, Dict, Any
from datetime import datetime


# 用户相关模型
class UserBase(BaseModel):
    email: EmailStr
    username: str
    full_name: Optional[str] = None
    bio: Optional[str] = None


class UserCreate(UserBase):
    password: str


class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    bio: Optional[str] = None
    avatar_url: Optional[str] = None


class User(UserBase):
    id: int
    is_active: bool
    created_at: datetime
    avatar_url: Optional[str] = None
    
    class Config:
        from_attributes = True


# AI分身相关模型
class DigitalHumanBase(BaseModel):
    name: str
    description: Optional[str] = None
    personality_traits: Optional[Dict[str, Any]] = None
    life_experiences: Optional[Dict[str, Any]] = None
    interests: Optional[Dict[str, Any]] = None
    expertise: Optional[Dict[str, Any]] = None
    knowledge_base: Optional[str] = None
    is_public: bool = False


class DigitalHumanCreate(DigitalHumanBase):
    pass


class DigitalHumanUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    personality_traits: Optional[Dict[str, Any]] = None
    life_experiences: Optional[Dict[str, Any]] = None
    interests: Optional[Dict[str, Any]] = None
    expertise: Optional[Dict[str, Any]] = None
    knowledge_base: Optional[str] = None
    is_public: Optional[bool] = None


class DigitalHuman(DigitalHumanBase):
    id: int
    view_count: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True


# 对话相关模型
class ConversationBase(BaseModel):
    title: Optional[str] = "新对话"


class ConversationCreate(ConversationBase):
    digital_human_id: int


class Conversation(ConversationBase):
    id: int
    user_id: int
    digital_human_id: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True


# 消息相关模型
class MessageBase(BaseModel):
    role: str
    content: str
    metadata: Optional[Dict[str, Any]] = None


class MessageCreate(MessageBase):
    conversation_id: int
    digital_human_id: int


class Message(MessageBase):
    id: int
    conversation_id: int
    digital_human_id: int
    created_at: datetime
    
    class Config:
        from_attributes = True


# 用户资料相关模型
class UserProfileBase(BaseModel):
    age: Optional[int] = None
    gender: Optional[str] = None
    location: Optional[str] = None
    occupation: Optional[str] = None
    education: Optional[str] = None
    languages: Optional[List[str]] = None
    personality_type: Optional[str] = None
    interests: Optional[Dict[str, Any]] = None
    skills: Optional[Dict[str, Any]] = None
    life_goals: Optional[Dict[str, Any]] = None


class UserProfileCreate(UserProfileBase):
    pass


class UserProfileUpdate(UserProfileBase):
    pass


class UserProfile(UserProfileBase):
    id: int
    user_id: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True


# 认证相关模型
class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    username: Optional[str] = None


# 响应模型
class ResponseModel(BaseModel):
    success: bool
    message: str
    data: Optional[Any] = None