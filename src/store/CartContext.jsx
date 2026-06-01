// ==========================================================
// CartContext —— 购物车状态管理
// 状态：cartItems（购物车商品列表）
// 方法：addToCart(product, quantity), removeFromCart(id),
//       updateQuantity(id, quantity), clearCart(),
//       totalPrice, totalCount
// 需要完成的工作：
//   - 实现购物车 CRUD
//   - 总价/总数计算（useMemo）
//   - 持久化（localStorage 可选）
// ==========================================================
import { createContext, useState, useCallback, useMemo } from 'react'

export const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([])

  const addToCart = useCallback((product, quantity = 1) => {
    // TODO: 若已存在则增加数量，否则新增
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }
      return [...prev, { ...product, quantity }]
    })
  }, [])

  const removeFromCart = useCallback((id) => {
    // TODO: 根据 ID 删除
    setCartItems(prev => prev.filter(item => item.id !== id))
  }, [])

  const updateQuantity = useCallback((id, quantity) => {
    // TODO: 更新数量，quantity <= 0 时删除
    if (quantity <= 0) {
      removeFromCart(id)
      return
    }
    setCartItems(prev =>
      prev.map(item => item.id === id ? { ...item, quantity } : item)
    )
  }, [removeFromCart])

  const clearCart = useCallback(() => {
    setCartItems([])
  }, [])

  const totalCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  )

  const totalPrice = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  )

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalCount,
    totalPrice,
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}
