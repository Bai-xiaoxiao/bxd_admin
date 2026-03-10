# API 路由文档

## 路由结构

```
routes/
├── index.ts          # 主路由入口
├── health.ts         # 健康检查路由
├── api.ts            # API 根路由
└── modules/
    └── user.ts       # 用户模块路由
```

## 全局路由

### 健康检查
- **GET** `/health`
- **描述**: 检查服务健康状态
- **响应**:
```json
{
  "success": true,
  "message": "健康检查通过",
  "status": "healthy",
  "timestamp": "2026-02-27 00:00:00"
}
```

### API 根路径
- **GET** `/api`
- **描述**: API 根路径信息
- **响应**:
```json
{
  "success": true,
  "message": "API 根路径",
  "version": "1.0.0",
  "timestamp": "2026-02-27 00:00:00"
}
```

## 用户模块路由 (`/api/users`)

### 1. 获取用户列表
- **GET** `/api/users`
- **描述**: 获取所有用户列表（不包含密码）
- **响应**:
```json
{
  "success": true,
  "data": [
    {
      "_id": "60d5ec3f9b1d8e3f4c8a9b21",
      "username": "admin",
      "email": "admin@example.com",
      "role": "admin",
      "createdAt": "2026-02-27T00:00:00.000Z",
      "updatedAt": "2026-02-27T00:00:00.000Z"
    }
  ],
  "timestamp": "2026-02-27 00:00:00"
}
```

### 2. 获取单个用户
- **GET** `/api/users/:id`
- **描述**: 根据 ID 获取单个用户（不包含密码）
- **参数**: 
  - `id` (required): 用户 ID
- **响应**:
```json
{
  "success": true,
  "data": {
    "_id": "60d5ec3f9b1d8e3f4c8a9b21",
    "username": "admin",
    "email": "admin@example.com",
    "role": "admin",
    "createdAt": "2026-02-27T00:00:00.000Z",
    "updatedAt": "2026-02-27T00:00:00.000Z"
  },
  "timestamp": "2026-02-27 00:00:00"
}
```

### 3. 创建用户
- **POST** `/api/users`
- **描述**: 创建新用户
- **请求体**:
```json
{
  "username": "admin",
  "email": "admin@example.com",
  "password": "123456",
  "role": "admin"
}
```
- **响应**:
```json
{
  "success": true,
  "message": "用户创建成功",
  "data": {
    "_id": "60d5ec3f9b1d8e3f4c8a9b21",
    "username": "admin",
    "email": "admin@example.com",
    "role": "admin",
    "createdAt": "2026-02-27T00:00:00.000Z",
    "updatedAt": "2026-02-27T00:00:00.000Z"
  },
  "timestamp": "2026-02-27 00:00:00"
}
```

### 4. 更新用户
- **PUT** `/api/users/:id`
- **描述**: 更新用户信息
- **参数**: 
  - `id` (required): 用户 ID
- **请求体**:
```json
{
  "username": "admin",
  "email": "admin@example.com",
  "role": "user"
}
```
- **响应**:
```json
{
  "success": true,
  "message": "用户更新成功",
  "data": {
    "_id": "60d5ec3f9b1d8e3f4c8a9b21",
    "username": "admin",
    "email": "admin@example.com",
    "role": "user",
    "createdAt": "2026-02-27T00:00:00.000Z",
    "updatedAt": "2026-02-27T00:00:00.000Z"
  },
  "timestamp": "2026-02-27 00:00:00"
}
```

### 5. 删除用户
- **DELETE** `/api/users/:id`
- **描述**: 删除用户
- **参数**: 
  - `id` (required): 用户 ID
- **响应**:
```json
{
  "success": true,
  "message": "用户删除成功",
  "timestamp": "2026-02-27 00:00:00"
}
```

## 错误响应

所有错误都会返回统一格式：

```json
{
  "success": false,
  "message": "错误信息",
  "timestamp": "2026-02-27 00:00:00",
  "path": "/api/users"
}
```

### 常见错误码

| 错误码 | 说明 |
|--------|------|
| 400 | 请求参数错误 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

## 使用示例

### 创建用户
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@example.com",
    "password": "123456",
    "role": "admin"
  }'
```

### 获取用户列表
```bash
curl -X GET http://localhost:3000/api/users
```

### 更新用户
```bash
curl -X PUT http://localhost:3000/api/users/60d5ec3f9b1d8e3f4c8a9b21 \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@example.com",
    "role": "user"
  }'
```

### 删除用户
```bash
curl -X DELETE http://localhost:3000/api/users/60d5ec3f9b1d8e3f4c8a9b21
```
