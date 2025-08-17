from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from app.core.database import get_db
from app.models.database import DigitalHuman, User, user_digital_human_association
from app.models.schemas import (
    DigitalHuman as DigitalHumanSchema,
    DigitalHumanCreate,
    DigitalHumanUpdate,
    ResponseModel
)
from app.api.auth import get_current_user
from app.services.ai_service import AIService

router = APIRouter()


@router.post("/", response_model=ResponseModel)
async def create_digital_human(
    digital_human: DigitalHumanCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # 创建AI分身
    db_digital_human = DigitalHuman(
        name=digital_human.name,
        description=digital_human.description,
        personality_traits=digital_human.personality_traits,
        life_experiences=digital_human.life_experiences,
        interests=digital_human.interests,
        expertise=digital_human.expertise,
        knowledge_base=digital_human.knowledge_base,
        is_public=digital_human.is_public
    )
    
    db.add(db_digital_human)
    db.commit()
    db.refresh(db_digital_human)
    
    # 建立用户与分身的关联
    stmt = user_digital_human_association.insert().values(
        user_id=current_user.id,
        digital_human_id=db_digital_human.id
    )
    db.execute(stmt)
    db.commit()
    
    # 生成系统提示词
    ai_service = AIService()
    system_prompt = ai_service.generate_system_prompt(db_digital_human)
    db_digital_human.system_prompt = system_prompt
    db.commit()
    
    return ResponseModel(
        success=True,
        message="AI分身创建成功",
        data=DigitalHumanSchema.model_validate(db_digital_human)
    )


@router.get("/", response_model=List[DigitalHumanSchema])
async def get_digital_humans(
    skip: int = 0,
    limit: int = 100,
    public_only: bool = False,
    db: Session = Depends(get_db)
):
    if public_only:
        digital_humans = db.query(DigitalHuman).filter(
            DigitalHuman.is_public == True
        ).offset(skip).limit(limit).all()
    else:
        digital_humans = db.query(DigitalHuman).offset(skip).limit(limit).all()
    return digital_humans


@router.get("/{digital_human_id}", response_model=DigitalHumanSchema)
async def get_digital_human(digital_human_id: int, db: Session = Depends(get_db)):
    digital_human = db.query(DigitalHuman).filter(
        DigitalHuman.id == digital_human_id
    ).first()
    if not digital_human:
        raise HTTPException(status_code=404, detail="AI分身不存在")
    
    # 增加查看次数
    digital_human.view_count += 1
    db.commit()
    
    return digital_human


@router.put("/{digital_human_id}", response_model=ResponseModel)
async def update_digital_human(
    digital_human_id: int,
    digital_human_update: DigitalHumanUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # 检查用户是否有权限修改
    digital_human = db.query(DigitalHuman).filter(
        DigitalHuman.id == digital_human_id
    ).first()
    
    if not digital_human:
        raise HTTPException(status_code=404, detail="AI分身不存在")
    
    # 检查权限
    has_access = db.query(user_digital_human_association).filter(
        user_digital_human_association.c.user_id == current_user.id,
        user_digital_human_association.c.digital_human_id == digital_human_id
    ).first()
    
    if not has_access:
        raise HTTPException(status_code=403, detail="没有权限修改该AI分身")
    
    # 更新信息
    for field, value in digital_human_update.dict(exclude_unset=True).items():
        setattr(digital_human, field, value)
    
    # 重新生成系统提示词
    ai_service = AIService()
    system_prompt = ai_service.generate_system_prompt(digital_human)
    digital_human.system_prompt = system_prompt
    
    db.commit()
    db.refresh(digital_human)
    
    return ResponseModel(
        success=True,
        message="AI分身更新成功",
        data=digital_human
    )


@router.delete("/{digital_human_id}", response_model=ResponseModel)
async def delete_digital_human(
    digital_human_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # 检查权限
    has_access = db.query(user_digital_human_association).filter(
        user_digital_human_association.c.user_id == current_user.id,
        user_digital_human_association.c.digital_human_id == digital_human_id
    ).first()
    
    if not has_access:
        raise HTTPException(status_code=403, detail="没有权限删除该AI分身")
    
    digital_human = db.query(DigitalHuman).filter(
        DigitalHuman.id == digital_human_id
    ).first()
    
    if not digital_human:
        raise HTTPException(status_code=404, detail="AI分身不存在")
    
    db.delete(digital_human)
    db.commit()
    
    return ResponseModel(
        success=True,
        message="AI分身删除成功"
    )


@router.get("/my/digital-humans", response_model=List[DigitalHumanSchema])
async def get_my_digital_humans(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    digital_humans = db.query(DigitalHuman).join(
        user_digital_human_association,
        DigitalHuman.id == user_digital_human_association.c.digital_human_id
    ).filter(
        user_digital_human_association.c.user_id == current_user.id
    ).all()
    
    return digital_humans