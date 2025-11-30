# 物料管理系统 (Wuliaoguanli)

现代化的物料库存管理解决方案，使用 Next.js 14 和 TypeScript 构建。

## 📋 目录结构

```
wuliaoguanli/
├── app/                      # Next.js App Router 页面
│   ├── materials/           # 物料管理页面
│   ├── inventory/           # 库存管理页面
│   ├── reports/             # 报表页面
│   ├── layout.tsx           # 根布局
│   ├── page.tsx             # 首页
│   └── globals.css          # 全局样式
├── components/              # 可复用组件
│   ├── ui/                  # 基础 UI 组件
│   ├── layout/              # 布局组件
│   └── features/            # 业务功能组件
│       ├── materials/       # 物料相关
│       ├── warehouse/       # 仓库相关
│       ├── inventory/       # 库存相关
│       └── reports/         # 报表相关
├── hooks/                   # 自定义 React Hooks
├── lib/                     # 库和工具
│   ├── config/              # 配置
│   ├── db/                  # 数据库相关
│   ├── auth/                # 认证
│   └── utils/               # 工具函数
├── services/                # API 服务
├── stores/                  # 状态管理
├── types/                   # TypeScript 类型定义
├── utils/                   # 通用工具函数
├── constants/               # 常量定义
└── styles/                  # 样式文件
```

## 🚀 核心特性

### 1. 模块化架构
- **解耦合设计**：每个功能模块独立，便于维护和扩展
- **组件复用**：通用 UI 组件可在多个页面使用
- **类型安全**：完整的 TypeScript 类型定义

### 2. 功能模块

#### 物料管理 (Materials)
- 物料信息管理（名称、编码、分类、单位、单价等）
- 物料分类管理
- 供应商管理
- 物料搜索和筛选

#### 库存管理 (Inventory)
- 实时库存监控
- 入库/出库记录
- 库存预警（低库存、缺货提醒）
- 库存盘点

#### 仓库管理 (Warehouse)
- 仓库信息管理
- 库位管理
- 仓库容量监控

#### 报表分析 (Reports)
- 库存报表
- 入出库统计
- 成本分析
- 数据导出

### 3. 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **状态管理**: 待定 (Zustand/Redux Toolkit)
- **数据库**: PostgreSQL (可扩展)
- **API**: Next.js API Routes / REST
- **认证**: NextAuth.js (可选)

## 🛠️ 开发指南

### 环境要求
- Node.js >= 18.0.0
- npm >= 9.0.0

### 安装依赖
```bash
npm install
```

### 开发环境运行
```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

### 构建生产版本
```bash
npm run build
npm start
```

### 代码检查
```bash
npm run lint
```

## 📦 依赖说明

### 核心依赖
- `next`: Next.js 框架
- `react`: React 库
- `react-dom`: React DOM 渲染

### 开发依赖
- `typescript`: TypeScript 支持
- `@types/react`: React 类型定义
- `@types/node`: Node.js 类型定义
- `tailwindcss`: CSS 框架
- `eslint`: 代码检查

### 工具库
- `clsx`: 条件类名合并
- `tailwind-merge`: Tailwind CSS 类名优化

## 🔧 配置说明

### 环境变量
复制 `.env.example` 为 `.env.local` 并配置：

```env
# 数据库配置
DATABASE_URL="postgresql://user:password@localhost:5432/wuliaoguanli"

# API 配置
NEXT_PUBLIC_API_URL="http://localhost:3000/api"
API_VERSION="v1"

# 认证配置
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
```

### TypeScript 配置
项目使用严格的 TypeScript 配置，确保类型安全。

### Tailwind CSS
项目已配置 Tailwind CSS，支持：
- 自动类名合并
- 响应式设计
- 深色模式（可扩展）

## 📚 使用指南

### 创建新组件
1. 在 `components/ui/` 或 `components/features/` 下创建组件
2. 使用 TypeScript 定义 props 类型
3. 使用 Tailwind CSS 进行样式设计

### 添加新页面
1. 在 `app/` 下创建文件夹和 `page.tsx` 文件
2. 使用 App Router 的文件路由系统
3. 添加对应的类型定义

### API 服务
1. 在 `services/` 下创建服务类
2. 统一管理 API 端点和请求逻辑
3. 处理错误和响应

### 自定义 Hook
1. 在 `hooks/` 下创建 Hook
2. 封装通用逻辑
3. 支持状态管理和副作用

## 🧪 测试

项目支持单元测试和集成测试：
- 测试框架: Jest + React Testing Library
- E2E 测试: Playwright (可选)

```bash
# 运行测试
npm test

# 运行测试并生成覆盖率报告
npm run test:coverage
```

## 📈 性能优化

- 使用 Next.js App Router 实现优化加载
- 图像优化（next/image）
- 代码分割和懒加载
- 缓存策略（React Cache）

## 🔒 安全

- 环境变量管理
- 输入验证和清理
- CSRF 保护
- 安全头设置

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

MIT License - 详情见 [LICENSE](LICENSE) 文件

## 👥 团队

- 开发者 - [Your Name]

## 📞 联系我们

如有问题或建议，请提交 Issue 或 Pull Request。

---

**注意**: 这是一个现代化的 Next.js 项目结构，基于最佳实践和行业标准设计。
