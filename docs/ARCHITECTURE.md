# ARCHITECTURE.md — MobileFirst SaaS 系统架构

## 1. 系统总览

```
┌──────────────────────────────────────────────────────────────┐
│                      MobileFirst SaaS                         │
├──────────────────────────────────────────────────────────────┤
│  Client Layer (React Native / Expo)                           │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐             │
│  │  Screens     │ │ Components  │ │ Navigation  │             │
│  │ (Pages)      │ │ (UI Lib)    │ │ (Stack/Tab) │             │
│  └──────┬───────┘ └──────┬──────┘ └──────┬──────┘             │
│         └────────────────┼───────────────┘                     │
│                    React Native Bridge                          │
├──────────────────────────┼────────────────────────────────────┤
│  Network Layer (HTTP/HTTPS)                                     │
├──────────────────────────┼────────────────────────────────────┤
│  Server Layer (Express.js + TypeScript)                         │
│  ┌─────────────┐ ┌─────────────┐ ┌──────────────────────────┐  │
│  │ Auth Module  │ │ User Module │ │ Template/Payment Modules │  │
│  │ (JWT/OAuth)  │ │ (CRUD)      │ │ (WeChat/Alipay SDKs)     │  │
│  └──────┬───────┘ └──────┬──────┘ └────────────┬─────────────┘  │
│         └────────────────┼─────────────────────┘                │
│                    Prisma ORM                                   │
├──────────────────────────┼────────────────────────────────────┤
│  Data Layer                                                      │
│  ┌──────────────────┐  ┌────────────────────────────────────┐  │
│  │ SQLite (Dev)     │  │ PostgreSQL (Production)             │  │
│  │ ./dev.db         │  │ Cloud RDS                           │  │
│  └──────────────────┘  └────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────────┤
│  Infrastructure                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────────────────┐  │
│  │ Swagger Docs  │  │ Prisma Migrate│  │ ICP Filing Compliance  │  │
│  │ /api/docs     │  │ db:migrate    │  │ 工信部备案系统          │  │
│  └──────────────┘  └──────────────┘  └────────────────────────┘  │
└──────────────────────────────────────────────────────────────────┘
```

## 2. 前端架构 (src/)

### 2.1 目录结构

```
src/
├── components/          # 可复用 UI 组件
│   ├── Button.tsx       # 统一按钮组件
│   ├── Input.tsx        # 表单输入组件
│   ├── Card.tsx         # 卡片容器组件
│   └── Header.tsx       # 顶部导航组件
├── screens/             # 页面组件
│   ├── HomeScreen.tsx   # 首页
│   ├── LoginScreen.tsx  # 登录页
│   ├── RegisterScreen.tsx  # 注册页
│   ├── ProfileScreen.tsx   # 用户中心
│   └── TemplateListScreen.tsx  # 模板列表
├── navigation/          # 导航配置
│   └── AppNavigator.tsx # 根导航器（Stack + Tab）
└── utils/               # 工具函数
    ├── api.ts           # Axios 封装
    ├── storage.ts       # AsyncStorage 封装
    └── cn.ts            # className 合并工具
```

### 2.2 关键接口定义

```typescript
// 用户接口
interface User {
  id: string;
  email: string;
  username: string;
  role: 'user' | 'admin';
  createdAt: string;
}

// 模板接口
interface Template {
  id: string;
  name: string;
  description: string | null;
  category: 'general' | 'ecommerce' | 'social' | 'dashboard';
  price: number;  // 分，0 = 免费
  thumbnail: string | null;
}

// API 响应接口
interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}
```

### 2.3 数据流架构

```
User Action
    │
    ▼
Screen Component
    │ (setState / dispatch)
    ▼
API Utility (axios)
    │ (HTTP POST/GET)
    ▼
Express Server Route
    │ (Zod validation)
    ▼
Prisma Query
    │ (SQL)
    ▼
SQLite / PostgreSQL
    │
    ▼ (Response)
Express → Screen → UI Update
```

## 3. 后端架构 (server/)

### 3.1 模块划分

