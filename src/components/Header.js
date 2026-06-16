// src/components/Header.js
import React, { useState } from 'react';
import { MapPin, Menu, X, Plus, BarChart2, Map } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Header({ activePage, setActivePage, onAddLocation }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { filteredLocations, getAccessibilityScore, getStatusSummary } = useApp();

  const accessibleCount = filteredLocations.filter(l => getStatusSummary(l.reports) === 'accessible').length;

  return (
    <header style={{
      background: 'var(--forest)',
      color: 'white',
      padding: '0 1.5rem',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      boxShadow: '0 2px 16px rgba(0,0,0,0.2)'
    }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={() => setActivePage('map')}>
          <div style={{ background: 'var(--amber)', borderRadius: 8, padding: '6px 8px', display: 'flex', alignItems: 'center' }}>
            <MapPin size={18} color="var(--forest)" strokeWidth={2.5} />
          </div>
          <div>
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: '1.2rem', fontWeight: 700, lineHeight: 1.1 }}>AccessMap</div>
            <div style={{ fontSize: '0.65rem', opacity: 0.7, letterSpacing: '0.08em', textTransform: 'uppercase' }}>India</div>
          </div>
        </div>

        {/* Nav - Desktop */}
        <nav style={{ display: 'flex', gap: 4, alignItems: 'center' }} className="desktop-nav">
          <NavBtn icon={<Map size={16}/>} label="Map" active={activePage === 'map'} onClick={() => setActivePage('map')} />
          <NavBtn icon={<BarChart2 size={16}/>} label="Dashboard" active={activePage === 'dashboard'} onClick={() => setActivePage('dashboard')} />
          <button
            onClick={onAddLocation}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              background: 'var(--amber)', color: 'var(--forest)',
              padding: '8px 16px', borderRadius: 8,
              fontWeight: 600, fontSize: '0.85rem',
              marginLeft: 8, transition: 'opacity 0.2s'
            }}
            onMouseEnter={e => e.target.style.opacity = 0.85}
            onMouseLeave={e => e.target.style.opacity = 1}
          >
            <Plus size={16} strokeWidth={2.5} />
            Add Location
          </button>
        </nav>

        {/* Stats pill */}
        <div style={{
          background: 'rgba(255,255,255,0.1)',
          borderRadius: 20, padding: '4px 12px',
          fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: 6
        }}>
          <span style={{ background: '#4caf50', borderRadius: '50%', width: 8, height: 8, display: 'inline-block' }}></span>
          <span>{accessibleCount} accessible of {filteredLocations.length}</span>
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) { .desktop-nav { display: none !important; } }
      `}</style>
    </header>
  );
}

function NavBtn({ icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: 6,
        padding: '8px 14px', borderRadius: 8,
        background: active ? 'rgba(255,255,255,0.15)' : 'transparent',
        color: 'white', fontSize: '0.85rem', fontWeight: 500,
        transition: 'background 0.2s'
      }}
    >
      {icon} {label}
    </button>
  );
}
