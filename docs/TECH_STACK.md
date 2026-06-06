# TECH_STACK.md — MobileFirst SaaS

## 技术栈总览

| 层级 | 技术 | 版本 | 用途 |
|------|------|------|------|
| 前端框架 | React Native | 0.76.x | 跨平台移动 UI 渲染 |
| 开发工具 | Expo SDK | 52.x | 构建、预览、OTA 更新 |
| 语言 | TypeScript | 5.6.x | 类型安全开发 |
| 样式方案 | NativeWind (Tailwind CSS) | 4.1.x | 实用优先 CSS-in-JS |
| 状态管理 | React Context + useState | - | 轻量状态管理 |
| 导航 | React Navigation | 7.x | 页面路由管理 |
| 动画 | React Native Reanimated | 3.16.x | 高性能动画 |

| 后端框架 | Express.js | 4.21.x | REST API 服务 |
| 后端语言 | TypeScript | 5.6.x | 服务层类型安全 |
| API 文档 | Swagger/OpenAPI (swagger-jsdoc) | 6.2.x / 5.0.x | 自动生成 REST API 文档 |

| ORM | Prisma | 5.22.x | 数据库 ORM + 迁移工具 |
| 数据库 (开发) | SQLite | 3.x | 本地开发数据库 |
| 数据库 (生产) | PostgreSQL | 15+ | 生产环境关系数据库 |

| 验证 | Zod | 3.23.x | 运行时类型校验 |
| 工具 | tsx | 4.19.x | TypeScript 执行器（后端热重载） |
| 测试 | Jest | 29.7.x | 单元测试框架 |

## 依赖清单

### 核心依赖
```json
{
  "react-native": "0.76.6",
  "expo": "~52.0.0",
  "nativewind": "^4.1.23",
  "tailwindcss": "^3.4.17",
  "express": "^4.21.0",
  "@prisma/client": "^5.22.0",
  "zod": "^3.23.0",
  "swagger-ui-express": "^5.0.0"
}
```

### 开发依赖
```json
{
  "typescript": "~5.6.0",
  "prisma": "^5.22.0",
  "jest": "^29.7.0",
  "tsx": "^4.19.0",
  "@types/express": "^5.0.0",
  "@types/jest": "^29.5.0"
}
```

## 兼容性矩阵

| 平台 | 最低版本 | 备注 |
|------|---------|------|
| iOS | 14.0+ | 支持 iPhone/iPad |
| Android | API 23+ (6.0) | 覆盖 98% 中国用户 |
| Web | Chrome 90+ / Safari 14+ | Expo Web 支持 |
| Node.js | 20 LTS+ | 后端服务运行环境 |
| npm | 10+ | 包管理器 |

## 设计决策记录

### ADR-001: 为什么选择 Expo 而非 React Native CLI
- **决策**: 使用 Expo SDK 52
- **理由**: 开箱即用（导航、推送、OTA），5 分钟项目启动，对中国开发者友好（无需 Xcode 即可开发 Android）
- **取舍**: 放弃原生模块的直接控制（可通过 Expo Config Plugins 扩展）

### ADR-002: 为什么选择 NativeWind 而非 StyleSheet
- **决策**: NativeWind 4.x (Tailwind CSS 3.x)
- **理由**: 统一的 Web/移动端样式语言，降低学习成本，热重载友好
- **取舍**: 少量运行时开销（可接受）

### ADR-003: 为什么开发阶段用 SQLite
- **决策**: 开发用 SQLite，生产用 PostgreSQL
- **理由**: 零配置本地数据库，降低入门门槛；Prisma 支持无缝切换数据源
- **取舍**: 开发/生产数据库差异需在 CI 中验证迁移兼容性

### ADR-004: 为什么用 Express 而非 Fastify/NestJS
- **决策**: Express.js 4.x
- **理由**: 轻量、生态成熟、Swagger 集成简单，适合 MVP
- **取舍**: 放弃 Fastify 的性能优势和 NestJS 的企业级特性
