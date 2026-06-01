// ==========================================================
// 后台 —— 角色管理页
// 路由：/admin/roles
// 功能：
//   1. 角色列表
//   2. 新增/编辑角色
//   3. 配置角色权限（可访问的后台模块：商品管理、分类管理、订单管理等）
// 需要完成的工作：
//   - 角色列表展示
//   - 新增/编辑角色表单
//   - 权限配置（复选框勾选可访问模块）
// ==========================================================
import './Roles.css'

function Roles() {
  return (
    <div className="roles-page">
      <div className="page-header">
        <h2>角色管理</h2>
        {/* TODO: 新增角色按钮 */}
      </div>
      <p style={{ color: '#9ca3af', textAlign: 'center', padding: 40 }}>
        角色管理 —— 待实现
      </p>
      {/* TODO: 角色列表 */}
      {/* TODO: 新增/编辑角色弹窗（含权限配置） */}
    </div>
  )
}

export default Roles
