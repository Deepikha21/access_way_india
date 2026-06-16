// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Load Leaflet from CDN
const leafletScript = document.createElement('script');
leafletScript.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
leafletScript.onload = () => {
  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(<React.StrictMode><App /></React.StrictMode>);
};
document.head.appendChild(leafletScript);
