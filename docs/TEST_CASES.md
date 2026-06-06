# TEST_CASES.md — MobileFirst SaaS 测试案例

## 测试案例清单

### AC-1: React Native + Expo + TypeScript + NativeWind 脚手架

| Case-ID | 对应 AC | 测试描述 | 前置条件 | 预期结果 |
|---------|---------|---------|---------|---------|
| TC-001 | AC-1 | 验证项目可 `npm install` | Node.js 20+ | 依赖安装成功，无报错 |
| TC-002 | AC-1 | 验证 `npx expo start` 可启动 | 依赖已安装 | Expo DevTools 在浏览器打开，二维码可见 |
| TC-003 | AC-1 | 验证 TypeScript 类型检查 | 代码文件存在 | `npx tsc --noEmit` 无类型错误 |
| TC-004 | AC-1 | 验证 NativeWind 样式生效 | App.tsx 使用 className | 组件按 Tailwind 样式渲染 |

### AC-8: npm create mobilefirst 5 分钟获得完整项目

| Case-ID | 对应 AC | 测试描述 | 前置条件 | 预期结果 |
|---------|---------|---------|---------|---------|
| TC-008-01 | AC-8 | 验证 `npm create mobilefirst` 生成项目 | 网络可用 | 命令成功执行，生成目标目录 |
| TC-008-02 | AC-8 | 验证生成项目含必要文件 | 项目已生成 | 含 package.json, App.tsx, app.json, tsconfig.json |
| TC-008-03 | AC-8 | 验证生成项目可 `npm install` | 项目已生成 | 依赖安装成功 |
| TC-008-04 | AC-8 | 验证生成项目可 `npm start` | 依赖已安装 | Expo DevTools 启动成功 |

### AC-9: Prisma 数据库迁移工具

| Case-ID | 对应 AC | 测试描述 | 前置条件 | 预期结果 |
|---------|---------|---------|---------|---------|
| TC-009-01 | AC-9 | 验证 `npm run db:generate` | Prisma schema 存在 | Prisma Client 生成成功 |
| TC-009-02 | AC-9 | 验证 `npm run db:migrate` | .env 含 DATABASE_URL | 迁移成功执行，dev.db 创建 |
| TC-009-03 | AC-9 | 验证数据模型存在 | 迁移已完成 | User/Project/Template/Payment 表存在 |
| TC-009-04 | AC-9 | 验证 `npm run db:seed` | 数据库已迁移 | 种子数据插入成功 |

### AC-11: 后端 API Swagger 文档

| Case-ID | 对应 AC | 测试描述 | 前置条件 | 预期结果 |
|---------|---------|---------|---------|---------|
| TC-011-01 | AC-11 | 验证 `/api/docs` 可访问 | 后端服务启动 | Swagger UI 页面正常加载 |
| TC-011-02 | AC-11 | 验证 API 端点文档存在 | /api/docs 已加载 | 至少包含 Auth、Users、Health 端点 |
| TC-011-03 | AC-11 | 验证 `/health` 端点可调用 | 后端服务启动 | 返回 `{ status: "ok" }` |
| TC-011-04 | AC-11 | 验证 OpenAPI spec 合法 | swagger-jsdoc 配置 | spec 包含 openapi 3.0.0、info、paths |

### AC-ICP: ICP 备案指引文档

| Case-ID | 对应 AC | 测试描述 | 前置条件 | 预期结果 |
|---------|---------|---------|---------|---------|
| TC-ICP-01 | AC-ICP | 验证 ICP_FILING_GUIDE.md 存在 | 项目已生成 | 文件存在且非空 |
| TC-ICP-02 | AC-ICP | 验证文档含完整备案流程 | 文件存在 | 包含域名注册→备案→上线全流程 |
| TC-ICP-03 | AC-ICP | 验证文档含服务商指引 | 文件存在 | 提及阿里云/腾讯云等主流服务商 |
