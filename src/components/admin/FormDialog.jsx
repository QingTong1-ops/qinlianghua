// ==========================================================
// 通用 —— 表单弹窗组件
// 功能：
//   1. 模态弹窗（遮罩 + 居中内容）
//   2. 表单内容通过 children 传入
//   3. 确认 / 取消按钮
// 需要完成的工作：
//   - 显示/隐藏控制
//   - 表单提交回调
//   - 关闭回调
// ==========================================================
import './FormDialog.css'

function FormDialog({ visible, title, onOk, onCancel, children }) {
  if (!visible) return null

  return (
    <div className="dialog-overlay" onClick={onCancel}>
      <div className="dialog-content" onClick={e => e.stopPropagation()}>
        <div className="dialog-header">
          <h3>{title}</h3>
          <button className="dialog-close" onClick={onCancel}>✕</button>
        </div>
        <div className="dialog-body">
          {children}
        </div>
        <div className="dialog-footer">
          <button className="btn btn-cancel" onClick={onCancel}>取消</button>
          <button className="btn btn-primary" onClick={onOk}>确认</button>
        </div>
      </div>
    </div>
  )
}

export default FormDialog
