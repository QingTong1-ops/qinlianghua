// ==========================================================
// AuthContext —— 认证状态管理
// 状态：isLoggedIn, currentUser（含角色、权限）
// 方法：login(username, password), logout()
// 需要完成的工作：
//   - 实现具体的 login/logout 逻辑
//   - 角色权限数据结构设计
//   - 持久化登录态（localStorage）
// ==========================================================
import { createContext, useState, useCallback } from 'react'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)

  const isLoggedIn = !!currentUser

  const login = useCallback((username, password) => {
    // TODO: 实际验证逻辑（比对 mock 数据或 API 请求）
    // 成功后 setCurrentUser({ username, role, permissions })
    console.log('login:', username, password)
  }, [])

  const logout = useCallback(() => {
    setCurrentUser(null)
  }, [])

  const value = {
    isLoggedIn,
    currentUser,
    login,
    logout,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
