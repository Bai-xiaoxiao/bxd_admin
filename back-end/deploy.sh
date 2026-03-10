#!/bin/bash

# PM2 部署脚本
# 用于自动部署 bxd-admin 后端服务

set -e

echo "🚀 开始部署 bxd-admin 后端服务..."

# 检查 PM2 是否安装
if ! command -v pm2 &> /dev/null; then
    echo "⚠️  PM2 未安装，正在安装..."
    npm install -g pm2
fi

# 检查项目目录
if [ ! -f "ecosystem.config.js" ]; then
    echo "❌ 错误：未找到 ecosystem.config.js"
    exit 1
fi

# 安装依赖
echo "📦 安装依赖..."
pnpm install

# 构建项目
echo "🔨 构建项目..."
pnpm build

# 停止旧应用（如果存在）
echo "🛑 停止旧应用..."
pm2 stop bxd-admin-backend 2>/dev/null || true

# 删除旧应用（如果存在）
pm2 delete bxd-admin-backend 2>/dev/null || true

# 启动新应用
echo "🚀 启动新应用..."
pm2 start ecosystem.config.js

# 保存 PM2 进程列表
echo "💾 保存 PM2 进程列表..."
pm2 save

# 显示状态
echo "✅ 部署完成！"
pm2 status

# 显示日志
echo "📝 查看日志命令：pm2 logs bxd-admin-backend"
