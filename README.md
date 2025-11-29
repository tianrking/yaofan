# YAOFAN 要飯 - 世界自由要飯平台

一個基於 Next.js 和 React 的現代化要飯平台，支持用戶註冊、要飯內容發佈、個人資料管理等功能。

## ✨ 功能特色

- 🔐 用戶註冊與登入（密碼保護）
- 🏠 要飯廣場 - 瀏覽所有要飯內容
- ➕ 發佈要飯 - 創建一次性或訂閱式要飯
- 👤 個人資料管理
- 📋 我的要飯列表管理（上架/下架/刪除）
- 📄 要飯詳細頁面
- 💾 本地存儲 - 無需數據庫

## 技術棧

- **前端框架**: Next.js 16 (App Router)
- **UI 框架**: React 19
- **樣式**: Tailwind CSS 4
- **語言**: TypeScript
- **存儲**: 瀏覽器 localStorage

## 本地開發

首先，安裝依賴：

```bash
npm install
```

啟動開發服務器：

```bash
npm run dev
```

在瀏覽器中打開 [http://localhost:3000](http://localhost:3000)

## 項目結構

```
yaofan_v2/
├── app/                    # Next.js App Router 頁面
│   ├── page.tsx           # 主頁（要飯廣場）
│   ├── login/             # 登入/註冊頁面
│   ├── create/            # 發佈要飯頁面
│   ├── profile/           # 個人資料頁面
│   ├── my-posts/          # 我的要飯頁面
│   └── post/[id]/         # 要飯詳細頁面
├── components/            # React 組件
│   ├── Header.tsx         # 導航欄
│   └── ProductCard.tsx    # 產品卡片
├── hooks/                 # 自定義 Hooks
│   ├── useAuth.ts         # 認證邏輯
│   ├── useProducts.ts     # 產品管理
│   └── useUsers.ts        # 用戶管理
├── lib/                   # 工具函數
│   └── useLocalStorage.ts # 本地存儲 Hook
├── types.ts               # TypeScript 類型定義
└── vercel.json            # Vercel 部署配置
```

## 部署到 Vercel

### 方法一：Vercel CLI（推薦）

1. 安裝 Vercel CLI：

```bash
npm i -g vercel
```

2. 在項目根目錄運行：

```bash
vercel
```

3. 跟隨提示完成部署

### 方法二：GitHub + Vercel

1. 將代碼推送到 GitHub
2. 訪問 [Vercel](https://vercel.com/new)
3. 導入你的 GitHub 倉庫
4. 點擊 "Deploy"

### 部署注意事項

- ✅ 所有頁面均為客戶端渲染，已處理 localStorage SSR 問題
- ✅ 無需環境變量配置
- ✅ 無需數據庫配置
- ✅ vercel.json 已配置，提供最佳部署體驗

## 使用說明

1. **註冊帳戶**: 在登入頁面切換到註冊模式，填寫用戶名、密碼、姓名
2. **登入系統**: 使用用戶名和密碼登入
3. **發佈要飯**: 登入後點擊 "發佈要飯" 按鈕
4. **管理內容**: 在 "我的要飯" 中查看和管理您的要飯
5. **編輯資料**: 在 "個人資料" 中更新您的信息

## 瀏覽器兼容性

- Chrome/Edge 88+
- Firefox 85+
- Safari 14+
- 移動端瀏覽器（iOS Safari 14+, Android Chrome 88+）

## 注意事項

⚠️ **數據存儲**: 當前版本使用瀏覽器 localStorage 存儲數據，清除瀏覽器數據會丟失所有信息。正式版本建議集成 Supabase 或其他數據庫。

⚠️ **密碼安全**: 密碼以明文形式存儲在 localStorage，僅供演示使用。正式環境應使用 proper 密碼哈希和後端認證。

## 貢獻

歡迎提交 Issue 和 Pull Request！

## 授權

MIT License
