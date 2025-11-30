# 项目结构说明

## 📁 目录结构详解

```
wuliaoguanli/
│
├── app/                          # Next.js App Router - 页面和路由
│   ├── materials/               # 物料管理页面
│   │   └── page.tsx            # 物料列表页
│   ├── layout.tsx              # 根布局（中文支持）
│   ├── page.tsx                # 首页（功能介绍）
│   ├── globals.css             # 全局样式
│   └── favicon.ico             # 网站图标
│
├── components/                   # 可复用组件库
│   ├── ui/                     # 基础 UI 组件（与业务无关）
│   │   ├── Button.tsx          # 按钮组件（多变体支持）
│   │   └── Card.tsx            # 卡片组件（Header/Body/Footer）
│   ├── layout/                 # 布局组件（导航、侧边栏等）
│   │   └── (待扩展)
│   └── features/               # 业务功能组件（按领域分组）
│       ├── materials/          # 物料相关组件
│       │   └── MaterialList.tsx # 物料列表组件
│       ├── warehouse/          # 仓库相关组件
│       ├── inventory/          # 库存相关组件
│       └── reports/            # 报表相关组件
│
├── hooks/                       # 自定义 React Hooks
│   ├── useDebounce.ts          # 防抖 Hook
│   └── useLocalStorage.ts      # 本地存储 Hook
│
├── lib/                         # 库文件和工具
│   ├── config/                 # 应用配置
│   │   └── index.ts            # 配置常量
│   ├── db/                     # 数据库相关（待扩展）
│   │   └── (数据库连接、ORM等)
│   ├── auth/                   # 认证相关（待扩展）
│   │   └── (NextAuth、用户认证等)
│   └── utils/                  # 工具函数
│       └── utils.ts            # 类名合并工具
│
├── services/                    # API 服务层
│   └── materialService.ts      # 物料 API 客户端
│                               # 统一管理 HTTP 请求
│
├── stores/                      # 状态管理（待扩展）
│   └── (Zustand/Redux 配置)
│
├── types/                       # TypeScript 类型定义
│   └── index.ts                # 全局类型（Material、Warehouse等）
│
├── utils/                       # 通用工具函数
│   └── index.ts                # 日期、货币、格式化等工具
│
├── constants/                   # 应用常量
│   └── index.ts                # 单位、分类、状态码等常量
│
├── styles/                      # 样式文件（待扩展）
│   └── (额外样式文件)
│
├── .env.example                 # 环境变量示例
├── .env.local                   # 本地环境变量（实际值）
├── .eslintrc.json               # ESLint 配置
├── .gitignore                   # Git 忽略文件
├── next.config.ts               # Next.js 配置
├── package-lock.json            # 依赖锁定文件
├── package.json                 # 项目依赖
├── postcss.config.mjs           # PostCSS 配置
├── tsconfig.json                # TypeScript 配置
└── README.md                    # 项目文档
```

## 🏗️ 架构设计原则

### 1. 关注点分离 (Separation of Concerns)
- **UI 组件**: `components/ui/` - 纯展示组件，无业务逻辑
- **业务组件**: `components/features/` - 特定领域的业务逻辑
- **工具函数**: `utils/` - 纯函数，无副作用
- **服务层**: `services/` - API 调用和数据获取
- **类型定义**: `types/` - 全局 TypeScript 类型

### 2. 解耦合 (Decoupling)
- 每个模块独立，不依赖其他模块的具体实现
- 通过接口和类型定义进行通信
- 组件通过 props 接收数据，不直接访问全局状态

### 3. 可复用性 (Reusability)
- UI 组件设计为通用组件，可在多个页面使用
- Hooks 封装通用逻辑（如防抖、本地存储）
- 工具函数可在多个地方调用

### 4. 可维护性 (Maintainability)
- 清晰的目录结构，易于导航
- 统一的命名规范
- 完整的 TypeScript 类型定义
- 详细的代码注释和文档

### 5. 可扩展性 (Scalability)
- 模块化设计，易于添加新功能
- 支持横向扩展（添加新模块）
- 支持纵向扩展（增加层级）

## 🔌 模块依赖关系

```
┌─────────────────┐
│   app/pages     │  页面层
└────────┬────────┘
         │
         ├─ 使用 components/features (业务组件)
         └─ 使用 services (API 调用)
                   │
                   └─ 调用 lib/utils (工具)
                           │
                           └─ 使用 types (类型)
```

依赖方向：
- 页面 → 组件 → 服务 → 工具 → 类型
- 箭头方向表示依赖方向

## 📋 开发规范

### 文件命名
- **组件**: PascalCase (Button.tsx, MaterialList.tsx)
- **工具函数**: camelCase (useDebounce.ts, formatDate.ts)
- **常量**: camelCase 或 UPPER_SNAKE_CASE
- **页面**: 小写 + 连字符 (materials/page.tsx → /materials)

### 组件结构
```typescript
'use client'; // 仅客户端组件需要

import React from 'react';
import { cn } from '@/lib/utils';

interface ComponentProps {
  // props 类型定义
}

export function Component({ prop1, prop2 }: ComponentProps) {
  return (
    // JSX
  );
}
```

### 工具函数结构
```typescript
// 纯函数，无副作用
export function helperFunction(param: Type): ReturnType {
  // 实现逻辑
  return result;
}
```

### API 服务结构
```typescript
export class ServiceName {
  static async methodName(params): Promise<ReturnType> {
    const response = await fetch('/api/endpoint');
    if (!response.ok) {
      throw new Error('Error message');
    }
    return response.json();
  }
}
```

## 🚀 下一步开发计划

### 短期目标
1. **数据库集成**
   - 配置 PostgreSQL
   - 设计数据模型
   - 实现数据库迁移

2. **认证系统**
   - 集成 NextAuth.js
   - 用户登录/注册
   - 权限控制

3. **API 开发**
   - 创建 API Routes
   - 实现 CRUD 操作
   - 数据验证

### 中期目标
1. **更多功能页面**
   - 物料创建/编辑表单
   - 库存管理页面
   - 报表生成

2. **状态管理**
   - 集成 Zustand 或 Redux Toolkit
   - 全局状态管理

3. **测试覆盖**
   - 单元测试 (Jest)
   - 集成测试 (React Testing Library)

### 长期目标
1. **性能优化**
   - 缓存策略
   - 图片优化
   - 代码分割

2. **部署**
   - Vercel 部署
   - Docker 容器化
   - CI/CD 流水线

3. **监控与分析**
   - 错误跟踪 (Sentry)
   - 分析 (Google Analytics)
   - 性能监控

## 💡 最佳实践提示

1. **保持组件小而专注**: 每个组件只做一件事
2. **使用 TypeScript**: 充分利用类型系统避免错误
3. **优先使用组合**: 通过组合而非继承扩展功能
4. **优化性能**: 使用 React.memo、useMemo 等优化渲染
5. **代码审查**: 提交前进行自检和同行评审
6. **文档更新**: 及时更新 README 和代码注释
7. **错误处理**: 优雅处理错误和边界情况
8. **无障碍性**: 考虑 ARIA 标签和键盘导航
