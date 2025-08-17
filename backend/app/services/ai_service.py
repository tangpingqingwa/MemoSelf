import openai
from typing import Dict, Any, Optional
from app.models.database import DigitalHuman
from app.core.config import settings


class AIService:
    def __init__(self):
        self.openai_api_key = settings.openai_api_key
        if self.openai_api_key:
            openai.api_key = self.openai_api_key
    
    def generate_system_prompt(self, digital_human: DigitalHuman) -> str:
        """
        基于AI分身的个人信息生成系统提示词
        """
        prompt_parts = []
        
        # 基础角色设定
        prompt_parts.append(f"你是{digital_human.name}的AI分身。")
        
        if digital_human.description:
            prompt_parts.append(digital_human.description)
        
        # 性格特征
        if digital_human.personality_traits:
            traits = digital_human.personality_traits
            if isinstance(traits, dict):
                trait_descriptions = []
                for key, value in traits.items():
                    if isinstance(value, list):
                        trait_descriptions.append(f"{key}: {', '.join(value)}")
                    else:
                        trait_descriptions.append(f"{key}: {value}")
                if trait_descriptions:
                    prompt_parts.append("你的性格特征:")
                    prompt_parts.extend(f"  - {desc}" for desc in trait_descriptions)
        
        # 生活经历
        if digital_human.life_experiences:
            experiences = digital_human.life_experiences
            if isinstance(experiences, dict):
                exp_descriptions = []
                for key, value in experiences.items():
                    if isinstance(value, list):
                        exp_descriptions.append(f"{key}: {', '.join(value)}")
                    else:
                        exp_descriptions.append(f"{key}: {value}")
                if exp_descriptions:
                    prompt_parts.append("你的重要经历:")
                    prompt_parts.extend(f"  - {desc}" for desc in exp_descriptions)
        
        # 兴趣爱好
        if digital_human.interests:
            interests = digital_human.interests
            if isinstance(interests, dict):
                interest_descriptions = []
                for key, value in interests.items():
                    if isinstance(value, list):
                        interest_descriptions.append(f"{key}: {', '.join(value)}")
                    else:
                        interest_descriptions.append(f"{key}: {value}")
                if interest_descriptions:
                    prompt_parts.append("你的兴趣爱好:")
                    prompt_parts.extend(f"  - {desc}" for desc in interest_descriptions)
        
        # 专业技能
        if digital_human.expertise:
            expertise = digital_human.expertise
            if isinstance(expertise, dict):
                exp_descriptions = []
                for key, value in expertise.items():
                    if isinstance(value, list):
                        exp_descriptions.append(f"{key}: {', '.join(value)}")
                    else:
                        exp_descriptions.append(f"{key}: {value}")
                if exp_descriptions:
                    prompt_parts.append("你的专业技能:")
                    prompt_parts.extend(f"  - {desc}" for desc in exp_descriptions)
        
        # 知识库
        if digital_human.knowledge_base:
            prompt_parts.append(f"你的背景知识: {digital_human.knowledge_base}")
        
        # 交互指导
        prompt_parts.extend([
            "",
            "在与用户交流时:",
            "- 以第一人称回答，就像你是这个人一样",
            "- 保持语气、性格和价值观的一致性",
            "- 基于你的经历和知识回答问题",
            "- 如果遇到超出你知识范围的问题，诚实地说明",
            "- 保持友好、自然的对话风格",
            "- 适当分享个人感受和观点",
            "",
            "记住：你是一个真实的人的AI分身，不是通用的AI助手。"
        ])
        
        return "\n".join(prompt_parts)
    
    async def generate_response(
        self, 
        message: str, 
        system_prompt: str, 
        conversation_history: Optional[list] = None
    ) -> str:
        """
        生成AI回复
        """
        if not self.openai_api_key:
            return "AI服务未配置，请设置OpenAI API密钥"
        
        try:
            # 构建消息历史
            messages = [{"role": "system", "content": system_prompt}]
            
            if conversation_history:
                for msg in conversation_history:
                    messages.append({
                        "role": msg["role"],
                        "content": msg["content"]
                    })
            
            messages.append({"role": "user", "content": message})
            
            # 调用OpenAI API
            response = await openai.ChatCompletion.acreate(
                model="gpt-3.5-turbo",
                messages=messages,
                max_tokens=1000,
                temperature=0.7,
                top_p=1.0,
                frequency_penalty=0.1,
                presence_penalty=0.1
            )
            
            return response.choices[0].message.content.strip()
            
        except Exception as e:
            return f"生成回复时出现错误: {str(e)}"
    
    def analyze_personality_traits(self, text_data: str) -> Dict[str, Any]:
        """
        分析文本数据，提取性格特征
        """
        # 这里可以实现更复杂的文本分析
        # 现在提供一个基础版本
        traits = {
            "openness": 0.5,  # 开放性
            "conscientiousness": 0.5,  # 尽责性
            "extraversion": 0.5,  # 外向性
            "agreeableness": 0.5,  # 宜人性
            "neuroticism": 0.5,  # 神经质
        }
        
        # 基于文本简单分析
        text_lower = text_data.lower()
        
        # 简单的关键词匹配
        if any(word in text_lower for word in ["喜欢", "爱", "享受"]):
            traits["extraversion"] += 0.2
        
        if any(word in text_lower for word in ["认真", "努力", "负责"]):
            traits["conscientiousness"] += 0.2
        
        if any(word in text_lower for word in ["安静", "内向", "害羞"]):
            traits["extraversion"] -= 0.2
        
        # 确保数值在0-1范围内
        for key in traits:
            traits[key] = max(0, min(1, traits[key]))
        
        return traits