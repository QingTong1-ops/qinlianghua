// ==========================================================
// 后台 —— 侧边栏组件
// 功能：
//   1. 模块菜单导航（仪表盘、商品管理、分类管理、订单管理、用户管理、角色管理）
//   2. 当前激活菜单高亮
//   3. 根据角色权限显示/隐藏菜单项
// 需要完成的工作：
//   - 菜单项根据权限动态显示
//   - 当前路由高亮
//   - 折叠/展开
// ==========================================================
import { NavLink } from 'react-router-dom'
import './Sidebar.css'

function Sidebar() {
  // TODO: 从 AuthContext 获取当前用户权限
  // TODO: 根据权限过滤菜单项

  const menuItems = [
    { path: '/admin',            label: '仪表盘',     icon: '📊', end: true },
    { path: '/admin/products',   label: '商品管理',   icon: '📦' },
    { path: '/admin/categories', label: '分类管理',   icon: '📁' },
    { path: '/admin/orders',     label: '订单管理',   icon: '📋' },
    { path: '/admin/users',      label: '用户管理',   icon: '👤' },
    { path: '/admin/roles',      label: '角色管理',   icon: '🔑' },
  ]

  return (
    <aside className="admin-sidebar">
      <div className="sidebar-logo">
        <NavLink to="/admin">🛒 后台管理</NavLink>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            className={({ isActive }) =>
              `sidebar-link${isActive ? ' active' : ''}`
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">
        <NavLink to="/" className="sidebar-link">
          <span>🏠 返回前台</span>
        </NavLink>
      </div>
    </aside>
  )
}

export default Sidebar
