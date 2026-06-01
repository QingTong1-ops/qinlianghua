# 第四次作业 —— React 商城系统

## 作业要求

使用 React 制作一套**商城系统**，系统分为两端：

| 端 | 说明 |
|------|------|
| **前台产品端** | 面向用户 —— 浏览商品、加入购物车、下单、支付、查看订单 |
| **后台管理端** | 面向管理员 —— 登录、权限管理、商品/分类/订单管理 |

### 前台功能

| 功能 | 路由 | 说明 |
|------|------|------|
| 商品列表 | `/` | 展示商品，支持分类筛选和搜索 |
| 商品详情 | `/product/:id` | 商品大图、价格、描述，加入购物车 / 立即购买 |
| 购物车 | `/cart` | 购物车商品管理，去结算 |
| 创建订单 | `/checkout` | 确认商品、填写地址、提交订单 |
| 支付 | `/payment/:orderId` | 模拟支付 |
| 订单详情 | `/order/:orderId` | 查看订单状态和信息 |

### 后台功能

| 功能 | 路由 | 说明 |
|------|------|------|
| 登录 | `/admin/login` | 管理员登录 |
| 仪表盘 | `/admin` | 数据概览 |
| 商品管理 | `/admin/products` | **核心模块（三选一）**，完整 CRUD |
| 分类管理 | `/admin/categories` | **核心模块（三选一）**，完整 CRUD |
| 订单管理 | `/admin/orders` | **核心模块（三选一）**，CRUD + 发货 |
| 用户管理 | `/admin/users` | 管理员账号管理 |
| 角色管理 | `/admin/roles` | 角色及权限配置 |

> **注：** 商品/分类/订单 三选一完成核心模块即可。

---

## 目录结构

```
homework4/
├── metadata.json              ← 【必填】填写姓名、学号
├── package.json               ← 依赖配置
├── README.md                  ← 本文件
├── Report.md                  ← 作业报告（需填写）
├── index.html                 ← 入口 HTML
├── vite.config.js             ← Vite 配置
├── eslint.config.js           ← ESLint 配置
├── .gitignore
├── public/
│   └── favicon.svg
├── tool/
│   ├── check.cjs              ← 自检脚本
│   └── pack.cjs               ← 打包脚本
└── src/
    ├── main.jsx               ← 应用入口
    ├── index.css              ← 全局样式
    ├── App.jsx                ← 根组件 + 路由配置
    ├── App.css
    ├── layouts/               ← 布局组件
    │   ├── FrontLayout.jsx    ← 前台布局（顶栏 + 内容 + 页脚）
    │   ├── FrontLayout.css
    │   ├── AdminLayout.jsx    ← 后台布局（侧边栏 + 内容）
    │   └── AdminLayout.css
    ├── pages/
    │   ├── front/             ← 前台页面
    │   │   ├── Home.jsx           ← 首页 / 商品列表
    │   │   ├── ProductDetail.jsx  ← 商品详情
    │   │   ├── Cart.jsx           ← 购物车
    │   │   ├── Checkout.jsx       ← 结算 / 创建订单
    │   │   ├── Payment.jsx        ← 支付页
    │   │   └── OrderDetail.jsx    ← 订单详情
    │   └── admin/             ← 后台页面
    │       ├── Login.jsx          ← 登录页
    │       ├── Dashboard.jsx      ← 仪表盘
    │       ├── Products.jsx       ← 商品管理 ★
    │       ├── Categories.jsx     ← 分类管理 ★
    │       ├── Orders.jsx         ← 订单管理 ★
    │       ├── Users.jsx          ← 用户管理
    │       └── Roles.jsx          ← 角色管理
    ├── components/            ← 可复用组件
    │   ├── front/
    │   │   ├── ProductCard.jsx    ← 商品卡片
    │   │   ├── CartItem.jsx       ← 购物车项
    │   │   └── OrderItem.jsx      ← 订单项
    │   └── admin/
    │       ├── Sidebar.jsx        ← 侧边栏导航
    │       ├── DataTable.jsx      ← 通用数据表格
    │       └── FormDialog.jsx     ← 通用表单弹窗
    ├── hooks/                 ← 自定义 Hooks
    │   ├── useAuth.js             ← 认证 Hook
    │   ├── useCart.js             ← 购物车 Hook
    │   └── useProducts.js         ← 商品数据 Hook
    ├── store/                 ← 全局状态（Context）
    │   ├── AuthContext.jsx        ← 认证状态
    │   └── CartContext.jsx        ← 购物车状态
    ├── utils/                 ← 工具函数
    │   ├── mockData.js            ← Mock 数据
    │   ├── api.js                 ← API 封装
    │   └── helpers.js             ← 通用工具
    └── assets/                ← 静态资源（图片等）
```

