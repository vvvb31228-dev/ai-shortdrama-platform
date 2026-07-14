# 🎬 AI短剧漫剧平台

<div align="center">

**从创意到成片 · 一键生成 · 三端互通**

[![Node Version](https://img.shields.io/badge/Node.js-20+-339933)](https://nodejs.org)
[![Python](https://img.shields.io/badge/Python-3.10+-3776AB)](https://python.org)
[![React Native](https://img.shields.io/badge/React_Native-0.73-61DAFB)](https://reactnative.dev)
[![Electron](https://img.shields.io/badge/Electron-28-47848F)](https://electronjs.org)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

[快速开始](#快速开始) • [功能特性](#功能特性) • [技术架构](#技术架构) • [部署指南](#部署指南)

</div>

---

## 📖 项目简介

AI短剧漫剧平台是一个**全流程AI短剧/漫剧生成工具**，从剧本创作、人物三视图设计、场景管理到智能剪辑，覆盖短剧制作的完整工作流。

### 核心能力

| 功能 | 描述 |
|---|---|
| 🎭 **人物设计** | AI生成角色形象，支持正面/侧面/背面三视图，角色一致性 |
| 🌄 **场景管理** | 场景编辑、背景图生成、镜头位设计 |
| 📝 **剧本生成** | AI自动拆解剧本为分镜脚本，支持LLM驱动 |
| 🎬 **智能剪辑** | 自动合成视频+配音+字幕，支持场景拼接 |
| 📱 **三端互通** | PC客户端、手机APP、H5网页，数据无缝同步 |

### 三端支持

| 端 | 技术栈 | 适用场景 |
|---|---|---|
| 🖥️ **PC Desktop** | Electron + React | 专业创作者，全功能操作 |
| 📱 **Mobile App** | React Native | 手机端随时随地创作 |
| 🌐 **H5 Web** | Next.js | 快速预览，轻量使用 |

---

## ✨ 功能特性

### 🎭 人物三视图系统
- AI根据文本描述生成角色形象
- **正面/侧面/背面**三视图一键生成
- 角色一致性保持（IP-Adapter技术）
- 批量角色创建与管理
- 角色音色分配

### 🌄 场景与画面稳定性
- 场景自动拆分与管理
- 稳定的背景图生成
- 镜头角度设计
- 时间/光线/氛围控制

### 📝 智能剧本生成
- AI Agent驱动：Screenwriter → Character Extractor → Storyboard Artist
- 小说→格式化剧本改写
- 剧本→分镜序列拆解
- 多厂商AI支持（OpenAI、MiniMax、火山引擎等）

### 🎬 智能视频合成
- 图生视频（MiniMax/Seedance/Kling）
- TTS语音合成
- 自动字幕添加
- 多镜头拼接与转场

---

## 🛠️ 技术架构

`
ai-shortdrama-platform/
├── backend/                    # Python FastAPI 后端
│   ├── api.py                 # API 路由 (生成、项目管理、角色管理等)
│   ├── agents/                # AI Agent 模块
│   │   ├── screenwriter.py          # 编剧 Agent
│   │   ├── character_extractor.py   # 角色提取 Agent
│   │   └── storyboard_artist.py     # 分镜 Agent
│   ├── pipelines/             # 工作流管线
│   │   ├── idea2video.py            # 创意→视频管线
│   │   └── script2video.py          # 剧本→视频管线
│   ├── tools/                 # AI 工具适配层
│   │   ├── muapi_llm.py             # LLM 接口
│   │   ├── muapi_image_generator.py # 图片生成
│   │   └── muapi_video_generator.py # 视频生成
│   └── interfaces/            # 数据模型
│       ├── character.py             # 角色数据
│       └── shot.py                  # 分镜数据
│
├── apps/
│   ├── web/                   # 🌐 H5 网页 (Next.js 14)
│   │   ├── app/               # 页面路由
│   │   ├── components/        # 组件
│   │   │   ├── IdeaForm.js           # 创意表单
│   │   │   ├── PipelineProgress.js   # 生成进度
│   │   │   ├── VideoResult.js        # 视频播放
│   │   │   ├── ProjectList.js        # 项目管理
│   │   │   ├── CharacterWorkshop.js  # 角色工坊
│   │   │   ├── SceneManager.js       # 场景管理
│   │   │   └── StoryboardView.js     # 分镜视图
│   │   └── ...
│   │
│   ├── desktop/               # 🖥️ PC 客户端 (Electron)
│   │   ├── main.js            # Electron 主进程
│   │   ├── preload.js         # 预加载脚本
│   │   └── package.json       # 打包配置
│   │
│   └── mobile/                # 📱 移动APP (React Native)
│       ├── src/
│       │   ├── screens/       # 页面
│       │   ├── components/    # 组件
│       │   └── services/      # API 服务
│       └── ...
│
├── packages/
│   └── shared/                # 共享类型定义
│       └── src/index.ts
│
└── docker-compose.yml         # 一键部署
`

---

## 🚀 快速开始

### 环境准备

| 软件 | 版本 | 用途 |
|---|---|---|
| Node.js | 20+ | 前端开发和运行 |
| Python | 3.10+ | 后端运行 |
| FFmpeg | 4.0+ | 视频处理 |
| npm/yarn | 最新 | 包管理 |

### 1️. 克隆并安装依赖

`ash
# 克隆项目
git clone https://github.com/your-username/ai-shortdrama-platform.git
cd ai-shortdrama-platform

# 安装 Python 依赖
cd backend
pip install -r requirements.txt
cd ..

# 安装 Web 前端依赖
cd apps/web
npm install
cd ../..
`

### 2️. 配置 API Key

`ash
cd backend
cp .env.example .env
# 编辑 .env 文件，填入你的 API Key
# 支持：OpenAI、MiniMax、火山引擎、MuAPI 等
`

### 3️. 启动开发环境

`ash
# 终端1：启动后端
cd backend
python -m uvicorn api:app --reload --port 8000

# 终端2：启动 Web 前端
cd apps/web
npm run dev

# 终端3（可选）：启动桌面客户端
cd apps/desktop
npm run dev

# 终端4（可选）：启动移动APP
cd apps/mobile
npm start
`

### 4️. 访问

- **Web/H5**: http://localhost:3000
- **API**: http://localhost:8000
- **Desktop**: Electron 应用自动启动
- **Mobile**: 扫码或在模拟器中打开

---

## 📱 各端构建指南

### 🖥️ PC Desktop (Electron)

`ash
cd apps/desktop
npm install

# 开发模式
npm run dev

# 构建安装包
npm run build:win    # Windows
npm run build:mac    # macOS
npm run build:linux  # Linux
`

### 📱 Mobile App (React Native)

`ash
cd apps/mobile
npm install

# Android
npm run android

# iOS
npm run ios

# 构建 Release
npm run build:android
npm run build:ios
`

### 🌐 H5 Web (Next.js)

`ash
cd apps/web
npm install

# 开发
npm run dev

# 构建
npm run build
`

---

## 🐳 Docker 一键部署

`ash
# 启动所有服务
docker-compose up -d

# 查看日志
docker-compose logs -f
`

---

## 🔌 API 接口

| 方法 | 路径 | 描述 |
|---|---|---|
| POST | /api/generate | 提交AI生成任务 |
| GET | /api/jobs/{id} | 获取任务状态 |
| GET | /api/jobs/{id}/stream | SSE 实时进度流 |
| POST | /api/projects | 创建项目 |
| GET | /api/projects | 项目列表 |
| GET | /api/projects/{id} | 项目详情 |
| POST | /api/characters | 添加角色 |
| POST | /api/character-views/generate | 生成角色三视图 |
| POST | /api/scenes | 添加场景 |
| POST | /api/storyboard | 添加分镜 |
| POST | /api/smart-edit | 智能剪辑 |
| POST | /api/upload | 文件上传 |
| GET | /api/health | 健康检查 |

---

## 🤝 开源项目参考

本项目基于以下优秀开源项目构建：

| 项目 | 描述 | License |
|---|---|---|
| [MicroDrama AI](https://github.com/Anil-matcha/Open-AI-Micro-Drama-Generator) | Agentic AI 微短剧生成管线 | MIT |
| [Huobao Drama](https://github.com/chatfire-AI/huobao-drama) | AI短剧全流程平台 | CC BY-NC-SA 4.0 |
| [Manga Script Master](https://github.com/snailzsh/manga-script-master) | 漫画脚本与角色一致性 | MIT |

---

## 📄 License

MIT License

---

<p align="center">Made with ❤️ by AI Short Drama Team</p>
