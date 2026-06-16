// src/components/FilterPanel.js
import React from 'react';
import { Search, Filter, Train, Bus, Building } from 'lucide-react';
import { useApp } from '../context/AppContext';

const TYPE_ICONS = {
  metro: <Train size={14} />,
  bus: <Bus size={14} />,
  railway: <Building size={14} />
};

const TYPE_LABELS = { metro: 'Metro', bus: 'Bus Stop', railway: 'Railway' };

export default function FilterPanel() {
  const { searchQuery, setSearchQuery, filterCity, setFilterCity, filterType, setFilterType, cities, types, filteredLocations, getStatusSummary, getAccessibilityScore } = useApp();

  const stats = {
    accessible: filteredLocations.filter(l => getStatusSummary(l.reports) === 'accessible').length,
    partial: filteredLocations.filter(l => getStatusSummary(l.reports) === 'partial').length,
    not_accessible: filteredLocations.filter(l => getStatusSummary(l.reports) === 'not_accessible').length,
    unknown: filteredLocations.filter(l => getStatusSummary(l.reports) === 'unknown').length,
  };

  return (
    <aside style={{
      background: 'var(--warm-white)',
      borderRight: '1px solid var(--border)',
      width: 280,
      overflowY: 'auto',
      padding: '1.25rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '1.25rem',
      flexShrink: 0
    }}>
      {/* Search */}
      <div>
        <label style={{ fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-60)', display: 'block', marginBottom: 8 }}>Search</label>
        <div style={{ position: 'relative' }}>
          <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-30)' }} />
          <input
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Station, stop, city..."
            style={{
              width: '100%', padding: '9px 9px 9px 32px',
              border: '1.5px solid var(--border)', borderRadius: 8,
              fontSize: '0.85rem', background: 'white', outline: 'none',
              transition: 'border-color 0.2s'
            }}
            onFocus={e => e.target.style.borderColor = 'var(--forest)'}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          />
        </div>
      </div>

      {/* City Filter */}
      <div>
        <label style={{ fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-60)', display: 'block', marginBottom: 8 }}>City</label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {cities.map(city => (
            <button
              key={city}
              onClick={() => setFilterCity(city)}
              style={{
                padding: '5px 12px', borderRadius: 20, fontSize: '0.78rem', fontWeight: 500,
                border: '1.5px solid',
                borderColor: filterCity === city ? 'var(--forest)' : 'var(--border)',
                background: filterCity === city ? 'var(--forest)' : 'white',
                color: filterCity === city ? 'white' : 'var(--ink-60)',
                transition: 'all 0.15s'
              }}
            >{city}</button>
          ))}
        </div>
      </div>

      {/* Type Filter */}
      <div>
        <label style={{ fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-60)', display: 'block', marginBottom: 8 }}>Transport Type</label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {types.map(type => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '8px 12px', borderRadius: 8, fontSize: '0.83rem',
                border: '1.5px solid',
                borderColor: filterType === type ? 'var(--forest)' : 'var(--border)',
                background: filterType === type ? 'var(--mint)' : 'white',
                color: filterType === type ? 'var(--forest)' : 'var(--ink-60)',
                fontWeight: filterType === type ? 600 : 400,
                transition: 'all 0.15s', textAlign: 'left'
              }}
            >
              {type !== 'All' ? TYPE_ICONS[type] : <Filter size={14} />}
              {type === 'All' ? 'All Types' : TYPE_LABELS[type]}
            </button>
          ))}
        </div>
      </div>

      {/* Accessibility Stats */}
      <div style={{ background: 'var(--cream)', borderRadius: 12, padding: '1rem', border: '1px solid var(--border)' }}>
        <div style={{ fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-60)', marginBottom: 10 }}>
          {filteredLocations.length} Locations Found
        </div>
        <StatRow label="Accessible" value={stats.accessible} color="var(--forest)" bg="var(--mint)" />
        <StatRow label="Partial Access" value={stats.partial} color="#7d5a00" bg="var(--amber-light)" />
        <StatRow label="Not Accessible" value={stats.not_accessible} color="var(--red)" bg="var(--red-light)" />
        <StatRow label="No Reports Yet" value={stats.unknown} color="var(--ink-30)" bg="#eee" />
      </div>

      {/* Legend */}
      <div>
        <div style={{ fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--ink-60)', marginBottom: 8 }}>Map Legend</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {[['#2ecc71', 'Fully Accessible'], ['#f39c12', 'Partial Access'], ['#e74c3c', 'Not Accessible'], ['#95a5a6', 'Unknown']].map(([color, label]) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.8rem' }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: color, flexShrink: 0 }}></div>
              <span style={{ color: 'var(--ink-60)' }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

function StatRow({ label, value, color, bg }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
      <span style={{ fontSize: '0.8rem', color: 'var(--ink-60)' }}>{label}</span>
      <span style={{ background: bg, color, fontWeight: 700, fontSize: '0.78rem', padding: '2px 8px', borderRadius: 10 }}>{value}</span>
    </div>
  );
}