---

## 开始之前

### 1. 安装依赖

```bash
npm install
```

### 2. 填写个人信息

打开根目录的 `metadata.json`：

```json
{
  "studentName": "张三",
  "studentId": "20240001",
  "assignmentName": "第四次作业"
}
```

### 3. 启动开发服务器

```bash
npm run dev
```

---

## 开发流程

1. 阅读本文件，了解项目结构和分工
2. 各成员认领自己的模块
3. 在对应文件中实现功能，每个文件顶部有 TODO 注释引导
4. 完成后撰写 `Report.md`
5. 运行自检：`node tool/check.cjs`
6. 运行打包：`node tool/pack.cjs` → 生成 `{学号}_{姓名}_{第四次作业}.zip`

---

## 推荐分工方案

根据作业要求，建议按以下方式分工（适配 2~4 人团队）：

### 角色 A：前台 购买全链路（核心）
**负责路由：** `/`、`/product/:id`、`/cart`、`/checkout`、`/payment/:orderId`、`/order/:orderId`

| 文件 | 说明 |
|------|------|
| `layouts/FrontLayout.jsx` | 前台布局（导航栏、页脚） |
| `pages/front/Home.jsx` | 商品列表 + 分类筛选 + 搜索 |
| `pages/front/ProductDetail.jsx` | 商品详情 + 加入购物车 |
| `pages/front/Cart.jsx` | 购物车管理 |
| `pages/front/Checkout.jsx` | 创建订单 |
| `pages/front/Payment.jsx` | 支付模拟 |
| `pages/front/OrderDetail.jsx` | 订单详情 |
| `components/front/ProductCard.jsx` | 商品卡片 |
| `components/front/CartItem.jsx` | 购物车项 |
| `components/front/OrderItem.jsx` | 订单项 |
| `hooks/useCart.js` + `store/CartContext.jsx` | 购物车状态管理 |

### 角色 B：后台 核心业务模块（三选一：商品/分类/订单）
**负责路由：** `/admin/products` 或 `/admin/categories` 或 `/admin/orders`

| 文件 | 说明 |
|------|------|
| 选一个核心页面实现完整 CRUD | |
| `pages/admin/Products.jsx` | 商品管理（含增删改查） |
| `pages/admin/Categories.jsx` | 分类管理（含增删改查） |
| `pages/admin/Orders.jsx` | 订单管理（含发货） |
| `components/admin/DataTable.jsx` | 通用数据表格（配合使用） |
| `components/admin/FormDialog.jsx` | 通用表单弹窗（配合使用） |
| `utils/mockData.js` | 补充 mock 数据 |

### 角色 C：后台 基础设施（登录 + 权限 + 布局）
**负责路由：** `/admin/login`、`/admin`、`/admin/users`、`/admin/roles`

| 文件 | 说明 |
|------|------|
| `layouts/AdminLayout.jsx` | 后台布局（鉴权 + 框架） |
| `pages/admin/Login.jsx` | 登录页 |
| `pages/admin/Dashboard.jsx` | 仪表盘 |
| `pages/admin/Users.jsx` | 用户管理 |
| `pages/admin/Roles.jsx` | 角色管理 |
| `components/admin/Sidebar.jsx` | 侧边栏（按权限显示菜单） |
| `hooks/useAuth.js` + `store/AuthContext.jsx` | 认证 + 权限状态 |

### 角色 D（可选）：基础设施 + 样式
**负责：** 项目配置、Mock 数据、全局样式、API 封装

| 文件 | 说明 |
|------|------|
| `package.json` | 依赖管理 |
| `utils/mockData.js` | Mock 数据完善 |
| `utils/api.js` | API 封装 |
| `utils/helpers.js` | 工具函数 |
| `src/index.css` | 全局样式 |
| `App.jsx` | 路由配置 |

---

## 技术栈

| 技术 | 用途 |
|------|------|
| React 19 | UI 框架 |
| React Router 7 | 路由管理 |
| Context API | 全局状态管理 |
| Vite 8 | 构建工具 |
| ESLint 10 | 代码规范 |
| archiver | 打包脚本 |

---

## 注意事项

1. **Mock 数据**：目前没有后端，所有数据在 `src/utils/mockData.js` 中用 JS 对象模拟
2. **状态管理**：跨组件共享的数据（认证、购物车）使用 Context API，页面内部数据用 `useState`
3. **路由**：前台和后台通过不同路由前缀区分（`/admin` vs `/`）
4. **核心模块**：商品/分类/订单只需三选一完整实现即可
5. **图片**：可使用占位图服务如 `https://placehold.co/400x400`
6. **PPT**：需单独发送邮件给老师，注意文件体积
