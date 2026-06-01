// ==========================================================
// 通用 —— 数据表格组件
// 功能：
//   1. 表头 + 数据行渲染
//   2. 分页控制
//   3. 操作列（编辑/删除按钮）
// 需要完成的工作：
//   - 接收 columns 配置、dataSource 数据
//   - 分页逻辑
//   - 操作按钮回调
// ==========================================================
import './DataTable.css'

function DataTable({ columns = [], dataSource = [], onEdit, onDelete }) {
  // TODO: 分页 state
  // TODO: 排序 state

  if (dataSource.length === 0) {
    return <div className="empty-table">暂无数据</div>
  }

  return (
    <div className="data-table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map(col => (
              <th key={col.key} style={{ width: col.width }}>
                {col.title}
              </th>
            ))}
            {/* TODO: 操作列 */}
          </tr>
        </thead>
        <tbody>
          {dataSource.map((row, idx) => (
            <tr key={row.id || idx}>
              {columns.map(col => (
                <td key={col.key}>
                  {col.render ? col.render(row[col.dataIndex], row) : row[col.dataIndex]}
                </td>
              ))}
              {/* TODO: 操作按钮 */}
            </tr>
          ))}
        </tbody>
      </table>
      {/* TODO: 分页组件 */}
    </div>
  )
}

export default DataTable
