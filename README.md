# MobileFirst SaaS

面向中国开发者的跨平台移动应用启动模板（React Native / Expo）

## 项目简介

MobileFirst SaaS 是一个基于 React Native + Expo + TypeScript + NativeWind 的跨平台移动应用启动模板。开发者通过 `npm create mobilefirst` 即可在 5 分钟内获得一个完整的项目脚手架，包含：

- 前端：React Native + Expo + TypeScript + NativeWind（Tailwind CSS）
- 后端：Express.js + TypeScript REST API
- 数据库：Prisma ORM + SQLite（支持迁移至 PostgreSQL）
- API 文档：Swagger/OpenAPI 自动生成
- 支付：微信支付 / 支付宝集成模板
- ICP 备案：中国境内部署合规指引

## 快速开始

### 1. 创建项目

```bash
# 使用 create 脚手架（5 分钟内完成）
npm create mobilefirst my-app
cd my-app
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置环境变量

```bash
cp .env.example .env
# 编辑 .env 文件，修改 JWT_SECRET 等配置
```

### 4. 数据库初始化

```bash
npm run db:migrate   # Prisma 数据库迁移
npm run db:seed      # 填充种子数据（可选）
```

### 5. 启动开发服务器

```bash
# 移动端（Expo）
npm start            # 启动 Expo DevTools
npm run tunnel       # 通过隧道远程访问

# 后端 API 服务
npm run server:dev   # 开发模式（热重载）
```

### 6. 访问 API 文档

启动后端服务后，访问 `http://localhost:3000/api/docs` 查看 Swagger API 文档。

## 项目结构

```
project-mobilefirst/
├── App.tsx                  # 应用入口
├── app.json                 # Expo 配置
├── package.json             # 依赖与脚本
├── tsconfig.json            # TypeScript 配置
├── tailwind.config.js       # Tailwind CSS / NativeWind 配置
├── babel.config.js          # Babel 配置
├── index.js                 # 应用注册入口
├── .env.example             # 环境变量模板
├── prisma/
│   └── schema.prisma        # Prisma 数据模型
├── server/
│   ├── index.ts             # Express 服务入口
│   ├── middleware/
│   │   └── swagger.ts       # Swagger 文档中间件
│   ├── routes/
│   │   ├── auth.ts          # 认证路由（注册/登录）
│   │   └── users.ts         # 用户路由
│   └── scripts/
│       └── generate-swagger.ts
├── src/
│   ├── components/          # 可复用 UI 组件
│   ├── screens/             # 页面组件
│   ├── navigation/          # 导航配置
│   └── utils/               # 工具函数
├── assets/                  # 静态资源
└── docs/                    # 项目文档
    ├── PRD.md
    ├── TECH_STACK.md
    ├── ARCHITECTURE.md
    ├── TEST_CASES.md
    └── ICP_FILING_GUIDE.md  # ICP 备案指引
```

## 测试

```bash
npm test
```

## 部署

### Docker Compose

```bash
docker-compose up -d
```

### 生产环境

- 前端：`npx expo export` 打包后上传至 App Store / 各大安卓市场
- 后端：Node.js 服务部署至云服务器（需完成 ICP 备案）
- 数据库：生产环境使用 PostgreSQL 替代 SQLite

## 相关文档

- [技术栈文档](./docs/TECH_STACK.md)
- [架构文档](./docs/ARCHITECTURE.md)
- [测试案例](./docs/TEST_CASES.md)
- [ICP 备案指引](./docs/ICP_FILING_GUIDE.md)
