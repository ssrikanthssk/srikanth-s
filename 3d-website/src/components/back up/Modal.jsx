const css = `
.modal-backdrop{position:fixed;inset:0;background:rgba(0,0,0,.82);backdrop-filter:blur(10px);z-index:100;display:flex;align-items:center;justify-content:center;padding:1.25rem}
.modal-dialog{background:var(--bg-surface);border:1px solid var(--border-strong);border-radius:28px;max-width:560px;width:100%;max-height:90vh;overflow-y:auto;padding:2rem;position:relative;box-shadow:0 30px 70px rgba(0,0,0,.85);animation:modalPop .25s cubic-bezier(.16,1,.3,1)}
@keyframes modalPop{from{opacity:0;transform:scale(.94) translateY(10px)}to{opacity:1;transform:scale(1) translateY(0)}}
.modal-close{position:absolute;top:1.25rem;right:1.25rem;width:36px;height:36px;border-radius:50%;background:var(--bg-surface-elevated);border:1px solid var(--border-subtle);color:var(--text-primary);font-size:1.2rem;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .2s,color .2s}
.modal-close:hover{background:#fff;color:#000}
.modal-text{color:var(--text-secondary);font-size:.93rem;line-height:1.65;margin-bottom:1.1rem}
.modal-form{display:flex;flex-direction:column;gap:.95rem}
`;

export default function Modal({ onClose, labelId, children }) {
  return (
    <>
      <style>{css}</style>
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelId}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-dialog">
        <button type="button" className="modal-close" aria-label="Close" onClick={onClose}>&times;</button>
        {children}
      </div>
    </div>
    </>
  );
}
