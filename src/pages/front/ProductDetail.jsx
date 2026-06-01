// ==========================================================
// 前台 —— 商品详情页
// 路由：/product/:id
// 功能：
//   1. 展示商品大图、名称、价格、描述、库存
//   2. 选择数量
//   3. "加入购物车" 按钮
//   4. "立即购买" 按钮（跳转结算页）
// 需要完成的工作：
//   - 从 URL 参数获取商品 ID
//   - 获取单个商品详情
//   - 数量选择器
//   - 加入购物车逻辑（调用 CartContext）
//   - 立即购买逻辑
// ==========================================================
import { useParams } from 'react-router-dom'
import './ProductDetail.css'

function ProductDetail() {
  const { id } = useParams()

  return (
    <div className="product-detail-page">
      <p style={{ color: '#9ca3af', textAlign: 'center', padding: 40 }}>
        商品详情页 (ID: {id}) —— 待实现
      </p>
      {/* TODO: 商品图片 */}
      {/* TODO: 商品信息（名称、价格、描述、库存） */}
      {/* TODO: 数量选择 */}
      {/* TODO: 加入购物车 / 立即购买 */}
    </div>
  )
}

export default ProductDetail
