const fs = require('fs')
const path = require('path')

describe('MobileFirst Project Structure', () => {
  const root = path.resolve(__dirname, '..')

  describe('AC-1: 项目骨架搭建', () => {
    test('TC-001: package.json 存在且包含 expo 依赖', () => {
      const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf-8'))
      expect(pkg.dependencies).toHaveProperty('expo')
      expect(pkg.dependencies).toHaveProperty('react-native')
      expect(pkg.dependencies).toHaveProperty('nativewind')
    })

    test('TC-002: app.json 存在且配置正确', () => {
      const appJson = JSON.parse(fs.readFileSync(path.join(root, 'app.json'), 'utf-8'))
      expect(appJson.expo.name).toBe('mobilefirst')
      expect(appJson.expo.plugins).toContain('expo-router')
    })

    test('TC-003: tsconfig.json 继承 expo/tsconfig.base', () => {
      const tsConfig = JSON.parse(fs.readFileSync(path.join(root, 'tsconfig.json'), 'utf-8'))
      expect(tsConfig.extends).toBe('expo/tsconfig.base')
    })

    test('TC-004: app/_layout.tsx 存在', () => {
      expect(fs.existsSync(path.join(root, 'app', '_layout.tsx'))).toBe(true)
    })

    test('TC-005: app/index.tsx 存在', () => {
      expect(fs.existsSync(path.join(root, 'app', 'index.tsx'))).toBe(true)
    })
  })

  describe('AC-8: NativeWind 配置', () => {
    test('TC-008: tailwind.config.js 包含 nativewind/preset', () => {
      const content = fs.readFileSync(path.join(root, 'tailwind.config.js'), 'utf-8')
      expect(content).toContain('nativewind/preset')
    })

    test('TC-009: metro.config.js 引入 nativewind/metro', () => {
      const content = fs.readFileSync(path.join(root, 'metro.config.js'), 'utf-8')
      expect(content).toContain('nativewind/metro')
    })

    test('TC-010: babel.config.js 配置 nativewind/babel', () => {
      const content = fs.readFileSync(path.join(root, 'babel.config.js'), 'utf-8')
      expect(content).toContain('nativewind/babel')
    })

    test('TC-011: global.css 包含 @tailwind 指令', () => {
      const content = fs.readFileSync(path.join(root, 'global.css'), 'utf-8')
      expect(content).toContain('@tailwind')
    })
  })

  describe('AC-9: Prisma 数据库', () => {
    test('TC-009A: server/db/schema.prisma 存在', () => {
      expect(fs.existsSync(path.join(root, 'server', 'db', 'schema.prisma'))).toBe(true)
    })

    test('TC-009B: schema.prisma 定义 User 模型', () => {
      const content = fs.readFileSync(path.join(root, 'server', 'db', 'schema.prisma'), 'utf-8')
      expect(content).toContain('model User')
    })

    test('TC-009C: package.json 包含 prisma 依赖', () => {
      const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf-8'))
      expect(pkg.devDependencies).toHaveProperty('prisma')
    })
  })

  describe('AC-11: Swagger API 文档', () => {
    test('TC-011A: server/config/swagger.ts 存在', () => {
      expect(fs.existsSync(path.join(root, 'server', 'config', 'swagger.ts'))).toBe(true)
    })

    test('TC-011B: swagger-jsdoc 配置 openapi 3.0.0', () => {
      const content = fs.readFileSync(path.join(root, 'server', 'config', 'swagger.ts'), 'utf-8')
      expect(content).toContain('openapi')
      expect(content).toContain('3.0.0')
    })

    test('TC-011C: server/routes/users.ts 含 Swagger JSDoc 注释', () => {
      const content = fs.readFileSync(path.join(root, 'server', 'routes', 'users.ts'), 'utf-8')
      expect(content).toContain('@swagger')
    })
  })

  describe('ICP 备案指引', () => {
    test('TC-ICP-01: docs/ICP_FILING_GUIDE.md 存在', () => {
      expect(fs.existsSync(path.join(root, 'docs', 'ICP_FILING_GUIDE.md'))).toBe(true)
    })

    test('TC-ICP-02: 文档包含备案流程步骤', () => {
      const content = fs.readFileSync(path.join(root, 'docs', 'ICP_FILING_GUIDE.md'), 'utf-8')
      expect(content).toContain('第一步')
      expect(content).toContain('第二步')
    })

    test('TC-ICP-03: 文档包含参考链接', () => {
      const content = fs.readFileSync(path.join(root, 'docs', 'ICP_FILING_GUIDE.md'), 'utf-8')
      expect(content).toContain('beian.miit.gov.cn')
    })
  })

  describe('脚手架脚本', () => {
    test('TC-SCRIPT-01: scripts/create-mobilefirst.sh 存在且可执行', () => {
      const scriptPath = path.join(root, 'scripts', 'create-mobilefirst.sh')
      expect(fs.existsSync(scriptPath)).toBe(true)
      const stats = fs.statSync(scriptPath)
      expect(stats.mode & 0o111).toBeTruthy()
    })
  })
})
