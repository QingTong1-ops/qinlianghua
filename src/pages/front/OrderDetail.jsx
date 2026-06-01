// ==========================================================
// 前台 —— 订单详情页
// 路由：/order/:orderId
// 功能：
//   1. 展示订单基本信息（编号、时间、状态）
//   2. 展示订单商品列表
//   3. 展示收货地址
//   4. 展示支付状态
//   5. 物流信息（如有发货）
// 需要完成的工作：
//   - 获取订单详情数据
//   - 渲染订单各信息区块
//   - 订单状态展示（待支付/已支付/已发货/已完成）
// ==========================================================
import { useParams } from 'react-router-dom'
import './OrderDetail.css'

function OrderDetail() {
  const { orderId } = useParams()

  return (
    <div className="order-detail-page">
      <h1>订单详情</h1>
      <p style={{ color: '#9ca3af', textAlign: 'center', padding: 40 }}>
        订单详情页 (订单ID: {orderId}) —— 待实现
      </p>
      {/* TODO: 订单基本信息 */}
      {/* TODO: 商品列表 */}
      {/* TODO: 收货地址 */}
      {/* TODO: 支付状态 */}
      {/* TODO: 物流信息 */}
    </div>
  )
}

export default OrderDetail
