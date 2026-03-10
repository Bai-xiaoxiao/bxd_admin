# 项目结构说明

## 目录结构

```
back-end/
├── src/
│   ├── controllers/          # 控制器层
│   │   └── user.ts          # 用户控制器（增删改查）
│   ├── database/            # 数据库配置
│   │   └── mongodb.ts       # MongoDB 连接配置
│   ├── middleware/          # 中间件
│   │   ├── errorHandler.ts  # 全局错误处理
│   │   └── requestLogger.ts # 请求日志记录
│   ├── models/              # 数据模型
│   │   └── User.ts          # 用户模型
│   ├── routes/              # 路由配置
│   │   ├── index.ts         # 主路由入口
│   │   ├── health.ts        # 健康检查路由
│   │   ├── api.ts           # API 根路由
│   │   └── modules/         # 模块路由
│   │       ├── index.ts     # 模块路由入口
│   │       └── user.ts      # 用户模块路由
│   ├── utils/               # 工具函数
│   │   └── logger.ts        # 日志工具
│   └── index.ts             # 服务器入口
├── logs/                    # 日志文件（运行后生成）
├── .env                     # 环境变量
├── package.json
├── tsconfig.json
├── tsup.config.ts
├── .gitignore
├── .eslintrc.json
├── .prettierrc
├── README.md
├── API_ROUTES.md            # API 路由文档
└── MONGODB_GUIDE.md         # MongoDB 使用指南
```

## 路由组织结构

### 主路由 (`routes/index.ts`)
- 统一管理所有路由
- 包含健康检查和 API 路由

### 模块路由 (`routes/modules/`)
- 每个模块独立的路由文件
- 便于维护和扩展

### 控制器 (`controllers/`)
- 处理业务逻辑
- 包含完整的增删改查功能
- 统一的错误处理和日志记录

## 新增模块步骤

1. **创建控制器** (`src/controllers/模块名.ts`)
   - 实现增删改查方法
   - 添加错误处理和日志

2. **创建路由** (`src/routes/modules/模块名.ts`)
   - 定义路由和控制器映射
   - 添加中间件（如需要）

3. **注册路由** (`src/routes/modules/index.ts`)
   - 导入并注册新模块路由

4. **创建模型** (`src/models/模块名.ts`)
   - 定义数据结构和验证规则

## API 命名规范

- **GET** `/api/users` - 获取列表
- **GET** `/api/users/:id` - 获取单个
- **POST** `/api/users` - 创建
- **PUT** `/api/users/:id` - 更新
- **DELETE** `/api/users/:id` - 删除

## 中间件顺序

1. 安全中间件 (helmet, cors, compression)
2. 请求解析 (json, urlencoded)
3. 请求日志 (requestLogger)
4. 路由处理 (router)
5. 404 处理 (notFoundHandler)
6. 错误处理 (errorHandler)
