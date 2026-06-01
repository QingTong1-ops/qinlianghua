// ==========================================================
// 后台 —— 用户管理页
// 路由：/admin/users
// 功能：
//   1. 管理员用户列表
//   2. 新增管理员账号
//   3. 编辑管理员信息
//   4. 启用/禁用账号
//   5. 分配角色
// 需要完成的工作：
//   - 用户列表展示
//   - 新增/编辑用户表单
//   - 角色分配
//   - 启用/禁用切换
// ==========================================================
import './Users.css'

function Users() {
  return (
    <div className="users-page">
      <div className="page-header">
        <h2>用户管理</h2>
        {/* TODO: 新增用户按钮 */}
      </div>
      <p style={{ color: '#9ca3af', textAlign: 'center', padding: 40 }}>
        用户管理 —— 待实现
      </p>
      {/* TODO: 用户列表表格 */}
      {/* TODO: 新增/编辑弹窗 */}
      {/* TODO: 角色分配 */}
    </div>
  )
}

export default Users
