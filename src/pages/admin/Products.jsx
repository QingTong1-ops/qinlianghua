// ==========================================================
// 后台 —— 商品管理页
// 路由：/admin/products
// 功能（核心模块，需完整实现 CRUD）：
//   1. 商品列表（表格展示，含分页）
//   2. 新增商品（弹窗 / 独立页，含图片上传）
//   3. 编辑商品
//   4. 删除商品（确认弹窗）
//   5. 搜索 / 筛选商品
// 需要完成的工作：
//   - 商品列表 + 分页
//   - 新增/编辑表单（名称、价格、库存、分类、图片、描述）
//   - 删除确认
//   - 搜索过滤
// ==========================================================
import './Products.css'

function Products() {
  return (
    <div className="products-page">
      <div className="page-header">
        <h2>商品管理</h2>
        {/* TODO: 新增商品按钮 */}
      </div>
      <p style={{ color: '#9ca3af', textAlign: 'center', padding: 40 }}>
        商品管理 —— 待实现（核心模块，需完整 CRUD）
      </p>
      {/* TODO: 搜索/筛选栏 */}
      {/* TODO: 商品数据表格 */}
      {/* TODO: 新增/编辑弹窗 */}
    </div>
  )
}

export default Products
