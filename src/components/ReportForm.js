// src/components/ReportForm.js
import React, { useState } from 'react';
import { CheckCircle, AlertTriangle, XCircle, Star, Upload, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';

const STATUS_OPTIONS = [
  { value: 'accessible', label: 'Accessible', icon: <CheckCircle size={16} />, color: 'var(--forest)', bg: 'var(--mint)' },
  { value: 'partial', label: 'Partial', icon: <AlertTriangle size={16} />, color: '#7d5a00', bg: 'var(--amber-light)' },
  { value: 'not_accessible', label: 'Not Accessible', icon: <XCircle size={16} />, color: 'var(--red)', bg: 'var(--red-light)' },
];

export default function ReportForm({ locationId, onSuccess }) {
  const { addReport } = useApp();
  const [status, setStatus] = useState('');
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [imageNames, setImageNames] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setImageNames(prev => [...prev, ...files.map(f => f.name)]);
  };

  const handleSubmit = () => {
    if (!status) { setError('Please select an accessibility status.'); return; }
    if (!rating) { setError('Please provide a rating.'); return; }
    setError('');

    addReport(locationId, { status, rating, comment, images: imageNames });
    setSubmitted(true);
    setTimeout(() => { onSuccess(); }, 2000);
  };

  if (submitted) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <CheckCircle size={40} color="var(--forest)" style={{ marginBottom: 12 }} />
        <div style={{ fontFamily: 'Fraunces, serif', fontSize: '1.1rem', fontWeight: 600, marginBottom: 4 }}>Thank you!</div>
        <p style={{ fontSize: '0.83rem', color: 'var(--ink-60)' }}>Your report helps the community.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '1.25rem', background: '#f0f7f4' }}>
      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--forest)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        New Accessibility Report
      </div>

      {/* Status selection */}
      <div style={{ marginBottom: 14 }}>
        <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--ink-60)', display: 'block', marginBottom: 6 }}>Accessibility Status *</label>
        <div style={{ display: 'flex', gap: 6 }}>
          {STATUS_OPTIONS.map(opt => (
            <button
              key={opt.value}
              onClick={() => setStatus(opt.value)}
              style={{
                flex: 1, padding: '8px 4px',
                border: '2px solid',
                borderColor: status === opt.value ? opt.color : 'var(--border)',
                background: status === opt.value ? opt.bg : 'white',
                borderRadius: 8, fontSize: '0.7rem', fontWeight: 600,
                color: status === opt.value ? opt.color : 'var(--ink-60)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                transition: 'all 0.15s'
              }}
            >
              {opt.icon} {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div style={{ marginBottom: 14 }}>
        <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--ink-60)', display: 'block', marginBottom: 6 }}>Rating *</label>
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          {[1,2,3,4,5].map(s => (
            <button
              key={s}
              onMouseEnter={() => setHoverRating(s)}
              onMouseLeave={() => setHoverRating(0)}
              onClick={() => setRating(s)}
              style={{ padding: 2 }}
            >
              <Star size={24} fill={s <= (hoverRating || rating) ? '#f5a623' : 'none'} color={s <= (hoverRating || rating) ? '#f5a623' : '#ccc'} />
            </button>
          ))}
          {rating > 0 && <span style={{ fontSize: '0.8rem', color: 'var(--ink-60)', marginLeft: 4 }}>{['', 'Very Poor', 'Poor', 'Fair', 'Good', 'Excellent'][rating]}</span>}
        </div>
      </div>

      {/* Comment */}
      <div style={{ marginBottom: 14 }}>
        <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--ink-60)', display: 'block', marginBottom: 6 }}>Comments</label>
        <textarea
          value={comment}
          onChange={e => setComment(e.target.value)}
          placeholder="Describe what you observed — ramps, lifts, footpaths, signage..."
          rows={3}
          style={{
            width: '100%', padding: '10px 12px',
            border: '1.5px solid var(--border)', borderRadius: 8,
            fontSize: '0.83rem', resize: 'vertical', outline: 'none',
            background: 'white', transition: 'border-color 0.2s', lineHeight: 1.5
          }}
          onFocus={e => e.target.style.borderColor = 'var(--forest)'}
          onBlur={e => e.target.style.borderColor = 'var(--border)'}
        />
      </div>

      {/* Image upload */}
      <div style={{ marginBottom: 14 }}>
        <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--ink-60)', display: 'block', marginBottom: 6 }}>Upload Photos</label>
        <label style={{
          display: 'flex', alignItems: 'center', gap: 8, padding: '9px 12px',
          border: '1.5px dashed var(--border)', borderRadius: 8,
          cursor: 'pointer', background: 'white', fontSize: '0.8rem', color: 'var(--ink-60)'
        }}>
          <Upload size={14} />
          Choose images (optional)
          <input type="file" accept="image/*" multiple onChange={handleImageUpload} style={{ display: 'none' }} />
        </label>
        {imageNames.length > 0 && (
          <div style={{ marginTop: 6, fontSize: '0.75rem', color: 'var(--forest)' }}>
            {imageNames.length} photo(s) attached: {imageNames.join(', ')}
          </div>
        )}
      </div>

      {error && <div style={{ fontSize: '0.78rem', color: 'var(--red)', marginBottom: 10 }}>⚠ {error}</div>}

      <button
        onClick={handleSubmit}
        style={{
          width: '100%', padding: '11px 16px',
          background: 'var(--forest)', color: 'white',
          borderRadius: 10, fontWeight: 600, fontSize: '0.88rem',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          transition: 'opacity 0.2s'
        }}
        onMouseEnter={e => e.currentTarget.style.opacity = 0.85}
        onMouseLeave={e => e.currentTarget.style.opacity = 1}
      >
        <Send size={16} /> Submit Report
      </button>
    </div>
  );
}
