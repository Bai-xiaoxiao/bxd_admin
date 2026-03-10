# BXD Admin Backend

基于 Express + MongoDB 的后端 API 服务

## 功能特性

- ✅ Express.js 框架
- ✅ MongoDB 数据库 (使用 Mongoose ORM)
- ✅ 全局错误处理
- ✅ 日志系统 (Winston)
- ✅ TypeScript 支持
- ✅ 安全中间件 (Helmet, CORS)
- ✅ 请求日志记录
- ✅ 健康检查接口

## 项目结构

```
back-end/
├── src/
│   ├── database/          # 数据库配置
│   │   └── mongodb.ts
│   ├── middleware/        # 中间件
│   │   ├── errorHandler.ts
│   │   └── requestLogger.ts
│   ├── models/            # 数据模型
│   │   └── User.ts
│   ├── utils/             # 工具函数
│   │   └── logger.ts
│   └── index.ts           # 入口文件
├── dist/                  # 编译输出
├── logs/                  # 日志文件
├── .env                   # 环境变量
├── package.json
├── tsconfig.json
└── tsup.config.ts
```

## 快速开始

### 前置要求

- Node.js >= 16.x
- MongoDB >= 4.4

### 安装依赖

```bash
cd back-end
npm install
```

### 配置环境变量

复制 `.env.example` 到 `.env` 并修改配置：

```bash
cp .env.example .env
```

### 启动 MongoDB

确保 MongoDB 服务正在运行：

```bash
# Windows (如果安装为服务)
net start MongoDB

# 或者手动启动
mongod --dbpath=/path/to/data
```

### 开发模式运行

```bash
npm run dev
```

### 生产模式运行

```bash
# 构建项目
npm run build

# 启动服务
npm start
```

## API 接口

### 健康检查

- `GET /health` - 服务健康状态
- `GET /` - API 根路径

### 示例响应

```json
{
  "success": true,
  "message": "BXD Admin Backend API",
  "timestamp": "2024-01-01 12:00:00"
}
```

## 错误处理

所有错误都会被全局错误处理中间件捕获，并返回统一格式：

```json
{
  "success": false,
  "message": "错误信息",
  "timestamp": "2024-01-01 12:00:00",
  "path": "/api/endpoint"
}
```

## 日志系统

日志文件存储在 `logs/` 目录下：
- `YYYY-MM-DD.log` - 所有日志
- `error-YYYY-MM-DD.log` - 错误日志

## 环境变量

| 变量 | 说明 | 默认值 |
|------|------|--------|
| NODE_ENV | 环境 | development |
| PORT | 端口 | 3000 |
| MONGODB_URI | MongoDB连接字符串 | mongodb://localhost:27017/bxd-admin |
| LOG_LEVEL | 日志级别 | info |
| LOG_DIR | 日志目录 | ./logs |

## 开发命令

```bash
# 开发模式
npm run dev

# 构建生产版本
npm run build

# 启动生产服务
npm start

# 代码检查
npm run lint

# 修复代码格式
npm run lint:fix
```

## 技术栈

- **框架**: Express.js
- **数据库**: MongoDB + Mongoose
- **语言**: TypeScript
- **日志**: Winston
- **安全**: Helmet, CORS, Compression
- **构建**: TSUP

## 许可证

MIT
