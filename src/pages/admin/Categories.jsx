// ==========================================================
// 后台 —— 分类管理页
// 路由：/admin/categories
// 功能（核心模块，需完整实现 CRUD）：
//   1. 分类列表（树形 / 表格展示）
//   2. 新增分类
//   3. 编辑分类
//   4. 删除分类
// 需要完成的工作：
//   - 分类列表展示
//   - 新增/编辑表单
//   - 删除确认
// ==========================================================
import './Categories.css'

function Categories() {
  return (
    <div className="categories-page">
      <div className="page-header">
        <h2>分类管理</h2>
        {/* TODO: 新增分类按钮 */}
      </div>
      <p style={{ color: '#9ca3af', textAlign: 'center', padding: 40 }}>
        分类管理 —— 待实现（核心模块，需完整 CRUD）
      </p>
      {/* TODO: 分类列表 */}
      {/* TODO: 新增/编辑弹窗 */}
    </div>
  )
}

export default Categories
