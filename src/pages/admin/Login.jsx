// ==========================================================
// 后台 —— 登录页
// 路由：/admin/login
// 功能：
//   1. 管理员用户名 / 密码输入
//   2. 登录验证
//   3. 登录成功 → 跳转 /admin
//   4. 登录失败提示
// 需要完成的工作：
//   - 登录表单 state
//   - 与 AuthContext 对接
//   - 错误提示
// ==========================================================
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.js'
import './Login.css'

function AdminLogin() {
  const { login } = useAuth()
  const navigate = useNavigate()

  // TODO: 表单 state（username, password）
  // TODO: 登录处理函数
  // TODO: 错误信息展示

  return (
    <div className="admin-login-page">
      <div className="login-card">
        <h1>后台管理系统</h1>
        <p style={{ color: '#9ca3af', textAlign: 'center', padding: 40 }}>
          登录页 —— 待实现
        </p>
        {/* TODO: 用户名输入框 */}
        {/* TODO: 密码输入框 */}
        {/* TODO: 登录按钮 */}
      </div>
    </div>
  )
}

export default AdminLogin
