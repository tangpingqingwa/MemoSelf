from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime
from app.core.database import get_db
from app.models.database import Message, Conversation, DigitalHuman, User
from app.models.schemas import (
    Message as MessageSchema,
    MessageCreate,
    ResponseModel
)
from app.api.auth import get_current_user
from app.services.ai_service import AIService

router = APIRouter()


@router.post("/", response_model=ResponseModel)
async def send_message(
    message: MessageCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # 检查对话是否存在且属于当前用户
    conversation = db.query(Conversation).filter(
        Conversation.id == message.conversation_id,
        Conversation.user_id == current_user.id
    ).first()
    
    if not conversation:
        raise HTTPException(status_code=404, detail="对话不存在")
    
    # 检查AI分身是否存在
    digital_human = db.query(DigitalHuman).filter(
        DigitalHuman.id == message.digital_human_id
    ).first()
    
    if not digital_human:
        raise HTTPException(status_code=404, detail="AI分身不存在")
    
    # 保存用户消息
    user_message = Message(
        conversation_id=message.conversation_id,
        digital_human_id=message.digital_human_id,
        role="user",
        content=message.content,
        metadata=message.metadata
    )
    
    db.add(user_message)
    db.commit()
    db.refresh(user_message)
    
    # 生成AI回复
    ai_service = AIService()
    
    # 获取对话历史
    conversation_history = db.query(Message).filter(
        Message.conversation_id == message.conversation_id
    ).order_by(Message.created_at.asc()).all()
    
    history_for_ai = []
    for msg in conversation_history[:-1]:  # 排除刚刚添加的用户消息
        history_for_ai.append({
            "role": msg.role,
            "content": msg.content
        })
    
    # 生成回复
    ai_response = await ai_service.generate_response(
        message=message.content,
        system_prompt=digital_human.system_prompt,
        conversation_history=history_for_ai
    )
    
    # 保存AI回复
    ai_message = Message(
        conversation_id=message.conversation_id,
        digital_human_id=message.digital_human_id,
        role="assistant",
        content=ai_response,
        metadata={"generated": True}
    )
    
    db.add(ai_message)
    db.commit()
    db.refresh(ai_message)
    
    # 更新对话时间
    conversation.updated_at = datetime.utcnow()
    db.commit()
    
    return ResponseModel(
        success=True,
        message="消息发送成功",
        data={
            "user_message": user_message,
            "ai_message": ai_message
        }
    )


@router.get("/conversation/{conversation_id}", response_model=List[MessageSchema])
async def get_conversation_messages(
    conversation_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # 检查对话是否存在且属于当前用户
    conversation = db.query(Conversation).filter(
        Conversation.id == conversation_id,
        Conversation.user_id == current_user.id
    ).first()
    
    if not conversation:
        raise HTTPException(status_code=404, detail="对话不存在")
    
    messages = db.query(Message).filter(
        Message.conversation_id == conversation_id
    ).order_by(Message.created_at.asc()).all()
    
    return messages


@router.get("/{message_id}", response_model=MessageSchema)
async def get_message(
    message_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    message = db.query(Message).join(Conversation).filter(
        Message.id == message_id,
        Conversation.user_id == current_user.id
    ).first()
    
    if not message:
        raise HTTPException(status_code=404, detail="消息不存在")
    
    return message


@router.delete("/{message_id}", response_model=ResponseModel)
async def delete_message(
    message_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    message = db.query(Message).join(Conversation).filter(
        Message.id == message_id,
        Conversation.user_id == current_user.id
    ).first()
    
    if not message:
        raise HTTPException(status_code=404, detail="消息不存在")
    
    db.delete(message)
    db.commit()
    
    return ResponseModel(
        success=True,
        message="消息删除成功"
    )