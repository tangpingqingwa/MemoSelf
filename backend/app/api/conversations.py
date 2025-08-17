from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.models.database import Conversation, DigitalHuman, User, user_digital_human_association
from app.models.schemas import (
    Conversation as ConversationSchema,
    ConversationCreate,
    ResponseModel
)
from app.api.auth import get_current_user

router = APIRouter()


@router.post("/", response_model=ResponseModel)
async def create_conversation(
    conversation: ConversationCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # 检查AI分身是否存在
    digital_human = db.query(DigitalHuman).filter(
        DigitalHuman.id == conversation.digital_human_id
    ).first()
    
    if not digital_human:
        raise HTTPException(status_code=404, detail="AI分身不存在")
    
    # 检查用户是否有权限访问
    if not digital_human.is_public:
        has_access = db.query(user_digital_human_association).filter(
            user_digital_human_association.c.user_id == current_user.id,
            user_digital_human_association.c.digital_human_id == conversation.digital_human_id
        ).first()
        
        if not has_access:
            raise HTTPException(status_code=403, detail="没有权限访问该AI分身")
    
    # 创建对话
    db_conversation = Conversation(
        user_id=current_user.id,
        digital_human_id=conversation.digital_human_id,
        title=conversation.title
    )
    
    db.add(db_conversation)
    db.commit()
    db.refresh(db_conversation)
    
    return ResponseModel(
        success=True,
        message="对话创建成功",
        data=db_conversation
    )


@router.get("/", response_model=List[ConversationSchema])
async def get_conversations(
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    conversations = db.query(Conversation).filter(
        Conversation.user_id == current_user.id
    ).order_by(Conversation.updated_at.desc()).offset(skip).limit(limit).all()
    
    return conversations


@router.get("/{conversation_id}", response_model=ConversationSchema)
async def get_conversation(
    conversation_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    conversation = db.query(Conversation).filter(
        Conversation.id == conversation_id,
        Conversation.user_id == current_user.id
    ).first()
    
    if not conversation:
        raise HTTPException(status_code=404, detail="对话不存在")
    
    return conversation


@router.put("/{conversation_id}", response_model=ResponseModel)
async def update_conversation(
    conversation_id: int,
    title: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    conversation = db.query(Conversation).filter(
        Conversation.id == conversation_id,
        Conversation.user_id == current_user.id
    ).first()
    
    if not conversation:
        raise HTTPException(status_code=404, detail="对话不存在")
    
    conversation.title = title
    db.commit()
    db.refresh(conversation)
    
    return ResponseModel(
        success=True,
        message="对话更新成功",
        data=conversation
    )


@router.delete("/{conversation_id}", response_model=ResponseModel)
async def delete_conversation(
    conversation_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    conversation = db.query(Conversation).filter(
        Conversation.id == conversation_id,
        Conversation.user_id == current_user.id
    ).first()
    
    if not conversation:
        raise HTTPException(status_code=404, detail="对话不存在")
    
    db.delete(conversation)
    db.commit()
    
    return ResponseModel(
        success=True,
        message="对话删除成功"
    )