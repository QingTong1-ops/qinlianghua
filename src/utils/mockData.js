// ==========================================================
// Mock 数据
// 提供商品、分类、订单、用户等模拟数据，供开发阶段使用
// 数据仅供前端开发参考，最终请替换为真实 API 数据
//
// 数据结构说明：
//   products:  id, name, price, description, image, stock, categoryId
//   categories: id, name, parentId
//   orders:    id, userId, items[], totalPrice, status, address, trackingNo
//   users:     id, username, roleId
//   roles:     id, name, permissions[]
// ==========================================================

// ===== 分类 =====
export const categories = [
  { id: 1, name: '电子产品', parentId: null },
  { id: 2, name: '服装', parentId: null },
  { id: 3, name: '食品', parentId: null },
  { id: 4, name: '手机', parentId: 1 },
  { id: 5, name: '电脑', parentId: 1 },
]

// ===== 商品 =====
export const products = [
  { id: 1, name: 'iPhone 15',    price: 6999, categoryId: 4, stock: 100, image: '', description: 'Apple iPhone 15' },
  { id: 2, name: 'MacBook Pro',  price: 12999, categoryId: 5, stock: 50, image: '', description: 'Apple MacBook Pro 14"' },
  { id: 3, name: 'T-Shirt',      price: 99, categoryId: 2, stock: 500, image: '', description: '纯棉舒适T恤' },
  { id: 4, name: '巧克力',        price: 29, categoryId: 3, stock: 1000, image: '', description: '进口黑巧克力' },
]

// ===== 用户 =====
export const users = [
  { id: 1, username: 'admin', password: '123456', roleId: 1 },
]

// ===== 角色 =====
export const roles = [
  { id: 1, name: '超级管理员', permissions: ['products', 'categories', 'orders', 'users', 'roles'] },
  { id: 2, name: '商品管理员', permissions: ['products', 'categories'] },
  { id: 3, name: '订单管理员', permissions: ['orders'] },
]

// ===== 订单 =====
export const orders = [
  {
    id: 1,
    userId: 1,
    items: [{ productId: 1, name: 'iPhone 15', price: 6999, quantity: 1 }],
    totalPrice: 6999,
    status: 'paid',       // pending | paid | shipped | completed
    address: '北京市海淀区清华大学',
    trackingNo: '',
    createdAt: '2026-06-01 10:00:00',
  },
]

// ===== 工具函数 =====
export function getProducts() {
  return products
}

export function getProductById(id) {
  return products.find(p => p.id === Number(id)) || null
}

export function getProductsByCategory(categoryId) {
  return products.filter(p => p.categoryId === Number(categoryId))
}

export function getCategories() {
  return categories
}

export function getOrders() {
  return orders
}

export function getOrderById(id) {
  return orders.find(o => o.id === Number(id)) || null
}
