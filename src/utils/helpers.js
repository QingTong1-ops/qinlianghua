// ==========================================================
// 通用工具函数
// ==========================================================

/** 格式化价格（两位小数 + 人民币符号） */
export function formatPrice(price) {
  return `¥${Number(price).toFixed(2)}`
}

/** 生成唯一 ID */
export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

/** 订单状态映射 */
export const ORDER_STATUS_MAP = {
  pending:   { label: '待支付', color: '#f59e0b' },
  paid:      { label: '已支付', color: '#3b82f6' },
  shipped:   { label: '已发货', color: '#8b5cf6' },
  completed: { label: '已完成', color: '#10b981' },
  cancelled: { label: '已取消', color: '#ef4444' },
}

/** 格式化日期 */
export function formatDate(dateStr) {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleString('zh-CN')
}
