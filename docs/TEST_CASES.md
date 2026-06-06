# MobileFirst — 测试案例

## AC-1: 项目骨架搭建
| Case-ID | 描述 | 验证方式 | 状态 |
|---------|------|----------|------|
| TC-001 | package.json 存在且包含 expo 依赖 | 文件存在 + 解析 JSON | ✅ |
| TC-002 | app.json 存在且配置正确 | 文件存在 + 解析 JSON | ✅ |
| TC-003 | tsconfig.json 存在且继承 expo/tsconfig.base | 文件存在 + 检查 extends | ✅ |
| TC-004 | app/_layout.tsx 存在 | 文件存在 | ✅ |
| TC-005 | app/index.tsx 存在 (入口页) | 文件存在 | ✅ |

## AC-8: NativeWind 配置
| Case-ID | 描述 | 验证方式 | 状态 |
|---------|------|----------|------|
| TC-008 | tailwind.config.js 存在且配置 nativewind/preset | 文件存在 + 检查内容 | ✅ |
| TC-009 | metro.config.js 存在且引入 nativewind/metro | 文件存在 + 检查内容 | ✅ |
| TC-010 | babel.config.js 存在且配置 nativewind/babel | 文件存在 + 检查内容 | ✅ |
| TC-011 | global.css 存在 (@tailwind 指令) | 文件存在 + 检查内容 | ✅ |

## AC-9: Prisma 数据库
| Case-ID | 描述 | 验证方式 | 状态 |
|---------|------|----------|------|
| TC-009A | server/db/schema.prisma 存在 | 文件存在 | ✅ |
| TC-009B | schema.prisma 定义 User 模型 | 文件内容包含 model User | ✅ |
| TC-009C | package.json 包含 prisma 依赖 | JSON 解析检查 | ✅ |

## AC-11: Swagger API 文档
| Case-ID | 描述 | 验证方式 | 状态 |
|---------|------|----------|------|
| TC-011A | server/config/swagger.ts 存在 | 文件存在 | ✅ |
| TC-011B | swagger-jsdoc 配置正确 (openapi 3.0.0) | 文件内容检查 | ✅ |
| TC-011C | server/routes/users.ts 含 Swagger JSDoc 注释 | 文件内容检查 | ✅ |

## ICP 备案指引
| Case-ID | 描述 | 验证方式 | 状态 |
|---------|------|----------|------|
| TC-ICP-01 | docs/ICP_FILING_GUIDE.md 存在 | 文件存在 | ✅ |
| TC-ICP-02 | 文档包含备案流程步骤 | 文件内容检查 | ✅ |
| TC-ICP-03 | 文档包含参考链接 | 文件内容检查 | ✅ |
