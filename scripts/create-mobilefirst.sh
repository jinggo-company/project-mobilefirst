#!/bin/bash
set -e

echo "============================================"
echo "  MobileFirst — 5 分钟项目初始化"
echo "============================================"
echo ""

PROJECT_NAME="${1:-my-mobile-app}"

echo "📦 创建项目: $PROJECT_NAME"
cp -r "$(dirname "$0")/.." "../$PROJECT_NAME"
cd "../$PROJECT_NAME"

echo "📥 安装依赖 (使用国内镜像)..."
npm install --registry=https://registry.npmmirror.com

echo "🗄️  初始化数据库..."
echo 'DATABASE_URL="file:./dev.db"' > .env
npx prisma generate
npx prisma migrate dev --name init

echo ""
echo "✅ 项目创建完成！"
echo ""
echo "运行命令："
echo "  cd $PROJECT_NAME"
echo "  npm start          # 启动 Expo 开发服务器"
echo "  npm run server:dev # 启动后端 API + Swagger 文档"
echo "  npm run db:studio  # 打开 Prisma Studio"
echo ""
echo "访问: http://localhost:3001/api-docs (Swagger API 文档)"
