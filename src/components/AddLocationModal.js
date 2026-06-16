// src/components/AddLocationModal.js
import React, { useState } from 'react';
import { X, MapPin, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';

const CITIES = ['Chennai', 'Bengaluru', 'Coimbatore', 'Mumbai', 'Delhi', 'Hyderabad', 'Pune', 'Kolkata'];
const TYPES = ['metro', 'bus', 'railway'];

export default function AddLocationModal({ onClose }) {
  const { addLocation } = useApp();
  const [form, setForm] = useState({ name: '', city: '', type: 'bus', lat: '', lng: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Location name is required';
    if (!form.city) errs.city = 'City is required';
    if (!form.lat || isNaN(form.lat)) errs.lat = 'Valid latitude required';
    if (!form.lng || isNaN(form.lng)) errs.lng = 'Valid longitude required';
    return errs;
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    addLocation({ ...form, lat: parseFloat(form.lat), lng: parseFloat(form.lng) });
    setSubmitted(true);
    setTimeout(onClose, 2200);
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(15,20,30,0.5)',
      zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center',
      backdropFilter: 'blur(4px)', padding: '1rem'
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{
        background: 'var(--warm-white)', borderRadius: 20, width: '100%', maxWidth: 480,
        boxShadow: '0 20px 60px rgba(0,0,0,0.25)', overflow: 'hidden',
        animation: 'modalIn 0.2s ease-out'
      }}>
        <style>{`@keyframes modalIn { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }`}</style>

        {/* Modal header */}
        <div style={{ background: 'var(--forest)', color: 'white', padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <MapPin size={20} />
            <div>
              <div style={{ fontFamily: 'Fraunces, serif', fontSize: '1.1rem', fontWeight: 700 }}>Add New Location</div>
              <div style={{ fontSize: '0.72rem', opacity: 0.6 }}>Help expand the accessibility map</div>
            </div>
          </div>
          <button onClick={onClose} style={{ color: 'white', opacity: 0.7 }}><X size={20} /></button>
        </div>

        {submitted ? (
          <div style={{ padding: '3rem', textAlign: 'center' }}>
            <MapPin size={40} color="var(--forest)" style={{ marginBottom: 12 }} />
            <div style={{ fontFamily: 'Fraunces, serif', fontSize: '1.2rem', fontWeight: 600, marginBottom: 6 }}>Location Added!</div>
            <p style={{ color: 'var(--ink-60)', fontSize: '0.85rem' }}>Thank you for expanding the map for the community.</p>
          </div>
        ) : (
          <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Field label="Location Name *" error={errors.name}>
              <input
                value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                placeholder="e.g. Anna Nagar Metro Station"
                style={inputStyle(errors.name)}
              />
            </Field>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <Field label="City *" error={errors.city}>
                <select value={form.city} onChange={e => setForm(p => ({ ...p, city: e.target.value }))} style={inputStyle(errors.city)}>
                  <option value="">Select city</option>
                  {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </Field>
              <Field label="Transport Type">
                <select value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))} style={inputStyle()}>
                  {TYPES.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
                </select>
              </Field>
            </div>

            <div style={{ background: 'var(--blue-light)', borderRadius: 10, padding: '10px 14px', fontSize: '0.78rem', color: '#1a5fa8' }}>
              💡 To get coordinates: right-click any location on Google Maps → "What's here?" to see lat/lng.
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <Field label="Latitude *" error={errors.lat}>
                <input value={form.lat} onChange={e => setForm(p => ({ ...p, lat: e.target.value }))} placeholder="e.g. 13.0827" style={inputStyle(errors.lat)} />
              </Field>
              <Field label="Longitude *" error={errors.lng}>
                <input value={form.lng} onChange={e => setForm(p => ({ ...p, lng: e.target.value }))} placeholder="e.g. 80.2707" style={inputStyle(errors.lng)} />
              </Field>
            </div>

            <button onClick={handleSubmit} style={{
              padding: '12px 20px', background: 'var(--forest)', color: 'white',
              borderRadius: 10, fontWeight: 600, fontSize: '0.9rem',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8
            }}>
              <Send size={16} /> Add to Map
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <div>
      <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--ink-60)', display: 'block', marginBottom: 5 }}>{label}</label>
      {children}
      {error && <div style={{ fontSize: '0.72rem', color: 'var(--red)', marginTop: 3 }}>{error}</div>}
    </div>
  );
}

const inputStyle = (error) => ({
  width: '100%', padding: '9px 12px',
  border: `1.5px solid ${error ? 'var(--red)' : 'var(--border)'}`,
  borderRadius: 8, fontSize: '0.85rem', outline: 'none',
  background: 'white', appearance: 'auto'
});
