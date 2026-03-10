# MongoDB 数据库创建脚本
# 请根据你的 MongoDB 安装路径修改以下变量

# MongoDB 安装路径（请根据实际情况修改）
$mongoPath = "C:\Program Files\MongoDB\Server\7.0\bin"

# 数据库路径
$dataPath = "C:\data\db"

# 检查并创建数据目录
if (-not (Test-Path $dataPath)) {
    Write-Host "创建数据目录: $dataPath"
    New-Item -ItemType Directory -Path $dataPath | Out-Null
}

# 检查 MongoDB 是否已运行
$mongoProcess = Get-Process -Name "mongod" -ErrorAction SilentlyContinue

if ($mongoProcess) {
    Write-Host "MongoDB 服务已在运行"
} else {
    Write-Host "启动 MongoDB 服务..."
    
    # 检查 mongod 是否存在
    $mongodPath = Join-Path $mongoPath "mongod.exe"
    
    if (Test-Path $mongodPath) {
        # 启动 MongoDB 服务器
        Start-Process -FilePath $mongodPath -ArgumentList "--dbpath `"$dataPath`"" -NoNewWindow
        
        Write-Host "MongoDB 启动中，请等待 3 秒..."
        Start-Sleep -Seconds 3
    } else {
        Write-Host "错误: 找不到 mongod.exe，请检查 MongoDB 安装路径"
        Write-Host "请将 mongod.exe 添加到系统 PATH 或修改脚本中的 $mongoPath 变量"
        exit 1
    }
}

# 使用 MongoDB Shell 连接并创建数据库
Write-Host "`n正在连接 MongoDB 并创建数据库..."

# 创建数据库的 JavaScript 脚本
$script = @"
// 切换到 bxd-admin 数据库
use bxd-admin;

// 插入一个测试文档来创建数据库
db.createCollection("test");
db.test.insertOne({ 
    message: "Database created successfully", 
    createdAt: new Date() 
});

// 显示所有数据库
db.adminCommand("listDatabases");

// 显示当前数据库的集合
show collections;
"@

# 保存脚本到临时文件
$tempScript = [System.IO.Path]::GetTempFileName() + ".js"
$script | Out-File -FilePath $tempScript -Encoding UTF8

# 使用 mongosh 连接并执行脚本
$mongoShell = Join-Path $mongoPath "mongosh.exe"

if (Test-Path $mongoShell) {
    & $mongoShell --file $tempScript
} else {
    # 如果 mongosh 不存在，尝试使用 mongo
    $mongoLegacy = Join-Path $mongoPath "mongo.exe"
    if (Test-Path $mongoLegacy) {
        & $mongoLegacy $tempScript
    } else {
        Write-Host "错误: 找不到 MongoDB Shell (mongosh 或 mongo)"
        Write-Host "请将 MongoDB 的 bin 目录添加到系统 PATH"
    }
}

# 清理临时文件
Remove-Item $tempScript -ErrorAction SilentlyContinue

Write-Host "`n数据库创建完成！"
Write-Host "你可以在 .env 文件中使用以下配置:"
Write-Host "MONGODB_URI=mongodb://localhost:27017/bxd-admin"
