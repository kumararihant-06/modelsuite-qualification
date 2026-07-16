import { createPortal } from 'react-dom';

const ConfirmDialog = ({ title, message, confirmLabel = 'Confirm', cancelLabel = 'Cancel', onConfirm, onCancel, danger = false }) => {
  return createPortal(
    <div
      onClick={onCancel}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.65)',
        backdropFilter: 'blur(4px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 300, padding: '24px',
      }}>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#0D0D0D',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: '12px',
          width: '100%', maxWidth: '420px',
          boxShadow: '0 32px 80px rgba(0,0,0,0.6)',
          fontFamily: 'Inter, sans-serif',
        }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <h2 style={{ fontSize: '17px', fontWeight: 600, color: '#F0F0F0', margin: 0 }}>{title}</h2>
        </div>

        <div style={{ padding: '20px 24px' }}>
          <p style={{ fontSize: '14px', color: '#6B7280', lineHeight: 1.6, margin: 0 }}>{message}</p>
        </div>

        <div style={{
          display: 'flex', justifyContent: 'flex-end', gap: '10px',
          padding: '16px 24px', borderTop: '1px solid rgba(255,255,255,0.07)',
        }}>
          <button
            onClick={onCancel}
            style={{
              padding: '10px 20px',
              background: 'rgba(255,255,255,0.05)',
              color: '#6B7280',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: '8px', fontSize: '14px', fontWeight: 500,
              cursor: 'pointer', fontFamily: 'Inter, sans-serif',
            }}>
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            style={{
              padding: '10px 20px',
              background: danger ? 'rgba(239,68,68,0.12)' : 'linear-gradient(135deg,#3B82F6,#2563EB)',
              color: danger ? '#EF4444' : '#fff',
              border: danger ? '1px solid rgba(239,68,68,0.35)' : 'none',
              borderRadius: '8px', fontSize: '14px', fontWeight: 600,
              cursor: 'pointer', fontFamily: 'Inter, sans-serif',
            }}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ConfirmDialog;