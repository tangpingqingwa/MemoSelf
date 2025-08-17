#!/bin/bash

echo "🚀 启动 MemoSelf AI 分身平台..."
echo "=================================="

# 检查 Docker 是否运行
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker 未运行，请先启动 Docker"
    exit 1
fi

# 检查 docker-compose 是否安装
if ! command -v docker-compose > /dev/null 2>&1; then
    echo "❌ docker-compose 未安装，请先安装 docker-compose"
    exit 1
fi

echo "📦 构建并启动服务..."
docker-compose up --build -d

echo "⏳ 等待服务启动..."
sleep 30

# 检查服务状态
echo "🔍 检查服务状态..."
docker-compose ps

# 检查后端服务
echo "🧪 测试后端服务..."
if curl -f http://localhost:8000/health > /dev/null 2>&1; then
    echo "✅ 后端服务运行正常"
else
    echo "❌ 后端服务启动失败"
    echo "📋 查看后端日志: docker-compose logs backend"
    exit 1
fi

# 检查数据库连接
echo "🗄️  检查数据库连接..."
if docker-compose exec postgres pg_isready -U postgres > /dev/null 2>&1; then
    echo "✅ 数据库连接正常"
else
    echo "❌ 数据库连接失败"
    exit 1
fi

echo ""
echo "🎉 启动完成！"
echo "=================================="
echo "📱 前端应用: http://localhost:3000"
echo "🔧 后端API: http://localhost:8000"
echo "📖 API文档: http://localhost:8000/docs"
echo "🗄️  数据库: localhost:5432"
echo "📊 Redis: localhost:6379"
echo "🔍 向量数据库: localhost:6333"
echo ""
echo "🛑 停止服务: docker-compose down"
echo "📋 查看日志: docker-compose logs -f [service]"
echo ""
echo "💡 提示:"
echo "   - 首次访问需要注册账号"
echo "   - 需要配置 OpenAI API 密钥才能使用AI功能"
echo "   - 在 backend/.env 文件中配置环境变量"