// src/utils/constants.js

export const INDIAN_CITIES = [
  'Chennai',
  'Bengaluru',
  'Coimbatore',
  'Mumbai',
  'Delhi',
  'Hyderabad',
  'Pune',
  'Kolkata',
  'Ahmedabad',
  'Jaipur',
  'Surat',
  'Lucknow',
  'Nagpur',
  'Kochi',
];

export const TRANSPORT_TYPES = [
  { value: 'metro', label: 'Metro Station' },
  { value: 'bus', label: 'Bus Stop / Terminus' },
  { value: 'railway', label: 'Railway Station' },
];

export const ACCESSIBILITY_STATUSES = [
  {
    value: 'accessible',
    label: 'Accessible',
    description: 'Ramps, lifts, and facilities are working and usable',
    color: '#2ecc71',
    bg: '#c8e6c9',
  },
  {
    value: 'partial',
    label: 'Partial Access',
    description: 'Some facilities available but not fully functional',
    color: '#e67e22',
    bg: '#fde8b7',
  },
  {
    value: 'not_accessible',
    label: 'Not Accessible',
    description: 'No ramps, broken lifts, or major barriers present',
    color: '#c0392b',
    bg: '#fadbd8',
  },
];

export const RATING_LABELS = {
  1: 'Very Poor',
  2: 'Poor',
  3: 'Fair',
  4: 'Good',
  5: 'Excellent',
};

export const MAP_CONFIG = {
  defaultCenter: [13.0827, 80.2707], // Chennai
  defaultZoom: 11,
  tileUrl: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
  tileAttribution: '© OpenStreetMap contributors © CARTO',
};

export const STORAGE_KEYS = {
  LOCATIONS: 'accessmap_locations',
  USER_PREFS: 'accessmap_user_prefs',
};
