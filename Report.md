# 第四次作业报告

**姓名：** ___
**学号：** ___
**作业名称：** React 商城系统

---

## 1. 组件结构

### 前台产品端

```
FrontLayout
├── Home (商品列表)
├── ProductDetail (商品详情)
├── Cart (购物车)
├── Checkout (创建订单)
├── Payment (支付)
└── OrderDetail (订单详情)
```

### 后台管理端

```
AdminLayout
├── Login (登录)
├── Dashboard (仪表盘)
├── Products (商品管理) ★ 核心模块
├── Categories (分类管理) ★ 核心模块
├── Orders (订单管理) ★ 核心模块
├── Users (用户管理)
└── Roles (角色管理)
```

### 可复用组件

| 组件 | 说明 | 使用者 |
|------|------|--------|
| ProductCard | 商品卡片 | Home |
| CartItem | 购物车项 | Cart |
| OrderItem | 订单项 | OrderDetail, Checkout |
| Sidebar | 后台侧边栏 | AdminLayout |
| DataTable | 通用表格 | Products/Categories/Orders/Users |
| FormDialog | 通用弹窗 | Products/Categories/Users/Roles |

---

## 2. State 设计

### AuthContext（认证状态）

```jsx
const [currentUser, setCurrentUser] = useState(null)  // { username, role, permissions }
```

### CartContext（购物车状态）

```jsx
const [cartItems, setCartItems] = useState([
  // { id, name, price, image, quantity }
])
```

### 页面级 State

| 页面 | State | 说明 |
|------|-------|------|
| Home | searchKeyword, categoryFilter | 搜索 + 分类筛选 |
| ProductDetail | quantity | 选择数量 |
| Checkout | address, paymentMethod | 收货地址 + 支付方式 |
| AdminLogin | username, password | 登录表单 |
| Products/Categories | list, editingItem, showDialog | 列表 + 编辑状态 |
| Orders | list, statusFilter | 订单列表 + 筛选 |

---

## 3. 组件通信方式

| 通信方向 | 方式 |
|----------|------|
| App → 各布局 | React Router (路由分发) |
| AuthProvider → 子组件 | Context + useAuth Hook |
| CartProvider → 子组件 | Context + useCart Hook |
| FrontLayout → 页面 | Outlet (嵌套路由) |
| AdminLayout → 页面 | Outlet + Sidebar 导航 |
| 页面 → 通用组件 | Props (数据 + 回调) |

---

## 4. 前台功能实现说明

| 功能 | 实现方式 | 完成人 |
|------|----------|--------|
| 商品列表与搜索 | ___ | ___ |
| 分类筛选 | ___ | ___ |
| 商品详情 | ___ | ___ |
| 加入购物车 | ___ | ___ |
| 购物车管理 | ___ | ___ |
| 创建订单 | ___ | ___ |
| 支付模拟 | ___ | ___ |
| 订单详情 | ___ | ___ |

---

## 5. 后台功能实现说明

| 功能 | 实现方式 | 完成人 |
|------|----------|--------|
| 管理员登录 | ___ | ___ |
| 权限与角色管理 | ___ | ___ |
| 商品管理 (CRUD) | ___ | ___ |
| 分类管理 (CRUD) | ___ | ___ |
| 订单管理 (含发货) | ___ | ___ |

> 核心模块（三选一）：本次选择了 **___** （商品管理 / 分类管理 / 订单管理）

---

## 6. 路由设计

| 路由 | 页面 | 说明 |
|------|------|------|
| `/` | Home | 前台首页 / 商品列表 |
| `/product/:id` | ProductDetail | 商品详情 |
| `/cart` | Cart | 购物车 |
| `/checkout` | Checkout | 结算 / 创建订单 |
| `/payment/:orderId` | Payment | 支付页 |
| `/order/:orderId` | OrderDetail | 订单详情 |
| `/admin/login` | AdminLogin | 后台登录 |
| `/admin` | Dashboard | 后台仪表盘 |
| `/admin/products` | Products | 商品管理 |
| `/admin/categories` | Categories | 分类管理 |
| `/admin/orders` | Orders | 订单管理 |
| `/admin/users` | Users | 用户管理 |
| `/admin/roles` | Roles | 角色管理 |

---

## 7. Mock 数据说明

由于无后端，所有数据使用 `src/utils/mockData.js` 中的 JS 对象模拟：

- **商品**：4 条示例数据（iPhone、MacBook、T恤、巧克力）
- **分类**：5 条（电子产品 / 服装 / 食品 + 子分类）
- **订单**：1 条示例数据（含完整字段）
- **用户**：1 个管理员账号（admin / 123456）
- **角色**：3 个（超级管理员 / 商品管理员 / 订单管理员）

---

## 8. 遇到的问题与解决方案

| 问题 | 解决方案 |
|------|----------|
| ___ | ___ |
| ___ | ___ |

---

## 9. 分工记录

| 姓名 | 学号 | 负责模块 | 完成情况 |
|------|------|----------|----------|
| ___ | ___ | ___ | ___ |
| ___ | ___ | ___ | ___ |
| ___ | ___ | ___ | ___ |

---

## 10. 运行说明

```bash
npm install
npm run dev        # 启动开发服务器
npm run build      # 构建生产版本
node tool/check.cjs  # 自检
node tool/pack.cjs   # 打包
```
