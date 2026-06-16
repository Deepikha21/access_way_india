// src/pages/MapPage.js
import React, { useState } from 'react';
import FilterPanel from '../components/FilterPanel';
import MapView from '../components/MapView';
import LocationPanel from '../components/LocationPanel';
import { useApp } from '../context/AppContext';

export default function MapPage() {
  const { setSelectedLocation } = useApp();
  const [detailLocation, setDetailLocation] = useState(null);

  const handleSelectLocation = (loc) => {
    setDetailLocation(loc);
    setSelectedLocation(loc);
  };

  return (
    <div style={{ display: 'flex', flex: 1, overflow: 'hidden', height: 'calc(100vh - 64px)' }}>
      <FilterPanel />
      <MapView onSelectLocation={handleSelectLocation} />
      {detailLocation && (
        <LocationPanel
          location={detailLocation}
          onClose={() => { setDetailLocation(null); setSelectedLocation(null); }}
        />
      )}
    </div>
  );
}
