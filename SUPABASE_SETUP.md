# Supabase 配置指南

## 🚀 Supabase 已集成到项目中

本项目已成功集成 Supabase 作为数据库和认证服务。

### 📦 已安装的依赖

```json
{
  "@supabase/supabase-js": "^2.x",
  "@supabase/ssr": "^0.x"
}
```

### 🔐 环境变量

已在 `.env.local` 中配置：

```env
NEXT_PUBLIC_SUPABASE_URL="https://orikcpppemkpgfdkhtlr.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

### 📊 数据库表结构

已在 `supabase-schema.sql` 中定义以下表：

1. **materials** - 物料表
2. **warehouses** - 仓库表
3. **inventory** - 库存表
4. **inbound_records** - 入库记录表
5. **outbound_records** - 出库记录表

### 🗄️ 设置数据库

#### 方法一：在 Supabase Dashboard 执行

1. 登录 [Supabase Dashboard](https://supabase.com/dashboard)
2. 进入您的项目
3. 点击左侧 "SQL Editor"
4. 复制 `supabase-schema.sql` 的内容并粘贴
5. 点击 "Run" 执行

#### 方法二：使用 Supabase CLI

```bash
# 安装 Supabase CLI
npm install -g supabase

# 登录
supabase login

# 关联项目
supabase link --project-ref orikcpppemkpgfdkhtlr

# 执行 SQL
supabase db reset
# 或
supabase db push
```

### 🛠️ 客户端使用示例

#### 在服务器组件中 (App Router)

```typescript
import { MaterialService } from '@/services/materialService';

export default async function MaterialsPage() {
  const { data: materials, error, count } = await MaterialService.getMaterials({
    page: 1,
    limit: 10,
  });

  if (error) {
    return <div>错误: {error.message}</div>;
  }

  return <div>共 {count} 个物料</div>;
}
```

#### 在客户端组件中

```typescript
'use client';

import { materialClientService } from '@/services/materialService';
import { useState, useEffect } from 'react';

export function MaterialList() {
  const [materials, setMaterials] = useState<Material[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMaterials();
  }, []);

  async function loadMaterials() {
    const { data, error } = await materialClientService.getMaterials();
    if (error) {
      console.error('获取物料失败:', error);
    } else {
      setMaterials(data || []);
    }
    setLoading(false);
  }

  if (loading) return <div>加载中...</div>;

  return (
    <div>
      {materials.map((material) => (
        <div key={material.id}>{material.name}</div>
      ))}
    </div>
  );
}
```

### 🔒 行级安全策略 (RLS)

已为所有表启用 RLS，并配置了公开读取策略。在生产环境中，建议修改策略为仅认证用户可访问：

```sql
-- 删除公开写入策略
drop policy "Public can insert materials" on public.materials;
drop policy "Public can update materials" on public.materials;
drop policy "Public can delete materials" on public.materials;

-- 创建认证用户写入策略
create policy "Authenticated users can insert materials" on public.materials
  for insert to authenticated
  with check (true);

create policy "Authenticated users can update materials" on public.materials
  for update to authenticated
  using (true);

create policy "Authenticated users can delete materials" on public.materials
  for delete to authenticated
  using (true);
```

### 🎯 API 路由

已创建以下 API 端点：

- `GET /api/materials` - 获取物料列表
- `POST /api/materials` - 创建物料
- `GET /api/materials/[id]` - 获取物料详情
- `PUT /api/materials/[id]` - 更新物料
- `DELETE /api/materials/[id]` - 删除物料

使用示例：

```typescript
// 获取物料列表
const response = await fetch('/api/materials?page=1&limit=10');
const data = await response.json();

// 创建物料
const response = await fetch('/api/materials', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: '新产品',
    code: 'NEW-001',
    category: '原材料',
    unit: '个',
    price: 100,
  }),
});
```

### 🧪 测试数据

执行 SQL 脚本后会自动插入示例数据：

- 5 个物料样品
- 3 个仓库
- 库存记录

### 📚 更多资源

- [Supabase 官方文档](https://supabase.com/docs)
- [Supabase JavaScript 客户端](https://supabase.com/docs/reference/javascript)
- [Next.js 集成指南](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)

### ⚠️ 注意事项

1. **生产环境配置**：
   - 更新 RLS 策略，限制为认证用户
   - 设置 `SUPABASE_SERVICE_ROLE_KEY`
   - 配置正确的 `NEXT_PUBLIC_SUPABASE_URL`

2. **数据备份**：
   - 定期备份数据库
   - 可在 Dashboard 中手动备份或设置自动备份

3. **性能优化**：
   - 使用索引优化查询性能
   - 合理使用分页
   - 避免 N+1 查询问题

4. **安全**：
   - 不要在前端暴露 `SUPABASE_SERVICE_ROLE_KEY`
   - 使用 RLS 保护数据
   - 验证用户权限

---

**完成设置后，您就可以开始使用 Supabase 了！** 🎉
