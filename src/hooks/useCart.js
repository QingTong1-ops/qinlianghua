// ==========================================================
// useCart Hook
// 职责：提供购物车相关方法和状态（商品列表、添加、删除、修改数量、清空）
// 封装对 CartContext 的访问
// ==========================================================
import { useContext } from 'react'
import { CartContext } from '../store/CartContext.jsx'

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
