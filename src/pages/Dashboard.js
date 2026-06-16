// src/pages/Dashboard.js
import React from 'react';
import { BarChart2, TrendingUp, MapPin, Users, AlertTriangle, CheckCircle, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';

const TYPE_LABELS = { metro: 'Metro', bus: 'Bus Stop', railway: 'Railway' };

export default function Dashboard() {
  const { locations, getStatusSummary, getAccessibilityScore } = useApp();

  const totalReports = locations.reduce((sum, l) => sum + l.reports.length, 0);
  const accessible = locations.filter(l => getStatusSummary(l.reports) === 'accessible').length;
  const notAccessible = locations.filter(l => getStatusSummary(l.reports) === 'not_accessible').length;
  const partial = locations.filter(l => getStatusSummary(l.reports) === 'partial').length;
  const accessibilityRate = locations.length ? Math.round((accessible / locations.length) * 100) : 0;

  // City breakdown
  const cityData = {};
  locations.forEach(l => {
    if (!cityData[l.city]) cityData[l.city] = { total: 0, accessible: 0, reports: 0 };
    cityData[l.city].total++;
    cityData[l.city].reports += l.reports.length;
    if (getStatusSummary(l.reports) === 'accessible') cityData[l.city].accessible++;
  });

  // Top rated locations
  const topRated = [...locations]
    .filter(l => l.reports.length > 0)
    .sort((a, b) => (getAccessibilityScore(b.reports) || 0) - (getAccessibilityScore(a.reports) || 0))
    .slice(0, 5);

  // Worst locations
  const worstRated = [...locations]
    .filter(l => l.reports.length > 0)
    .sort((a, b) => (getAccessibilityScore(a.reports) || 0) - (getAccessibilityScore(b.reports) || 0))
    .slice(0, 5);

  return (
    <div style={{ overflowY: 'auto', flex: 1 }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '2rem 1.5rem' }}>
        
        {/* Page title */}
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem', fontFamily: 'Fraunces, serif', color: 'var(--forest)', marginBottom: 6 }}>
            Accessibility Dashboard
          </h1>
          <p style={{ color: 'var(--ink-60)', fontSize: '0.9rem' }}>Community-driven insights across Indian public transport</p>
        </div>

        {/* KPI Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: '2rem' }}>
          <KPICard icon={<MapPin size={20} />} value={locations.length} label="Total Locations" color="var(--forest)" bg="var(--mint)" />
          <KPICard icon={<Users size={20} />} value={totalReports} label="Community Reports" color="var(--blue)" bg="var(--blue-light)" />
          <KPICard icon={<CheckCircle size={20} />} value={`${accessibilityRate}%`} label="Accessibility Rate" color="var(--forest)" bg="var(--mint)" />
          <KPICard icon={<AlertTriangle size={20} />} value={notAccessible} label="Inaccessible Spots" color="var(--red)" bg="var(--red-light)" />
        </div>

        {/* Status distribution */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: '2rem' }}>
          
          {/* Donut chart (CSS) */}
          <div style={{ background: 'white', borderRadius: 16, padding: '1.5rem', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: '1rem', marginBottom: '1.25rem', color: 'var(--ink)' }}>
              Status Distribution
            </h3>
            <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
              <DonutChart accessible={accessible} partial={partial} notAccessible={notAccessible} total={locations.length} />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <LegendItem color="#2ecc71" label="Accessible" value={accessible} total={locations.length} />
                <LegendItem color="#f39c12" label="Partial" value={partial} total={locations.length} />
                <LegendItem color="#e74c3c" label="Not Accessible" value={notAccessible} total={locations.length} />
                <LegendItem color="#95a5a6" label="Unknown" value={locations.length - accessible - partial - notAccessible} total={locations.length} />
              </div>
            </div>
          </div>

          {/* City breakdown */}
          <div style={{ background: 'white', borderRadius: 16, padding: '1.5rem', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: '1rem', marginBottom: '1.25rem' }}>City Breakdown</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {Object.entries(cityData).map(([city, data]) => {
                const rate = Math.round((data.accessible / data.total) * 100);
                return (
                  <div key={city}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{city}</span>
                      <span style={{ fontSize: '0.78rem', color: 'var(--ink-60)' }}>{data.accessible}/{data.total} accessible</span>
                    </div>
                    <div style={{ background: '#f0f0f0', borderRadius: 4, height: 8, overflow: 'hidden' }}>
                      <div style={{ width: `${rate}%`, height: '100%', background: rate > 60 ? 'var(--forest)' : rate > 30 ? '#f39c12' : '#e74c3c', borderRadius: 4, transition: 'width 0.5s ease' }}></div>
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--ink-30)', marginTop: 2 }}>{data.reports} reports</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Top & Worst lists */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: '2rem' }}>
          <LocationList title="✅ Most Accessible" locations={topRated} getScore={getAccessibilityScore} color="var(--forest)" />
          <LocationList title="⚠️ Needs Attention" locations={worstRated} getScore={getAccessibilityScore} color="var(--red)" />
        </div>

        {/* Call to action */}
        <div style={{
          background: 'linear-gradient(135deg, var(--forest) 0%, var(--forest-light) 100%)',
          color: 'white', borderRadius: 20, padding: '2rem',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 16
        }}>
          <div>
            <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: '1.3rem', marginBottom: 6 }}>Help grow the map!</h3>
            <p style={{ opacity: 0.8, fontSize: '0.88rem' }}>Every report makes travel safer for someone with a disability.</p>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <StatPill value={totalReports} label="Reports submitted" />
            <StatPill value={locations.length} label="Locations mapped" />
          </div>
        </div>
      </div>
    </div>
  );
}

