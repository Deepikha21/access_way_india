// src/utils/helpers.js

/**
 * Calculate the aggregate accessibility score from an array of reports.
 * Returns a rounded average of ratings, or null if no reports.
 */
export function getAccessibilityScore(reports) {
  if (!reports || reports.length === 0) return null;
  const avg = reports.reduce((sum, r) => sum + r.rating, 0) / reports.length;
  return Math.round(avg * 10) / 10;
}

/**
 * Determine overall accessibility status from community reports.
 * Uses a majority-vote approach across all report statuses.
 */
export function getStatusSummary(reports) {
  if (!reports || reports.length === 0) return 'unknown';
  const counts = { accessible: 0, partial: 0, not_accessible: 0 };
  reports.forEach((r) => {
    if (counts[r.status] !== undefined) counts[r.status]++;
  });
  const max = Math.max(...Object.values(counts));
  if (max === 0) return 'unknown';
  return Object.keys(counts).find((k) => counts[k] === max) || 'unknown';
}

/**
 * Format a date string to a readable format.
 * @param {string} dateStr - ISO date string e.g. "2024-01-15"
 */
export function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

/**
 * Generate a simple unique ID string.
 */
export function generateId(prefix = 'id') {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * Calculate distance in km between two lat/lng points (Haversine formula).
 */
export function getDistanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/**
 * Return a colour hex string based on accessibility status.
 */
export const STATUS_COLORS = {
  accessible: '#2ecc71',
  partial: '#f39c12',
  not_accessible: '#e74c3c',
  unknown: '#95a5a6',
};

/**
 * Transport type display labels and symbols.
 */
export const TYPE_META = {
  metro: { label: 'Metro', symbol: 'M' },
  bus: { label: 'Bus Stop', symbol: 'B' },
  railway: { label: 'Railway', symbol: 'R' },
};
