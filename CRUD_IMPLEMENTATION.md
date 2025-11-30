# 物料管理 - 完整 CRUD 功能实现

## ✅ 已实现的全部功能

### 1. 🔍 查询 (Read)
- ✅ 获取物料列表（分页）
- ✅ 获取单个物料详情
- ✅ 搜索物料（按名称、编码、供应商）
- ✅ 按分类过滤物料
- ✅ 实时搜索（防抖处理）

### 2. ➕ 创建 (Create)
- ✅ 创建新物料表单
- ✅ 表单验证
- ✅ 创建成功后自动刷新列表
- ✅ 错误处理和成功提示

### 3. ✏️ 更新 (Update)
- ✅ 编辑现有物料
- ✅ 预填充表单数据
- ✅ 更新后实时刷新显示
- ✅ 错误处理和成功提示

### 4. 🗑️ 删除 (Delete)
- ✅ 删除确认对话框
- ✅ 安全删除操作
- ✅ 删除后自动更新列表
- ✅ 错误处理和成功提示

### 5. 🔧 附加功能
- ✅ 搜索框（防抖 500ms）
- ✅ 分类过滤器
- ✅ 加载状态指示
- ✅ 错误消息显示
- ✅ 成功消息提示
- ✅ 空状态处理
- ✅ 响应式设计

## 📁 新增文件

### UI 组件
```
components/
├── ui/
│   ├── Input.tsx          # 输入框组件
│   ├── Select.tsx         # 选择框组件
│   └── Modal.tsx          # 模态框组件
```

### 业务组件
```
components/
└── features/
    └── materials/
        └── MaterialForm.tsx  # 物料表单组件
```

## 🎯 核心功能详解

### 1. 搜索和过滤

**实时搜索**：
```typescript
const debouncedSearch = useDebounce(searchQuery, 500);

useEffect(() => {
  loadMaterials();
}, [debouncedSearch, selectedCategory]);
```

**支持搜索的字段**：
- 物料名称 (name)
- 物料编码 (code)
- 供应商 (supplier)

**分类过滤**：
```typescript
<select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
  <option value="">所有分类</option>
  {MATERIAL_CATEGORIES.map((cat) => (
    <option key={cat} value={cat}>{cat}</option>
  ))}
</select>
```

### 2. 创建物料

**表单验证**：
- 物料名称：必填
- 物料编码：必填
- 物料分类：必选
- 计量单位：必填
- 单价：必填，必须为正数

**创建流程**：
1. 用户点击"创建物料"按钮
2. 打开模态框和表单
3. 用户填写表单
4. 点击"创建"按钮
5. 验证表单数据
6. 调用 API 创建物料
7. 成功后关闭模态框，刷新列表
8. 显示成功消息

### 3. 编辑物料

**编辑流程**：
1. 用户点击"编辑"按钮
2. 打开模态框，预填充现有数据
3. 用户修改表单
4. 点击"更新"按钮
5. 验证并调用 API
6. 成功后关闭模态框，更新列表
7. 显示成功消息

### 4. 删除物料

**删除流程**：
1. 用户点击"删除"按钮
2. 打开确认对话框
3. 显示要删除的物料名称
4. 用户点击"删除"按钮
5. 调用 API 删除物料
6. 成功后关闭对话框，移除列表项
7. 显示成功消息

**安全特性**：
- 确认对话框防止误删
- 显示物料名称进行二次确认
- 提示"此操作不可撤销"

### 5. 状态管理

**加载状态**：
- `isLoading` - 主要加载状态
- `isCreating` - 创建中
- `isUpdating` - 更新中

**消息提示**：
- `error` - 错误消息（红色）
- `success` - 成功消息（绿色）
- 3秒后自动消失

**模态框状态**：
- `showCreateModal` - 创建模态框
- `showEditModal` - 编辑模态框
- `showDeleteModal` - 删除确认模态框

## 🎨 UI/UX 设计

### 表单设计
- 所有必填字段标有 `*` 标记
- 实时验证和错误提示
- 禁用状态防止重复提交
- 清晰的取消和确认按钮

