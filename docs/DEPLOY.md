# 部署指南

## 一、快速启动（开发环境）

### 1. 后端 (Python FastAPI)

`ash
cd backend

# 安装依赖
pip install -r requirements.txt

# 配置 API Key
cp .env.example .env
# 编辑 .env, 填入 MUAPI_KEY

# 启动服务
python -m uvicorn api:app --reload --host 0.0.0.0 --port 8000
`

API 访问: http://localhost:8000  
API 文档: http://localhost:8000/docs

### 2. Web 前端 (Next.js)

`ash
cd apps/web
npm install
npm run dev
`

访问: http://localhost:3000

### 3. PC 桌面端 (Electron)

`ash
cd apps/desktop
npm install
npm run dev
`

### 4. 移动端 (React Native)

`ash
cd apps/mobile
npm install

# Android
npm run android

# iOS (macOS only)
npm run ios
`

---

## 二、Docker 部署（生产环境）

`ash
# 一键启动
docker-compose up -d

# 查看日志
docker-compose logs -f

# 停止
docker-compose down
`

访问: http://localhost

---

## 三、获取 API Key

### MuAPI（推荐，快速体验）
1. 访问 https://muapi.ai 注册账号
2. 创建 API Key
3. 填入 ackend/.env 的 MUAPI_KEY

### 其他 AI 厂商配置
编辑 ackend/.env:
`yaml
# LLM 配置
OPENAI_API_KEY=sk-xxx
OPENAI_BASE_URL=https://api.openai.com/v1

# 图片生成（可选）
MINIMAX_API_KEY=...
VOLCANO_API_KEY=...

# 视频生成（可选）
SEEDANCE_API_KEY=...
KLING_API_KEY=...
`

---

## 四、PC 端打包

`ash
cd apps/desktop

# Windows 安装包
npm run build:win

# macOS DMG
npm run build:mac

# Linux AppImage
npm run build:linux
`

打包后的安装包在 pps/desktop/dist/ 目录。

---

## 五、移动端打包

### Android APK
`ash
cd apps/mobile
cd android
./gradlew assembleRelease
`

APK 位置: pps/mobile/android/app/build/outputs/apk/release/

### iOS IPA (macOS)
`ash
cd apps/mobile/ios
# 使用 Xcode 打开并 Archive
`

---

## 六、三端互通说明

数据通过后端 API 同步，三端共享同一套数据源：

- **PC/Web/H5**: 通过 REST API + SSE 实时通信
- **Mobile**: 通过 REST API + WebSocket
- **桌面端**: 內嵌 Web 前端 + 本地 Python 进程

### 跨端数据同步

`
┌─────────┐     ┌──────────┐     ┌─────────┐
│  PC端    │────▶│          │◀────│ 手机APP │
│(Electron)│     │ Backend  │     │ (RN)    │
└─────────┘     │  API     │     └─────────┘
                │ :8000    │
┌─────────┐     │          │     ┌─────────┐
│  H5 Web  │────▶│          │◀────│ 小程序  │
│(Next.js) │     └──────────┘     │ (可选)  │
└─────────┘                       └─────────┘
`

---

## 七、更多配置

请参考 ackend/.env.example 获取完整的配置项说明。
