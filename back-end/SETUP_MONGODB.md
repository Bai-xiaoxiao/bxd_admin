# MongoDB 数据库创建指南

## 方法一：使用 MongoDB Compass（推荐新手）

### 1. 启动 MongoDB 服务

如果你安装了 MongoDB，首先需要启动服务：

**Windows 服务方式：**
```powershell
# 以管理员身份运行 PowerShell
net start MongoDB
```

**手动启动方式：**
```powershell
# 创建数据目录
mkdir C:\data\db

# 启动 MongoDB 服务器（根据你的安装路径调整）
"C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --dbpath "C:\data\db"
```

### 2. 使用 MongoDB Compass 连接

1. 打开 MongoDB Compass（安装 MongoDB 时会自动安装）
2. 连接字符串：`mongodb://localhost:27017`
3. 点击 "Connect"
4. 在左侧数据库列表中，你会看到系统数据库
5. 点击 "Create Database" 按钮
6. 输入数据库名称：`bxd-admin`
7. 点击 "Create Database"

### 3. 验证数据库创建

在 MongoDB Compass 中，你应该能看到 `bxd-admin` 数据库出现在列表中。

## 方法二：使用命令行

### 1. 启动 MongoDB 服务器

打开 PowerShell 或命令提示符：

```bash
# 创建数据目录
mkdir C:\data\db

# 启动 MongoDB（根据你的安装路径调整）
mongod --dbpath C:\data\db
```

### 2. 创建数据库

打开另一个终端窗口：

```bash
# 使用 mongosh（MongoDB Shell）
mongosh

# 在 MongoDB Shell 中执行以下命令：
use bxd-admin
db.createCollection("test")
db.test.insertOne({ message: "Database created" })
show collections
```

### 3. 验证数据库

```bash
# 查看所有数据库
show databases

# 或者
show dbs
```

你应该能看到 `bxd-admin` 数据库（可能需要插入数据后才会显示）。

## 配置后端项目

创建数据库后，确保你的 `.env` 文件包含正确的连接字符串：

```env
MONGODB_URI=mongodb://localhost:27017/bxd-admin
```

## 常见问题

### 1. MongoDB 服务未启动

检查服务状态：
```powershell
Get-Service -Name MongoDB
```

启动服务：
```powershell
net start MongoDB
```

### 2. MongoDB 命令未找到

将 MongoDB 的 bin 目录添加到系统 PATH：
- 打开"系统环境变量"设置
- 编辑 PATH 变量
- 添加 MongoDB 的 bin 目录路径，例如：`C:\Program Files\MongoDB\Server\7.0\bin`

### 3. 权限问题

确保数据目录有写入权限：
```powershell
# 创建数据目录
mkdir C:\data\db

# 设置权限（如果需要）
icacls C:\data\db /grant Everyone:F
```

## 验证后端连接

启动后端项目：

```bash
cd back-end
npm run dev
```

如果连接成功，你应该会看到日志输出：
```
MongoDB connected successfully
Server running on port 3000
```

## 使用 Mongoose 创建集合

后端项目启动后，Mongoose 会自动根据模型创建集合。你也可以手动创建：

```typescript
// 在你的代码中
const user = new User({
  username: 'admin',
  email: 'admin@example.com',
  password: '123456',
  role: 'admin'
});

await user.save();
```

这样就完成了数据库和集合的创建！
