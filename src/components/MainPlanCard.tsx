import { useState } from 'react';
import type { MainPlan } from '../utils/database';
import { createSubPoint } from '../utils/database';
import { calculateMainPlanPercentage } from '../utils/calculations';
import { PercentageChart } from './PercentageChart';
import { SubPointItem } from './SubPointItem';

interface MainPlanCardProps {
  plan: MainPlan;
  onUpdate: (updatedPlan: MainPlan) => void;
  onDelete: () => void;
}

export const MainPlanCard: React.FC<MainPlanCardProps> = ({ plan, onUpdate, onDelete }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);
  const [editName, setEditName] = useState(plan.name);
  const [newSubPointName, setNewSubPointName] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const percentage = calculateMainPlanPercentage(plan);
  const completedCount = plan.subPoints.filter((sp) => sp.completed).length;
  const total = plan.subPoints.length;

  /* ── Handlers ─────────────────────────────── */
  const handleToggleMain = () => {
    // Mark ALL sub-points completed / uncompleted
    const allDone = plan.subPoints.every((sp) => sp.completed);
    onUpdate({
      ...plan,
      subPoints: plan.subPoints.map((sp) => ({ ...sp, completed: !allDone })),
    });
  };

  const handleToggleSubPoint = (id: string) => {
    onUpdate({
      ...plan,
      subPoints: plan.subPoints.map((sp) =>
        sp.id === id ? { ...sp, completed: !sp.completed } : sp
      ),
    });
  };

  const handleUpdateSubPointName = (id: string, name: string) => {
    onUpdate({
      ...plan,
      subPoints: plan.subPoints.map((sp) =>
        sp.id === id ? { ...sp, name } : sp
      ),
    });
  };

  const handleDeleteSubPoint = (id: string) => {
    onUpdate({ ...plan, subPoints: plan.subPoints.filter((sp) => sp.id !== id) });
  };

  const handleAddSubPoint = () => {
    if (newSubPointName.trim()) {
      onUpdate({
        ...plan,
        subPoints: [...plan.subPoints, createSubPoint(newSubPointName.trim())],
      });
      setNewSubPointName('');
    }
  };

  const handleSaveName = () => {
    if (editName.trim()) {
      onUpdate({ ...plan, name: editName.trim() });
      setIsEditingName(false);
    }
  };

  const isAllDone = total > 0 && completedCount === total;

  return (
    <div
      className="animate-fadeInUp"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: 20,
        padding: 24,
        boxShadow: '0 4px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.04)',
        transition: 'transform 0.25s cubic-bezier(0.16,1,0.3,1), box-shadow 0.25s',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)';
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          '0 8px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(139,92,246,0.15)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
        (e.currentTarget as HTMLDivElement).style.boxShadow =
          '0 4px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.04)';
      }}
    >
      {/* ── Header row ─────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginBottom: 18 }}>
        {/* Main plan checkbox */}
        <input
          type="checkbox"
          checked={isAllDone}
          onChange={handleToggleMain}
          className="custom-checkbox main-checkbox"
          title={isAllDone ? 'Mark all incomplete' : 'Mark all complete'}
          style={{ marginTop: 4 }}
        />

        {/* Title / edit */}
        <div style={{ flex: 1 }}>
          {isEditingName ? (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSaveName();
                  if (e.key === 'Escape') { setEditName(plan.name); setIsEditingName(false); }
                }}
                autoFocus
                style={{
                  flex: 1,
                  minWidth: 180,
                  background: 'var(--bg-input)',
                  border: '1.5px solid var(--border-focus)',
                  borderRadius: 12,
                  padding: '10px 14px',
                  color: 'var(--text-primary)',
                  fontSize: 16,
                  fontWeight: 700,
                  outline: 'none',
                  boxShadow: '0 0 0 3px rgba(139,92,246,0.12)',
                }}
              />
              <button
                onClick={handleSaveName}
                style={{
                  background: 'linear-gradient(135deg,#7c3aed,#8b5cf6)',
                  border: 'none',
                  borderRadius: 12,
                  padding: '10px 18px',
                  color: '#fff',
                  fontWeight: 700,
                  cursor: 'pointer',
                  boxShadow: '0 0 12px rgba(124,58,237,0.4)',
                }}
              >
                Save
              </button>
              <button
                onClick={() => { setEditName(plan.name); setIsEditingName(false); }}
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 12,
                  padding: '10px 18px',
                  color: 'var(--text-secondary)',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
            </div>
          ) : (
            <h2
              style={{
                margin: 0,
                fontSize: 20,
                fontWeight: 800,
                color: isAllDone ? 'var(--text-muted)' : 'var(--text-primary)',
                textDecoration: isAllDone ? 'line-through' : 'none',
                cursor: 'pointer',
                lineHeight: 1.3,
                letterSpacing: '-0.02em',
              }}
              onDoubleClick={() => setIsEditingName(true)}
              title="Double-click to rename"
            >
              {plan.name}
            </h2>
          )}

          {/* Subtitle: completed count */}
          {total > 0 && (
            <p style={{ margin: '4px 0 0', fontSize: 12, color: 'var(--text-muted)', fontWeight: 500 }}>
              {completedCount} / {total} sub-tasks done
            </p>
          )}
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
          <button
            onClick={() => { setEditName(plan.name); setIsEditingName(true); }}
            title="Rename"
            style={{
              background: 'rgba(139,92,246,0.1)',
              border: '1px solid rgba(139,92,246,0.2)',
              borderRadius: 10,
              width: 34,
              height: 34,
              color: '#a78bfa',
              cursor: 'pointer',
              fontSize: 14,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ✎
          </button>
          {!confirmDelete ? (
            <button
              onClick={() => setConfirmDelete(true)}
              title="Delete plan"
              style={{
                background: 'rgba(239,68,68,0.08)',
                border: '1px solid rgba(239,68,68,0.18)',
                borderRadius: 10,
                width: 34,
                height: 34,
                color: '#f87171',
                cursor: 'pointer',
                fontSize: 18,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              ×
            </button>
          ) : (
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                onClick={onDelete}
                style={{
                  background: 'rgba(239,68,68,0.8)',
                  border: 'none',
                  borderRadius: 10,
                  padding: '0 12px',
                  height: 34,
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: 12,
                  cursor: 'pointer',
                }}
              >
                Delete
              </button>
              <button
                onClick={() => setConfirmDelete(false)}
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 10,
                  padding: '0 12px',
                  height: 34,
                  color: 'var(--text-secondary)',
                  fontWeight: 600,
                  fontSize: 12,
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Progress bar ───────────────────────── */}
      <div style={{ marginBottom: 18 }}>
        <PercentageChart
          percentage={percentage}
          title="Completion"
          color={isAllDone ? 'green' : 'purple'}
        />
      </div>

      {/* ── Expand/Collapse sub-points ─────────── */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        style={{
          width: '100%',
          background: isExpanded ? 'rgba(139,92,246,0.1)' : 'rgba(255,255,255,0.04)',
          border: `1px solid ${isExpanded ? 'rgba(139,92,246,0.25)' : 'rgba(255,255,255,0.06)'}`,
          borderRadius: 12,
          padding: '10px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          color: isExpanded ? '#a78bfa' : 'var(--text-secondary)',
          fontWeight: 600,
          fontSize: 13,
          cursor: 'pointer',
          transition: 'all 0.2s',
        }}
      >
        <span>
          {isExpanded ? '▾' : '▸'}&nbsp;&nbsp;Sub-tasks&nbsp;
          <span style={{
            background: 'rgba(139,92,246,0.15)',
            border: '1px solid rgba(139,92,246,0.25)',
            borderRadius: 6,
            padding: '1px 8px',
            fontSize: 11,
            fontWeight: 700,
            color: '#a78bfa',
          }}>
            {total}
          </span>
        </span>
        <span style={{ fontSize: 11, opacity: 0.6 }}>{isExpanded ? 'Collapse' : 'Expand'}</span>
      </button>

      {/* ── Sub-points list ────────────────────── */}
      {isExpanded && (
        <div className="animate-fadeIn" style={{ marginTop: 12 }}>
          {plan.subPoints.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '32px 16px',
              color: 'var(--text-muted)',
              fontSize: 14,
              fontStyle: 'italic',
            }}>
              No sub-tasks yet — add one below ✦
            </div>
          ) : (
            <div className="stagger" style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
              {plan.subPoints.map((sp) => (
                <SubPointItem
                  key={sp.id}
                  subPoint={sp}
                  onToggle={() => handleToggleSubPoint(sp.id)}
                  onNameChange={(name) => handleUpdateSubPointName(sp.id, name)}
                  onDelete={() => handleDeleteSubPoint(sp.id)}
                />
              ))}
            </div>
          )}

          {/* Add sub-point input */}
          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <input
              type="text"
              value={newSubPointName}
              onChange={(e) => setNewSubPointName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddSubPoint()}
              placeholder="Add a sub-task…"
              style={{
                flex: 1,
                background: 'var(--bg-input)',
                border: '1.5px solid rgba(255,255,255,0.07)',
                borderRadius: 12,
                padding: '10px 14px',
                color: 'var(--text-primary)',
                fontSize: 14,
                outline: 'none',
                transition: 'border-color 0.2s',
              }}
              onFocus={(e) => (e.target.style.borderColor = 'rgba(139,92,246,0.5)')}
              onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.07)')}
            />
            <button
              onClick={handleAddSubPoint}
              disabled={!newSubPointName.trim()}
              style={{
                background: newSubPointName.trim()
                  ? 'linear-gradient(135deg,#7c3aed,#8b5cf6)'
                  : 'rgba(255,255,255,0.05)',
                border: 'none',
                borderRadius: 12,
                padding: '10px 18px',
                color: newSubPointName.trim() ? '#fff' : 'var(--text-muted)',
                fontWeight: 700,
                fontSize: 13,
                cursor: newSubPointName.trim() ? 'pointer' : 'not-allowed',
                boxShadow: newSubPointName.trim() ? '0 0 14px rgba(124,58,237,0.4)' : 'none',
                transition: 'all 0.2s',
                whiteSpace: 'nowrap',
              }}
            >
              + Add
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
