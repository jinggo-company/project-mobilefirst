# MobileFirst

面向中国开发者的跨平台移动应用启动模板。

## 技术栈

- **前端**: React Native + Expo Router + TypeScript + NativeWind (Tailwind)
- **后端**: Express + TypeScript + Swagger API 文档
- **数据库**: SQLite + Prisma ORM
- **平台**: iOS + Android + Web

## 快速开始

### 使用脚手架创建项目

```bash
# 5 分钟获得完整项目
./scripts/create-mobilefirst.sh my-app
cd my-app
npm start
```

### 手动运行

```bash
npm install
npm start          # Expo 开发服务器
npm run server:dev # 后端 API (Swagger: http://localhost:3001/api-docs)
npm run db:migrate # 数据库迁移
npm run db:studio  # Prisma 数据库管理界面
```

## 项目结构

```
├── app/                    # Expo Router 页面
│   ├── _layout.tsx         # 根布局
│   ├── index.tsx           # 首页
│   ├── (tabs)/             # Tab 导航
│   └── (auth)/             # 认证相关页面
├── server/                 # Express 后端
│   ├── index.ts            # 入口
│   ├── routes/             # API 路由
│   ├── db/                 # Prisma schema
│   └── config/             # 配置 (Swagger)
├── scripts/                # 脚手架脚本
├── docs/                   # 文档
└── tests/                  # 测试
```

## 功能特性

- ✅ 跨平台 (iOS / Android / Web)
- ✅ NativeWind (Tailwind CSS) 样式
- ✅ Tab 导航 + 路由系统
- ✅ 手机号 / 微信登录
- ✅ Prisma ORM + SQLite
- ✅ Swagger API 文档
- ✅ ICP 备案指引
- ✅ 国内镜像加速 (npm registry)

## 部署

### 移动端构建
```bash
npx expo build:android   # Android APK
npx expo build:ios       # iOS
```

### 后端部署
```bash
cd server
npm run build
npm start
```
