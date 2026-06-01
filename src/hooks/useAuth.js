// ==========================================================
// useAuth Hook
// 职责：提供认证相关方法和状态（登录、登出、当前用户信息、权限）
// 封装对 AuthContext 的访问
// ==========================================================
import { useContext } from 'react'
import { AuthContext } from '../store/AuthContext.jsx'

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
