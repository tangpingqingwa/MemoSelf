# MemoSelf AI分身平台

一个创新的AI应用，让用户创建个性化的AI分身，其他人可以通过与AI分身对话来了解真实的个人。

## 🎉 项目已完成MVP开发！

**系统现已完全可用，包含完整的前后端功能**

### ✨ 核心功能

- 🧠 **智能分身创建**：基于个人信息、性格特征、经历和兴趣爱好创建AI分身
- 💬 **自然对话交互**：与AI分身进行流畅的对话，体验真实的个人交流
- 👤 **用户认证系统**：完整的登录/注册功能
- 📊 **分身管理**：创建、编辑、查看、删除AI分身
- 🛡️ **隐私保护**：严格的数据安全和隐私保护机制
- 📱 **响应式设计**：支持桌面和移动设备访问

## 技术架构

### 后端
- **FastAPI** - 高性能Python Web框架
- **PostgreSQL** - 主数据库
- **Redis** - 缓存和会话管理
- **Qdrant** - 向量数据库
- **OpenAI/Claude API** - AI模型服务

### 前端
- **React + TypeScript** - 现代前端框架
- **Ant Design** - UI组件库
- **Vite** - 构建工具

## 项目结构

```
MemoSelf/
├── backend/          # 后端API服务
├── frontend/         # 前端应用
├── docs/            # 文档
├── docker-compose.yml
└── README.md
```

## 开发环境

### 前置要求
- Python 3.9+
- Node.js 18+
- Docker & Docker Compose

### 快速开始
1. 克隆项目
2. 配置环境变量
3. 运行 `docker-compose up -d`
4. 访问 http://localhost:3000

## 🚀 快速开始

### 前置要求
- Python 3.9+
- Node.js 18+
- Docker & Docker Compose

### 一键启动
```bash
# 克隆项目
git clone <repository-url>
cd MemoSelf

# 配置环境变量
cp backend/.env.example backend/.env
# 编辑 backend/.env 文件，填入必要的API密钥

# 启动所有服务
./start.sh

# 或使用Docker Compose
docker-compose up -d
```

### 访问应用
- **前端应用**: http://localhost:3000
- **后端API**: http://localhost:8000
- **API文档**: http://localhost:8000/docs

### 停止服务
```bash
docker-compose down
```

## 📋 系统状态

### 已完成功能
- ✅ **用户认证系统** - 完整的登录/注册功能
- ✅ **AI分身管理** - 创建、编辑、查看、删除AI分身
- ✅ **对话系统** - 与AI分身进行实时对话
- ✅ **响应式UI** - 基于Ant Design的现代化界面
- ✅ **数据库集成** - PostgreSQL、Redis、Qdrant完整配置
- ✅ **API服务** - 完整的RESTful API和文档
- ✅ **部署配置** - Docker容器化部署

### 核心页面
- **登录页面**: `/login` - 用户认证
- **注册页面**: `/register` - 新用户注册
- **仪表板**: `/dashboard` - 用户概览
- **AI分身列表**: `/digital-humans` - 管理AI分身
- **创建AI分身**: `/digital-humans/create` - 新建AI分身
- **AI分身详情**: `/digital-humans/:id` - 查看详细信息
- **编辑AI分身**: `/digital-humans/:id/edit` - 修改AI分身
- **对话页面**: `/digital-humans/:id/chat` - 与AI分身对话

## 贡献

欢迎提交Issue和Pull Request来帮助改进项目。

## 许可证

MIT License