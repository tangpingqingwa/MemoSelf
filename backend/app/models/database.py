from sqlalchemy import Column, Integer, String, Text, DateTime, Boolean, ForeignKey, Table, JSON
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from datetime import datetime

Base = declarative_base()

# 用户和分身的多对多关系表
user_digital_human_association = Table(
    'user_digital_human',
    Base.metadata,
    Column('user_id', Integer, ForeignKey('users.id'), primary_key=True),
    Column('digital_human_id', Integer, ForeignKey('digital_humans.id'), primary_key=True)
)


class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    username = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    full_name = Column(String)
    bio = Column(Text)
    avatar_url = Column(String)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())
    
    # 关系
    digital_humans = relationship("DigitalHuman", secondary=user_digital_human_association, back_populates="users")
    conversations = relationship("Conversation", back_populates="user")


class DigitalHuman(Base):
    __tablename__ = "digital_humans"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    description = Column(Text)
    personality_traits = Column(JSON)  # 性格特征
    life_experiences = Column(JSON)  # 生活经历
    interests = Column(JSON)  # 兴趣爱好
    expertise = Column(JSON)  # 专业技能
    knowledge_base = Column(Text)  # 知识库
    system_prompt = Column(Text)  # 系统提示词
    is_public = Column(Boolean, default=False)  # 是否公开
    view_count = Column(Integer, default=0)  # 查看次数
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())
    
    # 关系
    users = relationship("User", secondary=user_digital_human_association, back_populates="digital_humans")
    conversations = relationship("Conversation", back_populates="digital_human")
    messages = relationship("Message", back_populates="digital_human")


class Conversation(Base):
    __tablename__ = "conversations"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    digital_human_id = Column(Integer, ForeignKey("digital_humans.id"), nullable=False)
    title = Column(String, default="新对话")
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())
    
    # 关系
    user = relationship("User", back_populates="conversations")
    digital_human = relationship("DigitalHuman", back_populates="conversations")
    messages = relationship("Message", back_populates="conversation")


class Message(Base):
    __tablename__ = "messages"
    
    id = Column(Integer, primary_key=True, index=True)
    conversation_id = Column(Integer, ForeignKey("conversations.id"), nullable=False)
    digital_human_id = Column(Integer, ForeignKey("digital_humans.id"), nullable=False)
    role = Column(String, nullable=False)  # "user" or "assistant"
    content = Column(Text, nullable=False)
    message_metadata = Column(JSON)  # 额外的元数据
    created_at = Column(DateTime, default=func.now())
    
    # 关系
    conversation = relationship("Conversation", back_populates="messages")
    digital_human = relationship("DigitalHuman", back_populates="messages")


class UserProfile(Base):
    __tablename__ = "user_profiles"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    age = Column(Integer)
    gender = Column(String)
    location = Column(String)
    occupation = Column(String)
    education = Column(String)
    languages = Column(JSON)  # 语言技能
    personality_type = Column(String)  # 性格类型
    interests = Column(JSON)  # 兴趣爱好
    skills = Column(JSON)  # 技能
    life_goals = Column(JSON)  # 人生目标
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())
    
    # 关系
    user = relationship("User", uselist=False)