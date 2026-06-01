// ==========================================================
// 前台 —— 结算 / 创建订单页
// 路由：/checkout
// 功能：
//   1. 确认订单商品列表
//   2. 填写收货地址
//   3. 选择支付方式
//   4. 提交订单 → 跳转支付页 /payment/:orderId
// 需要完成的工作：
//   - 展示待结算商品（来源：购物车 or 直接购买）
//   - 收货地址表单
//   - 支付方式选择
//   - 订单总金额计算
//   - 提交创建订单逻辑
// ==========================================================
import './Checkout.css'

function Checkout() {
  // TODO: 获取结算商品数据
  // TODO: 收货地址表单 state
  // TODO: 支付方式 state
  // TODO: 提交订单

  return (
    <div className="checkout-page">
      <h1>结算</h1>
      <p style={{ color: '#9ca3af', textAlign: 'center', padding: 40 }}>
        结算页 —— 待实现
      </p>
      {/* TODO: 订单商品确认 */}
      {/* TODO: 收货地址表单 */}
      {/* TODO: 支付方式 */}
      {/* TODO: 提交按钮 */}
    </div>
  )
}

export default Checkout