| 模块 | 文件 | 职责 |
|------|------|------|
| 服务入口 | `server/index.ts` | Express 初始化、中间件挂载、路由注册 |
| Swagger | `server/middleware/swagger.ts` | swagger-jsdoc 配置、OpenAPI spec 生成 |
| 认证 | `server/routes/auth.ts` | 注册、登录、JWT 签发（待实现 bcrypt + JWT） |
| 用户 | `server/routes/users.ts` | 用户 CRUD、个人资料管理 |
| 数据模型 | `prisma/schema.prisma` | User/Project/Template/Payment 模型 |

### 3.2 关键类/接口

```typescript
// Auth 路由
POST   /api/auth/register   → 注册新用户
POST   /api/auth/login      → 登录获取 JWT

// User 路由
GET    /api/users           → 获取用户列表（管理员）
GET    /api/users/me        → 获取当前用户信息
PUT    /api/users/me        → 更新当前用户信息

// 健康检查
GET    /health              → 服务健康检查

// 文档
GET    /api/docs            → Swagger UI
```

### 3.3 数据库 ER 图

```
┌─────────────┐       ┌─────────────┐
│    User     │ 1───N │   Project   │
├─────────────┤       ├─────────────┤
│ id (PK)     │       │ id (PK)     │
│ email (UK)  │       │ name        │
│ username(UK)│       │ ownerId(FK) │
│ password    │       │ templateId  │
│ role        │       │ createdAt   │
│ createdAt   │       └─────────────┘
│ updatedAt   │
└─────────────┘

┌─────────────┐       ┌─────────────┐
│  Template   │       │   Payment   │
├─────────────┤       ├─────────────┤
│ id (PK)     │       │ id (PK)     │
│ name (UK)   │       │ userId      │
│ description │       │ amount      │
│ category    │       │ status      │
│ price       │       │ provider    │
│ thumbnail   │       │ providerTx  │
│ createdAt   │       │ createdAt   │
│ updatedAt   │       │ updatedAt   │
└─────────────┘       └─────────────┘
```

## 4. npm create mobilefirst 流程

```
npm create mobilefirst <project-name>
    │
    ▼
1. 克隆脚手架模板到 <project-name>
2. 替换占位符（项目名、包名等）
3. 执行 npm install
4. 创建 .env 文件（从 .env.example 复制）
5. 执行 npx prisma migrate dev（初始化数据库）
6. 输出成功信息 + 运行指引
    │
    ▼
✅ 项目就绪，可执行 npm start
```

## 5. Prisma 数据库迁移工具

| 命令 | 用途 |
|------|------|
| `npm run db:generate` | 生成 Prisma Client |
| `npm run db:migrate` | 运行数据库迁移（开发） |
| `npm run db:seed` | 填充种子数据 |
| `npm run db:studio` | 打开 Prisma Studio（可视化数据浏览） |

### 迁移工作流
```
修改 schema.prisma
    │
    ▼
npx prisma migrate dev --name <描述>
    │
    ▼
自动生成 migration SQL + 应用迁移
    │
    ▼
提交 migration 文件到版本控制
```

## 6. ICP 备案合规架构

后端 API 部署至中国大陆服务器前，必须完成 ICP 备案：

```
域名注册（阿里云/腾讯云）
    │
    ▼
购买大陆云服务器（同一服务商）
    │
    ▼
通过服务商备案系统提交 ICP 备案
    │
    ▼
工信部审核（通常 5-20 个工作日）
    │
    ▼
备案通过后：
  - 网站/App 底部展示备案号
  - API 域名绑定至备案服务器 IP
  - 可接入微信支付/支付宝等需备案的服务
```

详见 `docs/ICP_FILING_GUIDE.md`

## 7. 技术风险与对策

| 风险 | 影响 | 对策 |
|------|------|------|
| Expo 原生模块限制 | 部分原生 API 不可用 | 使用 Expo Config Plugins 扩展 |
| NativeWind 兼容性 | 某些 Tailwind 类在 RN 不支持 | 维护兼容类白名单 |
| SQLite→PostgreSQL 迁移 | 数据类型差异 | CI 中跑两套迁移验证 |
| ICP 备案周期 | 上线延迟 | 提前 1 个月启动备案流程 |
