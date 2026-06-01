// ==========================================================
// 共享 —— 订单项组件
// 功能：展示订单中的商品信息（名称、数量、单价、小计）
// props: item（订单商品数据）
// ==========================================================
import './OrderItem.css'

function OrderItem({ item }) {
  // TODO: 渲染订单单项

  return (
    <div className="order-item">
      <p style={{ color: '#9ca3af', padding: 16, textAlign: 'center' }}>
        订单项 —— 待实现
      </p>
    </div>
  )
}

export default OrderItem
