// ==========================================================
// 前台布局组件
// 职责：前台公共布局 —— 顶部导航栏、页面内容区、页脚
// 导航栏：Logo、商品分类入口、搜索框、购物车图标
// ==========================================================
import { Outlet, Link } from 'react-router-dom'
import './FrontLayout.css'

function FrontLayout() {
  return (
    <div className="front-layout">
      {/* ===== 顶部导航栏 ===== */}
      <header className="front-header">
        <div className="front-header-inner">
          <Link to="/" className="logo">🛒 ReactMall</Link>
          <nav className="front-nav">
            <Link to="/">首页</Link>
            {/* TODO: 动态分类链接 */}
            <Link to="/cart">🛒 购物车</Link>
          </nav>
        </div>
      </header>

      {/* ===== 页面内容 ===== */}
      <main className="front-main">
        <Outlet />
      </main>

      {/* ===== 页脚 ===== */}
      <footer className="front-footer">
        <p>© 2026 ReactMall. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default FrontLayout
