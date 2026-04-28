import { useState, useEffect } from 'react';
import type { BucketData, MainPlan } from './utils/database';
import { createMainPlan, saveData, loadData, exportData, importData } from './utils/database';
import { calculateOverallPercentage } from './utils/calculations';
import { PercentageChart } from './components/PercentageChart';
import { MainPlanCard } from './components/MainPlanCard';
import './App.css';

/* ── Stat card ───────────────────────────────── */
const StatCard = ({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: string | number;
  sub?: string;
  accent: string;
}) => (
  <div
    style={{
      background: 'var(--bg-card)',
      border: '1px solid rgba(255,255,255,0.06)',
      borderRadius: 16,
      padding: '20px 24px',
      flex: 1,
      minWidth: 140,
      boxShadow: '0 4px 24px rgba(0,0,0,0.35)',
    }}
  >
    <p style={{ margin: 0, fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
      {label}
    </p>
    <p style={{ margin: '6px 0 0', fontSize: 32, fontWeight: 900, color: accent, letterSpacing: '-0.03em' }}>
      {value}
    </p>
    {sub && <p style={{ margin: '2px 0 0', fontSize: 12, color: 'var(--text-muted)' }}>{sub}</p>}
  </div>
);

/* ── App ─────────────────────────────────────── */
function App() {
  const [bucketData, setBucketData] = useState<BucketData>({ mainPlans: [] });
  const [newPlanName, setNewPlanName] = useState('');
  const [isAddPlanOpen, setIsAddPlanOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setBucketData(await loadData());
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  useEffect(() => {
    if (!isLoading)
      saveData(bucketData).catch(console.error);
  }, [bucketData, isLoading]);

  /* handlers */
  const handleAddPlan = () => {
    if (!newPlanName.trim()) return;
    setBucketData({ mainPlans: [...bucketData.mainPlans, createMainPlan(newPlanName.trim())] });
    setNewPlanName('');
    setIsAddPlanOpen(false);
  };

  const handleUpdatePlan = (updated: MainPlan) =>
    setBucketData({ mainPlans: bucketData.mainPlans.map((p) => (p.id === updated.id ? updated : p)) });

  const handleDeletePlan = (id: string) =>
    setBucketData({ mainPlans: bucketData.mainPlans.filter((p) => p.id !== id) });

  const handleExport = () => {
    const blob = new Blob([exportData(bucketData)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bucket-list-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        setBucketData(importData(ev.target?.result as string));
        alert('Data imported successfully!');
      } catch {
        alert('Error: invalid file format.');
      }
    };
    reader.readAsText(file);
  };

  /* derived */
  const overallPct = calculateOverallPercentage(bucketData.mainPlans);
  const totalTasks = bucketData.mainPlans.reduce((s, p) => s + p.subPoints.length, 0);
  const doneTasks = bucketData.mainPlans.reduce(
    (s, p) => s + p.subPoints.filter((sp) => sp.completed).length,
    0
  );
  const donePlans = bucketData.mainPlans.filter(
    (p) => p.subPoints.length > 0 && p.subPoints.every((sp) => sp.completed)
  ).length;

  /* loading screen */
  if (isLoading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: 'var(--bg-base)' }}>
        <div style={{ textAlign: 'center' }}>
          <div
            className="animate-spin"
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              border: '3px solid rgba(139,92,246,0.2)',
              borderTopColor: '#8b5cf6',
              margin: '0 auto 16px',
            }}
          />
          <p style={{ color: 'var(--text-muted)', fontSize: 15 }}>Loading your bucket list…</p>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg-base)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* background blobs */}
      <div style={{ pointerEvents: 'none', position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
        <div
          className="animate-blob"
          style={{
            position: 'absolute',
            top: -80,
            left: -60,
            width: 420,
            height: 420,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
        <div
          className="animate-blob animation-delay-2"
          style={{
            position: 'absolute',
            top: 120,
            right: -80,
            width: 380,
            height: 380,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
        <div
          className="animate-blob animation-delay-4"
          style={{
            position: 'absolute',
            bottom: 0,
            left: '35%',
            width: 340,
            height: 340,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(16,185,129,0.07) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: 760,
          margin: '0 auto',
          padding: '40px 20px 80px',
        }}
      >
        {/* ── Hero Header ──────────────────────── */}
        <div
          className="animate-fadeInUp"
          style={{
            textAlign: 'center',
            marginBottom: 40,
            padding: '40px 32px',
            background: 'linear-gradient(135deg, rgba(124,58,237,0.12) 0%, rgba(6,182,212,0.06) 100%)',
            border: '1px solid rgba(139,92,246,0.18)',
            borderRadius: 24,
            backdropFilter: 'blur(8px)',
            boxShadow: '0 8px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)',
          }}
        >
          <p style={{ margin: '0 0 10px', fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#a78bfa' }}>
            ✦ Dream Planner
          </p>
          <h1 style={{ margin: '0 0 10px', fontSize: 42, fontWeight: 900, letterSpacing: '-0.04em', color: 'var(--text-primary)', lineHeight: 1.1 }}>
            Bucket List Manager
          </h1>
          <p style={{ margin: 0, fontSize: 16, color: 'var(--text-muted)', fontWeight: 400 }}>
            Plan adventures · track progress · built to last
          </p>
        </div>

        {/* ── Stats row ────────────────────────── */}
        <div className="animate-fadeInUp" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 20 }}>
          <StatCard label="Plans" value={bucketData.mainPlans.length} sub={`${donePlans} completed`} accent="#a78bfa" />
          <StatCard label="Sub-tasks" value={totalTasks} sub={`${doneTasks} done`} accent="#22d3ee" />
          <StatCard label="Overall" value={`${overallPct}%`} sub="completion" accent="#34d399" />
        </div>

        {/* ── Overall progress bar ─────────────── */}
        <div
          className="animate-fadeInUp"
          style={{
            background: 'var(--bg-card)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: 16,
            padding: '20px 24px',
            marginBottom: 28,
            boxShadow: '0 4px 24px rgba(0,0,0,0.35)',
          }}
        >
          <PercentageChart percentage={overallPct} title="Overall Progress" color="cyan" />
        </div>

        {/* ── Data management ──────────────────── */}
        <div
          className="animate-fadeInUp"
          style={{
            display: 'flex',
            gap: 10,
            marginBottom: 28,
          }}
        >
          <button
            onClick={handleExport}
            style={{
              flex: 1,
              background: 'rgba(139,92,246,0.12)',
              border: '1px solid rgba(139,92,246,0.25)',
              borderRadius: 14,
              padding: '12px 20px',
              color: '#a78bfa',
              fontWeight: 700,
              fontSize: 14,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              transition: 'all 0.2s',
            }}
          >
            📤 Export
          </button>
          <label
            style={{
              flex: 1,
              background: 'rgba(6,182,212,0.08)',
              border: '1px solid rgba(6,182,212,0.2)',
              borderRadius: 14,
              padding: '12px 20px',
              color: '#22d3ee',
              fontWeight: 700,
              fontSize: 14,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            📥 Import
            <input type="file" accept=".json" onChange={handleImport} style={{ display: 'none' }} />
          </label>
        </div>

        {/* ── Add New Plan ─────────────────────── */}
        <div
          className="animate-fadeInUp"
          style={{
            background: 'var(--bg-card)',
            border: `1px solid ${isAddPlanOpen ? 'rgba(139,92,246,0.3)' : 'rgba(255,255,255,0.06)'}`,
            borderRadius: 20,
            padding: 20,
            marginBottom: 28,
            boxShadow: '0 4px 24px rgba(0,0,0,0.35)',
            transition: 'border-color 0.2s',
          }}
        >
          {!isAddPlanOpen ? (
            <button
              onClick={() => setIsAddPlanOpen(true)}
              style={{
                width: '100%',
                background: 'rgba(139,92,246,0.08)',
                border: '2px dashed rgba(139,92,246,0.25)',
                borderRadius: 16,
                padding: '28px 20px',
                cursor: 'pointer',
                color: 'var(--text-muted)',
                fontSize: 14,
                fontWeight: 600,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = 'rgba(139,92,246,0.14)';
                (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(139,92,246,0.45)';
                (e.currentTarget as HTMLButtonElement).style.color = '#a78bfa';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = 'rgba(139,92,246,0.08)';
                (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(139,92,246,0.25)';
                (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)';
              }}
            >
              <span style={{ fontSize: 28 }}>＋</span>
              <span style={{ fontSize: 16, fontWeight: 700, color: 'inherit' }}>Add New Plan</span>
              <span style={{ fontSize: 12, opacity: 0.7 }}>Click to create a new bucket list plan</span>
            </button>
          ) : (
            <div className="animate-fadeIn" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h2 style={{ margin: '0 0 4px', fontSize: 18, fontWeight: 800, color: 'var(--text-primary)' }}>
                New Plan
              </h2>
              <input
                type="text"
                value={newPlanName}
                onChange={(e) => setNewPlanName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddPlan();
                  if (e.key === 'Escape') setIsAddPlanOpen(false);
                }}
                placeholder="Give your plan a name…"
                autoFocus
                style={{
                  background: 'var(--bg-input)',
                  border: '1.5px solid rgba(139,92,246,0.4)',
                  borderRadius: 14,
                  padding: '12px 16px',
                  color: 'var(--text-primary)',
                  fontSize: 15,
                  outline: 'none',
                  boxShadow: '0 0 0 3px rgba(139,92,246,0.1)',
                }}
              />
              <div style={{ display: 'flex', gap: 10 }}>
                <button
                  onClick={handleAddPlan}
                  disabled={!newPlanName.trim()}
                  style={{
                    flex: 1,
                    background: newPlanName.trim()
                      ? 'linear-gradient(135deg, #7c3aed, #8b5cf6)'
                      : 'rgba(255,255,255,0.05)',
                    border: 'none',
                    borderRadius: 14,
                    padding: '12px 0',
                    color: newPlanName.trim() ? '#fff' : 'var(--text-muted)',
                    fontWeight: 700,
                    fontSize: 14,
                    cursor: newPlanName.trim() ? 'pointer' : 'not-allowed',
                    boxShadow: newPlanName.trim() ? '0 0 18px rgba(124,58,237,0.45)' : 'none',
                    transition: 'all 0.2s',
                  }}
                >
                  Create Plan
                </button>
                <button
                  onClick={() => { setIsAddPlanOpen(false); setNewPlanName(''); }}
                  style={{
                    flex: 1,
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 14,
                    padding: '12px 0',
                    color: 'var(--text-secondary)',
                    fontWeight: 600,
                    fontSize: 14,
                    cursor: 'pointer',
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {/* ── Plans grid ───────────────────────── */}
        {bucketData.mainPlans.length === 0 ? (
          <div
            className="animate-fadeInUp"
            style={{
              textAlign: 'center',
              padding: '60px 32px',
              background: 'var(--bg-card)',
              border: '1px solid rgba(255,255,255,0.05)',
              borderRadius: 20,
            }}
          >
            <p style={{ fontSize: 48, margin: '0 0 16px' }}>🗺️</p>
            <p style={{ margin: '0 0 8px', fontSize: 20, fontWeight: 800, color: 'var(--text-primary)' }}>
              No plans yet
            </p>
            <p style={{ margin: 0, fontSize: 14, color: 'var(--text-muted)' }}>
              Add your first bucket list plan above to get started.
            </p>
          </div>
        ) : (
          <div className="stagger" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {bucketData.mainPlans.map((plan) => (
              <MainPlanCard
                key={plan.id}
                plan={plan}
                onUpdate={handleUpdatePlan}
                onDelete={() => handleDeletePlan(plan.id)}
              />
            ))}
          </div>
        )}

        {/* ── Footer ───────────────────────────── */}
        <div style={{ marginTop: 56, textAlign: 'center' }}>
          <p style={{ margin: 0, fontSize: 13, color: 'var(--text-muted)' }}>
            ✦ Data is automatically saved to your device · Export to back up
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
