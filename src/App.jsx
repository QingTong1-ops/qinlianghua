// ==========================================================
// App 根组件
// 职责：挂载路由，提供全局 Context（Auth、Cart 等）
// ==========================================================
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './store/AuthContext.jsx'
import { CartProvider } from './store/CartContext.jsx'
import FrontLayout from './layouts/FrontLayout.jsx'
import AdminLayout from './layouts/AdminLayout.jsx'

// 前台页面
import Home from './pages/front/Home.jsx'
import ProductDetail from './pages/front/ProductDetail.jsx'
import Cart from './pages/front/Cart.jsx'
import Checkout from './pages/front/Checkout.jsx'
import Payment from './pages/front/Payment.jsx'
import OrderDetail from './pages/front/OrderDetail.jsx'

// 后台页面
import AdminLogin from './pages/admin/Login.jsx'
import Dashboard from './pages/admin/Dashboard.jsx'
import Products from './pages/admin/Products.jsx'
import Categories from './pages/admin/Categories.jsx'
import Orders from './pages/admin/Orders.jsx'
import Users from './pages/admin/Users.jsx'
import Roles from './pages/admin/Roles.jsx'

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Routes>
          {/* ========== 前台产品端 ========== */}
          <Route path="/" element={<FrontLayout />}>
            <Route index element={<Home />} />
            <Route path="product/:id" element={<ProductDetail />} />
            <Route path="cart" element={<Cart />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="payment/:orderId" element={<Payment />} />
            <Route path="order/:orderId" element={<OrderDetail />} />
          </Route>

          {/* ========== 后台管理端 ========== */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="products" element={<Products />} />
            <Route path="categories" element={<Categories />} />
            <Route path="orders" element={<Orders />} />
            <Route path="users" element={<Users />} />
            <Route path="roles" element={<Roles />} />
          </Route>

          {/* 兜底：未匹配路由重定向到首页 */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </CartProvider>
    </AuthProvider>
  )
}

export default App