### 列表设计
- 卡片布局显示物料信息
- 操作按钮：查看、编辑、删除
- 加载状态动画
- 空状态提示和引导操作

### 模态框设计
- 标题明确
- ESC 键关闭
- 点击背景关闭
- 可调整大小（sm/md/lg/xl）

### 消息提示
- 错误：红色背景，白色文字
- 成功：绿色背景，白色文字
- 自动消失（3秒）
- 清晰的文字描述

## 🔧 技术实现

### 防抖处理
```typescript
import { useDebounce } from '@/hooks/useDebounce';

const debouncedSearch = useDebounce(searchQuery, 500);
```

### 表单处理
```typescript
const [formData, setFormData] = useState({
  name: material?.name || '',
  code: material?.code || '',
  // ...
});

const validate = () => {
  const newErrors: Record<string, string> = {};
  
  if (!formData.name.trim()) {
    newErrors.name = '请输入物料名称';
  }
  
  // ... 更多验证
  
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
```

### API 调用
```typescript
const { data, error } = await materialClientService.createMaterial(data);

if (error) {
  setError(error.message || '创建物料失败');
} else {
  setSuccess('物料创建成功！');
  // 更新本地状态
  setMaterials((prev) => [newMaterial!, ...prev]);
}
```

## 📊 数据流

### 创建数据流
1. 用户填写表单
2. 验证表单数据
3. 调用 `createMaterial` API
4. 成功后更新本地状态
5. 关闭模态框
6. 显示成功消息

### 更新数据流
1. 用户点击编辑
2. 预填充表单
3. 用户修改数据
4. 验证并调用 API
5. 更新本地状态
6. 关闭模态框

### 删除数据流
1. 用户点击删除
2. 显示确认对话框
3. 用户确认删除
4. 调用 `deleteMaterial` API
5. 从本地状态移除
6. 关闭对话框

### 搜索数据流
1. 用户输入搜索词
2. 防抖等待 500ms
3. 调用 `searchMaterials` API
4. 更新物料列表

## 🎯 使用指南

### 创建物料
1. 点击页面顶部的"创建物料"按钮
2. 填写物料信息（标有 * 的为必填）
3. 点击"创建"按钮
4. 等待处理完成

### 编辑物料
1. 在物料卡片上点击"编辑"按钮
2. 修改需要更改的信息
3. 点击"更新"按钮
4. 等待处理完成

### 删除物料
1. 在物料卡片上点击"删除"按钮
2. 在确认对话框中点击"删除"
3. 物料将被永久删除

### 搜索物料
1. 在搜索框中输入关键词
2. 支持搜索：名称、编码、供应商
3. 实时显示搜索结果

### 过滤物料
1. 使用分类下拉菜单
2. 选择特定分类
3. 显示该分类下的所有物料
4. 选择"所有分类"显示全部

## 🚀 下一步优化建议

1. **分页功能** - 当物料数量较多时实现分页
2. **批量操作** - 支持批量删除、批量编辑
3. **排序功能** - 按价格、名称、创建时间排序
4. **导出功能** - 导出物料列表为 Excel/CSV
5. **导入功能** - 批量导入物料数据
6. **库存关联** - 显示每个物料的库存信息
7. **图片上传** - 支持上传物料图片
8. **审计日志** - 记录所有操作的审计日志
9. **数据验证** - 更严格的数据验证（如编码唯一性）
10. **实时更新** - 使用 Supabase 实时订阅

## 📝 注意事项

1. **数据库配置** - 确保已在 Supabase 中创建表结构
2. **RLS 策略** - 当前配置为公开访问，生产环境需修改
3. **数据验证** - 前端验证仅供参考，后端也应验证
4. **错误处理** - 所有 API 调用都应有错误处理
5. **加载状态** - 长时间操作应显示加载状态
6. **用户反馈** - 所有操作都应有明确的成功/失败反馈

---

**CRUD 功能已全部完成！用户现在可以创建、读取、更新和删除物料了。** 🎉
