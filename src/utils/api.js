// ==========================================================
// API 请求封装
// 当前为空壳，后续如需对接真实后端，在此统一处理请求
// 约定：
//   - 所有请求走此模块
//   - baseURL 可配置
//   - 统一错误处理
// ==========================================================

const BASE_URL = 'http://localhost:3001/api'

async function request(url, options = {}) {
  // TODO: 添加 token 到请求头
  // TODO: 统一错误处理
  const response = await fetch(`${BASE_URL}${url}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`)
  }
  return response.json()
}

// ----- 商品 API -----
export const productAPI = {
  list:   ()           => request('/products'),
  get:    (id)         => request(`/products/${id}`),
  create: (data)       => request('/products', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data)   => request(`/products/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id)         => request(`/products/${id}`, { method: 'DELETE' }),
}

// ----- 分类 API -----
export const categoryAPI = {
  list:   ()           => request('/categories'),
  create: (data)       => request('/categories', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data)   => request(`/categories/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id)         => request(`/categories/${id}`, { method: 'DELETE' }),
}

// ----- 订单 API -----
export const orderAPI = {
  list:   ()           => request('/orders'),
  get:    (id)         => request(`/orders/${id}`),
  create: (data)       => request('/orders', { method: 'POST', body: JSON.stringify(data) }),
  ship:   (id, data)   => request(`/orders/${id}/ship`, { method: 'POST', body: JSON.stringify(data) }),
}

// ----- 认证 API -----
export const authAPI = {
  login:  (data)       => request('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
}

export default request
