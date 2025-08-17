#!/bin/bash

# MemoSelf AI分身平台 - 快速启动脚本
# 此脚本用于快速启动和测试MemoSelf应用

echo "🚀 MemoSelf AI分身平台启动脚本"
echo "=================================="

# 检查Docker是否运行
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker未运行，请先启动Docker"
    exit 1
fi

# 检查Docker Compose是否可用
if ! docker compose version > /dev/null 2>&1; then
    echo "❌ Docker Compose未安装或不可用"
    exit 1
fi

# 函数：显示服务状态
show_status() {
    echo ""
    echo "📊 服务状态："
    docker compose ps
    echo ""
}

# 函数：显示日志
show_logs() {
    echo "📋 查看服务日志："
    echo "   docker compose logs -f [service]"
    echo ""
}

# 函数：显示访问地址
show_access_info() {
    echo "🎉 访问信息："
    echo "   前端应用: http://localhost:3000"
    echo "   后端API: http://localhost:8000"
    echo "   API文档: http://localhost:8000/docs"
    echo ""
}

# 主菜单
while true; do
    echo "请选择操作："
    echo "1) 启动所有服务"
    echo "2) 停止所有服务"
    echo "3) 重启服务"
    echo "4) 查看状态"
    echo "5) 查看日志"
    echo "6) 进入数据库"
    echo "7) 清理重建"
    echo "8) 退出"
    echo ""
    read -p "请输入选项 (1-8): " choice
    
    case $choice in
        1)
            echo "🔧 启动所有服务..."
            docker compose up -d
            echo "⏳ 等待服务启动..."
            sleep 10
            show_status
            show_access_info
            ;;
        2)
            echo "🛑 停止所有服务..."
            docker compose down
            echo "✅ 服务已停止"
            ;;
        3)
            echo "🔄 重启服务..."
            docker compose restart
            show_status
            ;;
        4)
            show_status
            ;;
        5)
            show_logs
            ;;
        6)
            echo "🗄️  连接到PostgreSQL数据库..."
            docker compose exec postgres psql -U postgres -d memoself
            ;;
        7)
            echo "🧹 清理并重建服务..."
            docker compose down -v
            docker system prune -f
            echo "✅ 清理完成，请重新启动服务"
            ;;
        8)
            echo "👋 再见！"
            exit 0
            ;;
        *)
            echo "❌ 无效选项，请重新输入"
            ;;
    esac
    
    echo ""
    read -p "按Enter键继续..."
done