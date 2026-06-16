// src/components/MapView.js
import React, { useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';

const STATUS_COLORS = {
  accessible: '#2ecc71',
  partial: '#f39c12',
  not_accessible: '#e74c3c',
  unknown: '#95a5a6'
};

const TYPE_SYMBOLS = { metro: 'M', bus: 'B', railway: 'R' };

export default function MapView({ onSelectLocation }) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markersRef = useRef([]);
  const { filteredLocations, getStatusSummary, getAccessibilityScore, selectedLocation } = useApp();

  useEffect(() => {
    if (mapInstance.current) return;

    const L = window.L;
    if (!L) { setTimeout(() => {}, 500); return; }

    const map = L.map(mapRef.current, {
      center: [13.0827, 80.2707],
      zoom: 11,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '© OpenStreetMap contributors © CARTO',
      maxZoom: 19
    }).addTo(map);

    mapInstance.current = map;
  }, []);

  useEffect(() => {
    const L = window.L;
    const map = mapInstance.current;
    if (!L || !map) return;

    // Clear old markers
    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];

    filteredLocations.forEach(location => {
      const status = getStatusSummary(location.reports);
      const score = getAccessibilityScore(location.reports);
      const color = STATUS_COLORS[status] || STATUS_COLORS.unknown;
      const symbol = TYPE_SYMBOLS[location.type] || '?';

      const icon = L.divIcon({
        className: '',
        html: `
          <div style="
            width: 36px; height: 36px; border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            background: ${color}; border: 3px solid white;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
            display: flex; align-items: center; justify-content: center;
          ">
            <span style="transform: rotate(45deg); color: white; font-weight: 700; font-size: 11px; font-family: DM Sans, sans-serif;">${symbol}</span>
          </div>
        `,
        iconSize: [36, 36],
        iconAnchor: [18, 36],
        popupAnchor: [0, -38]
      });

      const statusLabel = { accessible: '✅ Accessible', partial: '⚠️ Partial', not_accessible: '❌ Not Accessible', unknown: '❓ Unknown' };
      const reportCount = location.reports.length;

      const popup = L.popup({ maxWidth: 260 }).setContent(`
        <div style="font-family: DM Sans, sans-serif; padding: 4px;">
          <h3 style="font-family: Fraunces, serif; margin: 0 0 4px; font-size: 0.95rem; color: #1a1a2e;">${location.name}</h3>
          <div style="font-size: 0.75rem; color: #9a9ab0; margin-bottom: 8px;">${location.city} · ${location.type}</div>
          <div style="display: flex; gap: 8px; align-items: center; margin-bottom: 8px;">
            <span style="background: ${color}22; color: ${color}; padding: 2px 8px; border-radius: 10px; font-size: 0.75rem; font-weight: 600;">${statusLabel[status]}</span>
            ${score ? `<span style="font-size: 0.8rem; color: #f5a623; font-weight: 600;">★ ${score}</span>` : ''}
          </div>
          <div style="font-size: 0.75rem; color: #4a4a6a; margin-bottom: 10px;">${reportCount} community report${reportCount !== 1 ? 's' : ''}</div>
          <button onclick="window.__selectLocation('${location.id}')" style="
            width: 100%; padding: 7px; background: #0f4c35; color: white;
            border: none; border-radius: 6px; font-size: 0.8rem; cursor: pointer;
            font-family: DM Sans, sans-serif; font-weight: 500;
          ">View Details & Report →</button>
        </div>
      `);

      const marker = L.marker([location.lat, location.lng], { icon }).bindPopup(popup);
      marker.addTo(map);
      markersRef.current.push(marker);
    });

    // Expose select handler globally for popup button
    window.__selectLocation = (id) => {
      const loc = filteredLocations.find(l => l.id === id);
      if (loc) onSelectLocation(loc);
    };
  }, [filteredLocations]);

  useEffect(() => {
    const map = mapInstance.current;
    if (!map || !selectedLocation) return;
    map.flyTo([selectedLocation.lat, selectedLocation.lng], 15, { duration: 1.2 });
  }, [selectedLocation]);

  return (
    <div style={{ flex: 1, position: 'relative' }}>
      <div ref={mapRef} style={{ width: '100%', height: '100%' }} />
      <div style={{
        position: 'absolute', top: 12, right: 12, zIndex: 800,
        background: 'white', borderRadius: 10, padding: '8px 12px',
        boxShadow: '0 2px 12px rgba(0,0,0,0.15)',
        fontSize: '0.75rem', color: 'var(--ink-60)'
      }}>
        <strong style={{ color: 'var(--forest)' }}>M</strong> Metro &nbsp;
        <strong style={{ color: 'var(--forest)' }}>B</strong> Bus &nbsp;
        <strong style={{ color: 'var(--forest)' }}>R</strong> Railway
      </div>
    </div>
  );
}
