// ==========================================================
// 后台管理布局组件
// 职责：后台公共布局 —— 左侧菜单栏、顶部栏、内容区
// 包含登录鉴权逻辑（未登录重定向到 /admin/login）
// ==========================================================
import { Outlet, Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'
import Sidebar from '../components/admin/Sidebar.jsx'
import './AdminLayout.css'

function AdminLayout() {
  const { isLoggedIn } = useAuth()

  // 未登录 → 跳转登录页
  if (!isLoggedIn) {
    return <Navigate to="/admin/login" replace />
  }

  return (
    <div className="admin-layout">
      {/* ===== 左侧边栏 ===== */}
      <Sidebar />

      {/* ===== 右侧主区域 ===== */}
      <div className="admin-right">
        <header className="admin-topbar">
          <h2>后台管理系统</h2>
          {/* TODO: 用户信息、退出按钮 */}
        </header>
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
