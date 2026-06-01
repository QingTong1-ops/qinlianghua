// ==========================================================
// 前台 —— 购物车单项组件
// 功能：展示商品信息、数量增减、小计、删除按钮
// props: item, onQuantityChange, onRemove
// ==========================================================
import './CartItem.css'

function CartItem({ item, onQuantityChange, onRemove }) {
  // TODO: 渲染购物车单项

  return (
    <div className="cart-item">
      <p style={{ color: '#9ca3af', padding: 20, textAlign: 'center' }}>
        购物车项 —— 待实现
      </p>
    </div>
  )
}

export default CartItem
