@echo off
echo ========================================
echo   AI短剧漫剧平台 - 一键启动
echo ========================================

echo.
echo [1/3] 启动后端服务...
start "Backend" cmd /c "cd /d %~dp0backend && python -m uvicorn api:app --reload --host 0.0.0.0 --port 8000"

timeout /t 3 /nobreak >nul

echo [2/3] 启动 Web 前端...
start "Web Frontend" cmd /c "cd /d %~dp0apps\web && npm run dev"

echo [3/3] 启动桌面端（可选）...
echo 如需启动桌面端，请在其他终端运行：
echo   cd apps\desktop ^&^& npm run dev

echo.
echo ========================================
echo   Web:  http://localhost:3000
echo   API:  http://localhost:8000
echo   Docs: http://localhost:8000/docs
echo ========================================
echo.
pause
