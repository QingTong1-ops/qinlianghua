// ==========================================================
// 前台 —— 购物车页
// 路由：/cart
// 功能：
//   1. 展示购物车中的商品列表（CartItem）
//   2. 修改数量 / 删除商品
//   3. 显示总价
//   4. "去结算" 按钮 → 跳转 /checkout
// 需要完成的工作：
//   - 从 CartContext 获取购物车数据
//   - 渲染 CartItem 列表
//   - 数量增减、删除操作
//   - 总价计算
//   - 空购物车提示
// ==========================================================
import { Link } from 'react-router-dom'
import './Cart.css'

function Cart() {
  // TODO: 从 CartContext 获取 cartItems

  return (
    <div className="cart-page">
      <h1>购物车</h1>
      <p style={{ color: '#9ca3af', textAlign: 'center', padding: 40 }}>
        购物车 —— 待实现
      </p>
      {/* TODO: 购物车商品列表 */}
      {/* TODO: 总价 + 去结算 */}
    </div>
  )
}

export default Cart
