# PowerShell 部署脚本
# 用于自动部署 bxd-admin 后端服务

Write-Host "🚀 开始部署 bxd-admin 后端服务..." -ForegroundColor Green

# 检查 PM2 是否安装
if (-not (Get-Command pm2 -ErrorAction SilentlyContinue)) {
    Write-Host "⚠️  PM2 未安装，正在安装..." -ForegroundColor Yellow
    npm install -g pm2
}

# 检查项目目录
if (-not (Test-Path "ecosystem.config.js")) {
    Write-Host "❌ 错误：未找到 ecosystem.config.js" -ForegroundColor Red
    exit 1
}

# 安装依赖
Write-Host "📦 安装依赖..." -ForegroundColor Cyan
pnpm install

# 构建项目
Write-Host "🔨 构建项目..." -ForegroundColor Cyan
pnpm build

# 停止旧应用（如果存在）
Write-Host "🛑 停止旧应用..." -ForegroundColor Cyan
pm2 stop bxd-admin-backend 2>$null

# 删除旧应用（如果存在）
pm2 delete bxd-admin-backend 2>$null

# 启动新应用
Write-Host "🚀 启动新应用..." -ForegroundColor Cyan
pm2 start ecosystem.config.js

# 保存 PM2 进程列表
Write-Host "💾 保存 PM2 进程列表..." -ForegroundColor Cyan
pm2 save

# 显示状态
Write-Host "✅ 部署完成！" -ForegroundColor Green
pm2 status

Write-Host "📝 查看日志命令：pm2 logs bxd-admin-backend" -ForegroundColor Cyan
