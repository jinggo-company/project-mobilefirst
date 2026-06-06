# PRD — MobileFirst SaaS

## 需求概述

MobileFirst SaaS 是一个面向中国开发者的跨平台移动应用启动模板（React Native / Expo）。
通过 `npm create mobilefirst` 脚手架，开发者可在 5 分钟内获得完整项目结构，包含前端、后端、数据库、API 文档、支付模板及 ICP 备案指引。

## 验收标准

### AC-1: React Native + Expo + TypeScript + NativeWind 脚手架
- 项目包含完整的 React Native + Expo + TypeScript + NativeWind 脚手架
- 开发者可通过 `npm create mobilefirst <project-name>` 快速初始化项目
- 5 分钟内获得可运行的项目结构

### AC-2: 前端屏幕组件
- HomeScreen / LoginScreen / RegisterScreen / ProfileScreen / TemplateListScreen

### AC-3: 导航系统
- Stack + Tab 导航配置完整

### AC-4: 认证模块
- 注册/登录接口可用

### AC-5: 用户管理
- 用户 CRUD API

### AC-6: 模板系统
- 模板列表/详情 API

### AC-7: 支付集成
- 微信支付/支付宝模板

### AC-8: Prisma 数据库迁移工具
- User / Project / Template / Payment 数据模型
- `npm run db:migrate` 可执行迁移
- `npm run db:generate` 可生成 Prisma Client

### AC-9: 后端 API Swagger 文档
- Express.js 后端服务可启动
- `/api/docs` 可访问 Swagger UI
- 所有 API 端点有 Swagger 注解

### AC-10: 支付模板
- 微信支付/支付宝集成模板

### AC-11: ICP 备案指引文档
- `docs/ICP_FILING_GUIDE.md` 包含完整备案流程

### AC-12: 完整文档
- README + TECH_STACK + ARCHITECTURE 文档齐全

## 测试场景

### 场景 1: 从零部署
- 克隆仓库 → npm install → 数据库迁移 → 启动服务

### 场景 2: API 功能验证
- 注册 → 登录 → 获取用户资料 → 更新资料

### 场景 3: 破坏性测试
- 边界值、非法输入、并发、依赖不可用
