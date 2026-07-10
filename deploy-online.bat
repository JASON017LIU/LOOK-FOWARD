@echo off
chcp 65001 >nul
echo ============================================
echo    重逢蒸馏器 - 一键部署到互联网
echo ============================================
echo.

echo [1/5] 检查Node.js环境...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 错误: 未检测到Node.js，请先安装Node.js
    echo 下载地址: https://nodejs.org/zh-cn/download/
    pause
    exit /b 1
)
echo Node.js: OK

echo.
echo [2/5] 检查ngrok...
ngrok --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 未检测到ngrok，正在下载...
    powershell -Command "Invoke-WebRequest -Uri 'https://bin.equinox.io/c/bNyj1mQVY4c/ngrok-v3-stable-windows-amd64.zip' -OutFile 'ngrok.zip'"
    powershell -Command "Expand-Archive -Path 'ngrok.zip' -DestinationPath '.' -Force"
    del ngrok.zip
    echo ngrok安装完成，请先注册账号并设置认证令牌:
    echo   1. 访问 https://ngrok.com/ 注册账号
    echo   2. 获取认证令牌后执行: ngrok config add-authtoken YOUR_TOKEN
    echo.
    pause
)
echo ngrok: OK

echo.
echo [3/5] 安装依赖...
pnpm install
if %errorlevel% neq 0 (
    echo 错误: 依赖安装失败
    pause
    exit /b 1
)
echo 依赖安装: OK

echo.
echo [4/5] 构建前端...
pnpm run build
if %errorlevel% neq 0 (
    echo 错误: 前端构建失败
    pause
    exit /b 1
)
echo 前端构建: OK

echo.
echo [5/5] 启动服务并部署到互联网...
echo.
echo 启动后端服务...
start /B pnpm run server

echo 等待服务启动...
timeout /t 3 /nobreak >nul

echo 启动ngrok内网穿透...
echo.
echo 公网访问地址将显示在下方，复制给其他人即可访问
echo 按 Ctrl+C 停止服务
echo.
ngrok http --host-header=rewrite 3001
