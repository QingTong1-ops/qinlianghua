// ==========================================================
// 前台 —— 商品卡片组件
// 功能：展示商品缩略图、名称、价格，点击跳转详情
// props: product
// ==========================================================
import { Link } from 'react-router-dom'
import './ProductCard.css'

function ProductCard({ product }) {
  // TODO: 渲染商品信息

  return (
    <div className="product-card">
      <p style={{ color: '#9ca3af', padding: 40, textAlign: 'center' }}>
        商品卡片 —— 待实现
      </p>
    </div>
  )
}

export default ProductCard
