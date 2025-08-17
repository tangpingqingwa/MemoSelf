# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 重要准则

**请用中文回复** - 在此项目中，所有与用户的交互都应使用中文进行。

## 项目概述

MemoSelf 是一个AI分身平台，允许用户创建个性化的AI分身，其他人可以通过与AI分身对话来了解真实的个人。

## 常用开发命令

### 快速启动
```bash
# 一键启动所有服务
./start.sh

# 停止所有服务
docker-compose down

# 查看服务状态
docker-compose ps

# 查看服务日志
docker-compose logs -f [service]
```

### 后端开发
```bash
# 进入后端目录
cd backend

# 安装依赖
pip install -r requirements.txt

# 启动开发服务器
uvicorn main:app --host 0.0.0.0 --port 8000 --reload

# 运行测试
pytest

# 数据库迁移
alembic upgrade head
```

### 前端开发
```bash
# 进入前端目录
cd frontend

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 代码检查
npm run lint

# 类型检查
npm run build
```

### 数据库操作
```bash
# 连接到PostgreSQL
docker-compose exec postgres psql -U postgres -d memoself

# 连接到Redis
docker-compose exec redis redis-cli

# 查看Qdrant状态
curl http://localhost:6333/
```

## 技术架构

### 后端技术栈
- **FastAPI 0.104.1** - 高性能Python Web框架
- **PostgreSQL 15** - 主数据库
- **Redis 7** - 缓存和会话管理
- **Qdrant** - 向量数据库
- **SQLAlchemy 2.0.23** - ORM
- **Pydantic 2.5.0** - 数据验证
- **JWT** - 认证
- **OpenAI/Claude API** - AI服务

### 前端技术栈
- **React 18 + TypeScript** - 现代前端框架
- **Vite 4.5.0** - 构建工具
- **Ant Design 5.12.8** - UI组件库
- **React Router 6.20.1** - 路由
- **Zustand 4.4.7** - 状态管理
- **Axios 1.6.2** - HTTP客户端

### 服务端口
- 前端: http://localhost:3000
- 后端API: http://localhost:8000
- API文档: http://localhost:8000/docs
- PostgreSQL: localhost:5432
- Redis: localhost:6379
- Qdrant: localhost:6333

## 数据库设计

### 核心数据模型
- **User** - 用户基本信息和认证
- **DigitalHuman** - AI分身信息（性格、经历、兴趣等）
- **Conversation** - 对话记录
- **Message** - 消息内容
- **UserProfile** - 用户详细资料

### 关系设计
- 用户与AI分身：多对多关系
- 用户与对话：一对多关系
- AI分身与对话：一对多关系
- 对话与消息：一对多关系

## 环境配置

### 必需的环境变量
在 `backend/.env` 文件中配置：
```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/memoself
REDIS_URL=redis://localhost:6379
OPENAI_API_KEY=your-openai-api-key-here
CLAUDE_API_KEY=your-claude-api-key-here
QDRANT_URL=http://localhost:6333
SECRET_KEY=your-super-secret-key-here
DEBUG=true
```

### 前置要求
- Python 3.9+
- Node.js 18+
- Docker & Docker Compose

## 项目结构

```
MemoSelf/
├── backend/                 # 后端服务
│   ├── app/
│   │   ├── api/            # API路由模块
│   │   ├── core/           # 核心配置
│   │   ├── models/         # 数据模型
│   │   ├── services/       # 业务服务
│   │   └── utils/          # 工具函数
│   ├── requirements.txt    # Python依赖
│   └── main.py            # 应用入口
├── frontend/               # 前端应用
│   ├── src/
│   │   ├── components/    # React组件
│   │   ├── pages/         # 页面组件
│   │   ├── services/      # API服务
│   │   ├── store/         # 状态管理
│   │   └── types/         # TypeScript类型
│   └── package.json       # Node.js依赖
├── docker-compose.yml     # Docker编排配置
└── start.sh              # 启动脚本
```

## 开发状态

**🎉 项目已完成MVP开发并完全可用！**

### 已完成的核心功能
- ✅ **用户认证系统** - 完整的登录/注册功能
- ✅ **AI分身管理** - 创建、编辑、查看、删除AI分身
- ✅ **对话系统** - 与AI分身进行实时对话
- ✅ **响应式UI** - 基于Ant Design的现代化界面
- ✅ **数据库集成** - PostgreSQL、Redis、Qdrant完整配置
- ✅ **API服务** - 完整的RESTful API和文档
- ✅ **部署配置** - Docker容器化部署

### 系统运行状态
- **前端应用**: http://localhost:3000 - 正常运行
- **后端API**: http://localhost:8000 - 正常运行
- **API文档**: http://localhost:8000/docs - 可用
- **数据库服务**: 所有服务正常运行

### 核心页面
- **登录页面**: `/login` - 用户认证
- **注册页面**: `/register` - 新用户注册
- **仪表板**: `/dashboard` - 用户概览
- **AI分身列表**: `/digital-humans` - 管理AI分身
- **创建AI分身**: `/digital-humans/create` - 新建AI分身
- **AI分身详情**: `/digital-humans/:id` - 查看详细信息
- **编辑AI分身**: `/digital-humans/:id/edit` - 修改AI分身
- **对话页面**: `/digital-humans/:id/chat` - 与AI分身对话

## 代理架构

项目使用协调的专业AI代理团队：

- **ai-project-orchestrator**: 复杂AI项目的中央协调器
- **ai-product-strategist**: 需求分析和技术规格说明
- **ai-data-engineer**: 数据准备、清洗和管道开发
- **ml-model-scientist**: 模型开发、训练和优化
- **ml-model-deployer**: 模型部署和API创建
- **ai-ui-prototype-builder**: 前端界面开发

## 代理使用指南

- 根据项目复杂性和当前阶段使用合适的代理
- 代理按顺序工作，阶段间有明确的交接
- 每个代理为下一阶段产生特定的交付物
- 跨阶段保持技术标准和架构的一致性

## 沟通标准

- 所有代理使用中文进行内部工作流描述
- 保持战略视角并专注于交付功能原型
- 提供清晰的进度更新和可操作的洞察
- 在项目完成前确保端到端功能

## 项目结构

`.claude/agents/` 目录包含每个专业代理的配置文件，定义了它们的角色、职责和交互模式。