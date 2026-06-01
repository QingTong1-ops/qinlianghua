// ==========================================================
// 前台 —— 支付页面
// 路由：/payment/:orderId
// 功能：
//   1. 展示订单金额
//   2. 模拟支付流程（输入卡号 or 扫码）
//   3. 支付成功 / 失败提示
//   4. 支付成功 → 跳转订单详情
// 需要完成的工作：
//   - 获取订单信息
//   - 支付表单（模拟）
//   - 支付状态处理
// ==========================================================
import { useParams, Link } from 'react-router-dom'
import './Payment.css'

function Payment() {
  const { orderId } = useParams()

  return (
    <div className="payment-page">
      <h1>支付</h1>
      <p style={{ color: '#9ca3af', textAlign: 'center', padding: 40 }}>
        支付页 (订单ID: {orderId}) —— 待实现
      </p>
      {/* TODO: 订单金额展示 */}
      {/* TODO: 模拟支付表单 */}
      {/* TODO: 支付结果处理 */}
    </div>
  )
}

export default Payment
