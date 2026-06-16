// src/components/LocationPanel.js
import React, { useState } from 'react';
import { X, Star, ThumbsUp, AlertTriangle, CheckCircle, MessageSquare, Plus, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ReportForm from './ReportForm';

const STATUS_CONFIG = {
  accessible: { icon: <CheckCircle size={16} />, label: 'Accessible', class: 'status-accessible' },
  partial: { icon: <AlertTriangle size={16} />, label: 'Partial Access', class: 'status-partial' },
  not_accessible: { icon: <AlertTriangle size={16} />, label: 'Not Accessible', class: 'status-not_accessible' },
  unknown: { icon: <MessageSquare size={16} />, label: 'No Reports', class: 'status-unknown' }
};

export default function LocationPanel({ location, onClose }) {
  const { getStatusSummary, getAccessibilityScore } = useApp();
  const [showReportForm, setShowReportForm] = useState(false);
  const [expanded, setExpanded] = useState(null);

  const status = getStatusSummary(location.reports);
  const score = getAccessibilityScore(location.reports);
  const cfg = STATUS_CONFIG[status];

  return (
    <div style={{
      width: 360,
      background: 'var(--warm-white)',
      borderLeft: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      overflowY: 'auto',
      flexShrink: 0,
      animation: 'slideIn 0.25s ease-out'
    }}>
      <style>{`@keyframes slideIn { from { transform: translateX(20px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }`}</style>

      {/* Header */}
      <div style={{ background: 'var(--forest)', color: 'white', padding: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ flex: 1, paddingRight: 8 }}>
            <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.6, marginBottom: 4 }}>
              {location.type} · {location.city}
            </div>
            <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: '1.15rem', fontWeight: 700, lineHeight: 1.3 }}>{location.name}</h2>
          </div>
          <button onClick={onClose} style={{ color: 'white', opacity: 0.7, padding: 4, marginTop: -4, borderRadius: 6, transition: 'opacity 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.opacity = 1}
            onMouseLeave={e => e.currentTarget.style.opacity = 0.7}
          >
            <X size={20} />
          </button>
        </div>

        {/* Status & Score */}
        <div style={{ display: 'flex', gap: 10, marginTop: 14, alignItems: 'center' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 5,
            padding: '5px 12px', borderRadius: 20, fontSize: '0.78rem', fontWeight: 600,
            background: 'rgba(255,255,255,0.15)', color: 'white'
          }}>
            {cfg.icon} {cfg.label}
          </span>
          {score && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              {[1,2,3,4,5].map(s => (
                <Star key={s} size={14} fill={s <= Math.round(score) ? '#f5a623' : 'none'} color={s <= Math.round(score) ? '#f5a623' : 'rgba(255,255,255,0.4)'} />
              ))}
              <span style={{ fontSize: '0.8rem', marginLeft: 2 }}>{score}</span>
            </div>
          )}
        </div>

        {/* Summary bar */}
        {location.reports.length > 0 && (
          <div style={{ marginTop: 12, background: 'rgba(255,255,255,0.1)', borderRadius: 8, overflow: 'hidden', height: 6, display: 'flex' }}>
            {['accessible', 'partial', 'not_accessible'].map(s => {
              const count = location.reports.filter(r => r.status === s).length;
              const pct = (count / location.reports.length) * 100;
              const colors = { accessible: '#2ecc71', partial: '#f39c12', not_accessible: '#e74c3c' };
              return pct > 0 ? <div key={s} style={{ width: `${pct}%`, background: colors[s] }}></div> : null;
            })}
          </div>
        )}
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', borderBottom: '1px solid var(--border)' }}>
        {[
          { label: 'Total Reports', value: location.reports.length },
          { label: 'Avg Rating', value: score ? `${score}/5` : 'N/A' },
          { label: 'Last Update', value: location.reports.length ? location.reports[location.reports.length-1].date : 'N/A' }
        ].map(({ label, value }) => (
          <div key={label} style={{ padding: '12px 16px', textAlign: 'center', borderRight: '1px solid var(--border)' }}>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: '1.1rem', fontWeight: 700, color: 'var(--forest)' }}>{value}</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--ink-30)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Report button */}
      <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--border)' }}>
        <button
          onClick={() => setShowReportForm(!showReportForm)}
          style={{
            width: '100%', padding: '11px 16px',
            background: showReportForm ? 'var(--border)' : 'var(--forest)',
            color: showReportForm ? 'var(--ink)' : 'white',
            borderRadius: 10, fontWeight: 600, fontSize: '0.88rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            transition: 'all 0.2s'
          }}
        >
          <Plus size={16} strokeWidth={2.5} />
          {showReportForm ? 'Cancel Report' : 'Submit Accessibility Report'}
        </button>
      </div>

      {/* Report Form */}
      {showReportForm && (
        <div style={{ borderBottom: '1px solid var(--border)' }}>
          <ReportForm locationId={location.id} onSuccess={() => setShowReportForm(false)} />
        </div>
      )}

      {/* Reports List */}
      <div style={{ padding: '1.25rem', flex: 1 }}>
        <h3 style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-60)', marginBottom: 12 }}>
          Community Reports ({location.reports.length})
        </h3>
        {location.reports.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--ink-30)' }}>
            <MessageSquare size={32} style={{ opacity: 0.3, marginBottom: 8 }} />
            <p style={{ fontSize: '0.85rem' }}>No reports yet.<br/>Be the first to report!</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[...location.reports].reverse().map((report, i) => {
              const rCfg = STATUS_CONFIG[report.status];
              return (
                <div key={report.id} style={{
                  background: 'white', border: '1px solid var(--border)',
                  borderRadius: 12, overflow: 'hidden'
                }}>
                  <div style={{ padding: '12px 14px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{report.userName}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--ink-30)' }}>{report.date}</div>
                      </div>
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: 4,
                        fontSize: '0.72rem', fontWeight: 600, padding: '3px 8px', borderRadius: 10
                      }} className={rCfg.class}>
                        {rCfg.icon} {rCfg.label}
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: 2, marginBottom: 8 }}>
                      {[1,2,3,4,5].map(s => (
                        <Star key={s} size={12} fill={s <= report.rating ? '#f5a623' : 'none'} color={s <= report.rating ? '#f5a623' : '#ddd'} />
                      ))}
                    </div>
                    {report.comment && (
                      <p style={{ fontSize: '0.83rem', color: 'var(--ink-60)', lineHeight: 1.5 }}>{report.comment}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
