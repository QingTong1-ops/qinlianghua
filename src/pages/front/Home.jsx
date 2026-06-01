// ==========================================================
// 前台 —— 首页 / 商品列表页
// 路由：/
// 功能：
//   1. 展示商品列表（网格布局）
//   2. 支持按分类筛选
//   3. 支持搜索
//   4. 点击商品卡片进入详情页
// 需要完成的工作：
//   - 从 mockData / API 获取商品列表
//   - 实现分类筛选栏
//   - 实现搜索过滤
//   - 渲染 ProductCard 列表
// ==========================================================
import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  // TODO: 使用 useProducts hook 获取商品数据
  // TODO: 分类筛选 state
  // TODO: 搜索关键词 state

  return (
    <div className="home-page">
      {/* TODO: 分类筛选栏 */}
      {/* TODO: 搜索框 */}

      <div className="product-grid">
        {/* TODO: 遍历商品数据渲染 ProductCard */}
        <p style={{ color: '#9ca3af', textAlign: 'center', padding: 40 }}>
          商品列表 —— 待实现
        </p>
      </div>
    </div>
  )
}

export default Home
