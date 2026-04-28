import type { SubPoint } from '../utils/database';
import { useState } from 'react';

interface SubPointItemProps {
  subPoint: SubPoint;
  onToggle: () => void;
  onNameChange: (newName: string) => void;
  onDelete: () => void;
}

export const SubPointItem: React.FC<SubPointItemProps> = ({
  subPoint,
  onToggle,
  onNameChange,
  onDelete,
}) => {
  const [isEditMode, setIsEditMode] = useState(false);
  const [editName, setEditName] = useState(subPoint.name);

  const handleSave = () => {
    if (editName.trim()) {
      onNameChange(editName.trim());
      setIsEditMode(false);
    }
  };

  const handleCancel = () => {
    setEditName(subPoint.name);
    setIsEditMode(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') handleCancel();
  };

  return (
    <div
      className="animate-fadeInUp"
      style={{
        background: subPoint.completed
          ? 'rgba(16,185,129,0.06)'
          : 'rgba(255,255,255,0.03)',
        border: `1px solid ${subPoint.completed ? 'rgba(16,185,129,0.18)' : 'rgba(255,255,255,0.06)'}`,
        borderRadius: 14,
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        transition: 'all 0.25s cubic-bezier(0.16,1,0.3,1)',
      }}
    >
      {/* Checkbox — always visible */}
      <input
        type="checkbox"
        checked={subPoint.completed}
        onChange={onToggle}
        className="custom-checkbox"
        title={subPoint.completed ? 'Mark incomplete' : 'Mark complete'}
      />

      {/* Name or Edit input */}
      {isEditMode ? (
        <div style={{ flex: 1, display: 'flex', gap: 8 }}>
          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            style={{
              flex: 1,
              background: 'var(--bg-input)',
              border: '1.5px solid var(--border-focus)',
              borderRadius: 10,
              padding: '6px 12px',
              color: 'var(--text-primary)',
              fontSize: 14,
              outline: 'none',
              boxShadow: '0 0 0 3px rgba(139,92,246,0.12)',
            }}
          />
          <button
            onClick={handleSave}
            title="Save"
            style={{
              background: 'linear-gradient(135deg,#7c3aed,#8b5cf6)',
              border: 'none',
              borderRadius: 10,
              padding: '6px 14px',
              color: '#fff',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
              boxShadow: '0 0 10px rgba(124,58,237,0.4)',
            }}
          >
            ✓
          </button>
          <button
            onClick={handleCancel}
            title="Cancel"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 10,
              padding: '6px 14px',
              color: 'var(--text-secondary)',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
            }}
          >
            ✕
          </button>
        </div>
      ) : (
        <span
          style={{
            flex: 1,
            fontSize: 14,
            fontWeight: 500,
            color: subPoint.completed ? 'var(--text-muted)' : 'var(--text-primary)',
            textDecoration: subPoint.completed ? 'line-through' : 'none',
            transition: 'all 0.2s',
          }}
        >
          {subPoint.name}
        </span>
      )}

      {/* Actions */}
      {!isEditMode && (
        <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
          <button
            onClick={() => { setEditName(subPoint.name); setIsEditMode(true); }}
            title="Rename"
            style={{
              background: 'rgba(139,92,246,0.12)',
              border: '1px solid rgba(139,92,246,0.2)',
              borderRadius: 8,
              width: 30,
              height: 30,
              color: '#a78bfa',
              cursor: 'pointer',
              fontSize: 13,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.15s',
            }}
          >
            ✎
          </button>
          <button
            onClick={onDelete}
            title="Delete"
            style={{
              background: 'rgba(239,68,68,0.1)',
              border: '1px solid rgba(239,68,68,0.2)',
              borderRadius: 8,
              width: 30,
              height: 30,
              color: '#f87171',
              cursor: 'pointer',
              fontSize: 14,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.15s',
            }}
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
};
