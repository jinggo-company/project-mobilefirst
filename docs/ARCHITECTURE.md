# MobileFirst — 架构文档

## 项目结构

```
project-mobilefirst/
├── app/                        # Expo Router 路由 (文件系统路由)
│   ├── _layout.tsx             # 根布局 (Stack + StatusBar)
│   ├── index.tsx               # 启动页/欢迎页
│   ├── (auth)/                 # 认证路由组 (不显示 TabBar)
│   │   └── login.tsx           # 登录页 (手机号 + 微信)
│   └── (tabs)/                 # Tab 导航路由组
│       ├── _layout.tsx         # Tab 布局
│       ├── home.tsx            # 首页
│       ├── profile.tsx         # 个人中心
│       └── settings.tsx        # 设置页
├── src/                        # 共享代码
│   ├── components/             # 可复用 UI 组件
│   ├── screens/                # 屏幕组件
│   ├── services/               # API 服务层
│   ├── utils/                  # 工具函数
│   ├── hooks/                  # 自定义 Hooks
│   └── store/                  # Zustand 状态管理
├── server/                     # Express 后端
│   ├── index.ts                # 入口 + 中间件
│   ├── config/swagger.ts       # Swagger 配置
│   ├── routes/                 # API 路由
│   │   └── users.ts            # 用户 API (含 Swagger 注释)
│   ├── middleware/             # 中间件
│   └── db/                     # Prisma 数据库
│       └── schema.prisma       # 数据库模型定义
├── docs/                       # 项目文档
│   ├── TECH_STACK.md           # 技术栈文档
│   ├── ARCHITECTURE.md         # 架构文档
│   ├── TEST_CASES.md           # 测试案例
│   └── ICP_FILING_GUIDE.md     # ICP 备案指引
├── scripts/                    # 脚手架脚本
│   └── create-mobilefirst.sh   # 5 分钟项目初始化
├── tests/                      # 测试文件
├── assets/                     # 静态资源
├── package.json                # 前端依赖
├── app.json                    # Expo 配置
├── tsconfig.json               # TypeScript 配置
├── tailwind.config.js          # Tailwind CSS 配置
├── metro.config.js             # Metro bundler 配置
├── babel.config.js             # Babel 配置
└── global.css                  # NativeWind 入口 CSS
```

## 关键设计决策

### 1. Expo Router 文件系统路由
- 使用 Expo Router 4.0，基于文件系统的路由
- (auth) 和 (tabs) 为路由组，控制导航行为

### 2. NativeWind (Tailwind CSS)
- 通过 NativeWind 在 React Native 中使用 Tailwind 类名
- className 直接写在组件上，无需 StyleSheet

### 3. Prisma + SQLite
- 开发阶段使用 SQLite，零配置
- 生产可切换 PostgreSQL，schema 不变

### 4. Express 后端
- 轻量级 Express + Swagger 文档
- swagger-jsdoc 从 JSDoc 注释自动生成 OpenAPI 文档
