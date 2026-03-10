# MongoDB 启动和数据库创建完整指南

## 步骤 1: 启动 MongoDB 服务

### 方法 A: 使用 Windows 服务（推荐）

1. **以管理员身份打开 PowerShell**
2. **检查 MongoDB 服务状态**：
```powershell
Get-Service -Name "MongoDB"
```

3. **如果服务存在但未运行，启动服务**：
```powershell
Start-Service -Name "MongoDB"
```

4. **如果服务不存在，安装 MongoDB 服务**：
```powershell
# 首先创建数据目录
mkdir C:\data\db

# 安装 MongoDB 服务（根据你的安装路径调整）
"C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --install --dbpath "C:\data\db"
```

### 方法 B: 手动启动 MongoDB

1. **创建数据目录**：
```powershell
mkdir C:\data\db
```

2. **启动 MongoDB 服务器**：
```powershell
# 根据你的 MongoDB 安装路径调整
"C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --dbpath "C:\data\db"
```

3. **保持这个终端窗口打开**（不要关闭）

## 步骤 2: 使用 MongoDB Compass 创建数据库

1. **打开 MongoDB Compass**
   - 在开始菜单搜索 "MongoDB Compass"
   - 或者直接运行 `mongodb-compass`

2. **连接到 MongoDB**
   - 连接字符串：`mongodb://localhost:27017`
   - 点击 "Connect" 按钮

3. **创建数据库**
   - 在左侧数据库列表中，点击 "Create Database" 按钮
   - 输入数据库名称：`bxd-admin`
   - 点击 "Create Database" 按钮

4. **验证数据库创建**
   - 在左侧数据库列表中，你应该能看到 `bxd-admin` 数据库
   - 点击数据库名称，查看集合

## 步骤 3: 配置后端项目

确保 `.env` 文件包含正确的配置：

```env
MONGODB_URI=mongodb://localhost:27017/bxd-admin
```

## 步骤 4: 重启后端服务

在后端项目目录中：

```bash
# 停止当前服务（Ctrl+C）
# 然后重新启动
npm run dev
```

你应该会看到：
```
MongoDB connected successfully
Server running on port 3000
```

## 常见问题解决

### 问题 1: MongoDB 服务无法启动

**错误信息**：`The service did not start due to a logon failure`

**解决方案**：
```powershell
# 检查服务配置
sc.exe qc MongoDB

# 修改服务账户为本地系统
sc.exe config MongoDB obj= "LocalSystem"
```

### 问题 2: 端口已被占用

**错误信息**：`Address already in use`

**解决方案**：
```powershell
# 查找占用端口的进程
netstat -ano | findstr :27017

# 终止进程（替换 PID）
taskkill /PID <PID> /F
```

### 问题 3: 权限问题

**错误信息**：`Permission denied`

**解决方案**：
```powershell
# 确保数据目录有正确的权限
mkdir C:\data\db
icacls C:\data\db /grant Everyone:F
```

### 问题 4: MongoDB Compass 无法连接

**解决方案**：
1. 确保 MongoDB 服务器正在运行
2. 检查防火墙设置
3. 尝试使用不同的连接字符串：
   - `mongodb://localhost:27017`
   - `mongodb://127.0.0.1:27017`

## 验证数据库创建

创建数据库后，你可以通过以下方式验证：

### 使用 MongoDB Compass
- 在左侧数据库列表中查看 `bxd-admin` 数据库
- 点击数据库名称，查看集合

### 使用命令行
```bash
# 启动 mongosh
mongosh

# 在 MongoDB Shell 中执行：
use bxd-admin
show collections
```

### 使用后端 API
访问 `http://localhost:3000/health` 应该返回：
```json
{
  "success": true,
  "status": "healthy"
}
```

## 下一步

数据库创建成功后，你可以：

1. **启动后端服务**：
```bash
npm run dev
```

2. **测试 API**：
- 访问 `http://localhost:3000/`
- 访问 `http://localhost:3000/health`

3. **开始开发 API**：
- 创建控制器
- 实现业务逻辑
- 添加验证

---

**提示**：如果遇到任何问题，请检查：
1. MongoDB 服务是否正在运行
2. 数据目录是否存在且有正确的权限
3. 端口 27017 是否被其他程序占用
4. 防火墙设置是否允许 MongoDB 连接
