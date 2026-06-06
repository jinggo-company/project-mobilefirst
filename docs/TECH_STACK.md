# MobileFirst — 技术栈文档

## 前端
- **框架**: React Native 0.76.6
- **路由**: Expo Router 4.0 (基于 React Navigation)
- **语言**: TypeScript 5.7
- **样式**: NativeWind 4.1 (Tailwind CSS 3.4)
- **构建工具**: Metro (Expo 默认)
- **状态管理**: Zustand 5.0

## 后端
- **框架**: Express 4.21
- **语言**: TypeScript
- **运行**: tsx (开发) / Node.js (生产)
- **API 文档**: Swagger UI + swagger-jsdoc

## 数据库
- **ORM**: Prisma 6.2
- **数据库**: SQLite (开发) / PostgreSQL (生产)

## 开发工具
- **脚手架**: scripts/create-mobilefirst.sh
- **测试**: Jest + jest-expo
- **Lint**: ESLint 9

## 国内优化
- **npm 镜像**: registry.npmmirror.com
- **Prisma 镜像**: 使用国内源安装
- **Expo 镜像**: 阿里云镜像源