function KPICard({ icon, value, label, color, bg }) {
  return (
    <div style={{ background: 'white', borderRadius: 14, padding: '1.25rem', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
        <div style={{ background: bg, color, padding: 8, borderRadius: 10 }}>{icon}</div>
      </div>
      <div style={{ fontFamily: 'Fraunces, serif', fontSize: '1.8rem', fontWeight: 700, color: 'var(--ink)', lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: '0.78rem', color: 'var(--ink-60)', marginTop: 4 }}>{label}</div>
    </div>
  );
}

function DonutChart({ accessible, partial, notAccessible, total }) {
  const unknown = total - accessible - partial - notAccessible;
  const size = 100, cx = 50, cy = 50, r = 35, stroke = 14;
  const circ = 2 * Math.PI * r;
  const segments = [
    { value: accessible, color: '#2ecc71' },
    { value: partial, color: '#f39c12' },
    { value: notAccessible, color: '#e74c3c' },
    { value: unknown, color: '#95a5a6' }
  ];

  let offset = 0;
  return (
    <svg width={size} height={size} style={{ flexShrink: 0 }}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#f0f0f0" strokeWidth={stroke} />
      {segments.map((seg, i) => {
        const dash = (seg.value / total) * circ;
        const gap = circ - dash;
        const el = (
          <circle key={i} cx={cx} cy={cy} r={r} fill="none"
            stroke={seg.color} strokeWidth={stroke}
            strokeDasharray={`${dash} ${gap}`}
            strokeDashoffset={-offset}
            transform={`rotate(-90 ${cx} ${cy})`}
          />
        );
        offset += dash;
        return el;
      })}
      <text x={cx} y={cy - 4} textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--ink)">{Math.round((accessible/total)*100)}%</text>
      <text x={cx} y={cy + 12} textAnchor="middle" fontSize="8" fill="var(--ink-60)">accessible</text>
    </svg>
  );
}

function LegendItem({ color, label, value, total }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ width: 10, height: 10, borderRadius: 2, background: color, flexShrink: 0 }}></div>
      <span style={{ fontSize: '0.8rem', flex: 1 }}>{label}</span>
      <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--ink)' }}>{value}</span>
    </div>
  );
}

function LocationList({ title, locations, getScore, color }) {
  return (
    <div style={{ background: 'white', borderRadius: 16, padding: '1.5rem', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
      <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: '1rem', marginBottom: '1rem' }}>{title}</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {locations.map((loc, i) => {
          const score = getScore(loc.reports);
          return (
            <div key={loc.id} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--cream)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 700, color: 'var(--ink-60)', flexShrink: 0 }}>{i+1}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '0.83rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{loc.name}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--ink-30)' }}>{loc.city}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 2, flexShrink: 0 }}>
                <Star size={12} fill="#f5a623" color="#f5a623" />
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color }}>{score}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StatPill({ value, label }) {
  return (
    <div style={{ textAlign: 'center', background: 'rgba(255,255,255,0.12)', borderRadius: 12, padding: '12px 20px' }}>
      <div style={{ fontFamily: 'Fraunces, serif', fontSize: '1.5rem', fontWeight: 700 }}>{value}</div>
      <div style={{ fontSize: '0.72rem', opacity: 0.7, marginTop: 2 }}>{label}</div>
    </div>
  );
}
