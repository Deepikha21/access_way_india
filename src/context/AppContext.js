// src/context/AppContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

// Mock data for Indian cities transport locations
const INITIAL_LOCATIONS = [
  {
    id: '1',
    name: 'Chennai Central Metro Station',
    type: 'metro',
    city: 'Chennai',
    lat: 13.0827,
    lng: 80.2707,
    reports: [
      { id: 'r1', userId: 'u1', userName: 'Priya S.', status: 'accessible', rating: 4, comment: 'Elevator works well, ramps available. Staff very helpful.', date: '2024-01-15', images: [] },
      { id: 'r2', userId: 'u2', userName: 'Rajan M.', status: 'partial', rating: 3, comment: 'North entrance lift is broken since 2 weeks. South side is ok.', date: '2024-01-20', images: [] }
    ]
  },
  {
    id: '2',
    name: 'Koyambedu Bus Terminus',
    type: 'bus',
    city: 'Chennai',
    lat: 13.0694,
    lng: 80.1948,
    reports: [
      { id: 'r3', userId: 'u3', userName: 'Kavitha R.', status: 'not_accessible', rating: 1, comment: 'No ramps anywhere. Very difficult for wheelchair. Uneven flooring.', date: '2024-01-18', images: [] }
    ]
  },
  {
    id: '3',
    name: 'Majestic Metro Station',
    type: 'metro',
    city: 'Bengaluru',
    lat: 12.9773,
    lng: 77.5714,
    reports: [
      { id: 'r4', userId: 'u4', userName: 'Deepa L.', status: 'accessible', rating: 5, comment: 'Excellent accessibility! Tactile tiles, lifts working, announcements.', date: '2024-01-22', images: [] },
      { id: 'r5', userId: 'u5', userName: 'Suresh K.', status: 'accessible', rating: 4, comment: 'Good overall. Some tactile tiles are worn out.', date: '2024-01-25', images: [] }
    ]
  },
  {
    id: '4',
    name: 'Coimbatore Railway Station',
    type: 'railway',
    city: 'Coimbatore',
    lat: 11.0018,
    lng: 76.9629,
    reports: [
      { id: 'r6', userId: 'u6', userName: 'Anitha P.', status: 'partial', rating: 2, comment: 'Only platform 1 has ramp. Footover bridge not accessible.', date: '2024-01-12', images: [] }
    ]
  },
  {
    id: '5',
    name: 'T Nagar Bus Stop',
    type: 'bus',
    city: 'Chennai',
    lat: 13.0418,
    lng: 80.2341,
    reports: [
      { id: 'r7', userId: 'u7', userName: 'Mani V.', status: 'not_accessible', rating: 1, comment: 'Road is dug up near stop, impossible for wheelchair. No shelter.', date: '2024-01-28', images: [] },
      { id: 'r8', userId: 'u8', userName: 'Latha G.', status: 'not_accessible', rating: 2, comment: 'Footpath blocked by vendors. Very dangerous.', date: '2024-01-30', images: [] }
    ]
  },
  {
    id: '6',
    name: 'Silk Board Bus Stop',
    type: 'bus',
    city: 'Bengaluru',
    lat: 12.9176,
    lng: 77.6228,
    reports: [
      { id: 'r9', userId: 'u9', userName: 'Ramesh D.', status: 'partial', rating: 3, comment: 'New shelter has ramp but road crossing is difficult.', date: '2024-02-01', images: [] }
    ]
  },
  {
    id: '7',
    name: 'Chennai Airport Metro',
    type: 'metro',
    city: 'Chennai',
    lat: 12.9941,
    lng: 80.1709,
    reports: [
      { id: 'r10', userId: 'u10', userName: 'Vijay N.', status: 'accessible', rating: 5, comment: 'Best accessible station in Chennai. Everything works perfectly.', date: '2024-02-05', images: [] }
    ]
  }
];

export function AppProvider({ children }) {
  const [locations, setLocations] = useState(() => {
    const saved = localStorage.getItem('accessmap_locations');
    return saved ? JSON.parse(saved) : INITIAL_LOCATIONS;
  });
  const [currentUser] = useState({ id: 'current_user', name: 'You' });
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [filterCity, setFilterCity] = useState('All');
  const [filterType, setFilterType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('accessmap_locations', JSON.stringify(locations));
  }, [locations]);

  const getAccessibilityScore = (reports) => {
    if (!reports.length) return null;
    const avg = reports.reduce((sum, r) => sum + r.rating, 0) / reports.length;
    return Math.round(avg * 10) / 10;
  };

  const getStatusSummary = (reports) => {
    if (!reports.length) return 'unknown';
    const statuses = reports.map(r => r.status);
    const accessible = statuses.filter(s => s === 'accessible').length;
    const notAccessible = statuses.filter(s => s === 'not_accessible').length;
    const partial = statuses.filter(s => s === 'partial').length;
    if (accessible > notAccessible && accessible > partial) return 'accessible';
    if (notAccessible > accessible && notAccessible > partial) return 'not_accessible';
    return 'partial';
  };

  const addReport = (locationId, report) => {
    setLocations(prev => prev.map(loc => {
      if (loc.id === locationId) {
        return { ...loc, reports: [...loc.reports, { ...report, id: `r${Date.now()}`, userId: currentUser.id, userName: 'You', date: new Date().toISOString().split('T')[0] }] };
      }
      return loc;
    }));
  };

  const addLocation = (location) => {
    setLocations(prev => [...prev, { ...location, id: `loc_${Date.now()}`, reports: [] }]);
  };

  const filteredLocations = locations.filter(loc => {
    const matchCity = filterCity === 'All' || loc.city === filterCity;
    const matchType = filterType === 'All' || loc.type === filterType;
    const matchSearch = !searchQuery || loc.name.toLowerCase().includes(searchQuery.toLowerCase()) || loc.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCity && matchType && matchSearch;
  });

  const cities = ['All', ...new Set(locations.map(l => l.city))];
  const types = ['All', 'metro', 'bus', 'railway'];

  return (
    <AppContext.Provider value={{
      locations, filteredLocations, selectedLocation, setSelectedLocation,
      filterCity, setFilterCity, filterType, setFilterType,
      searchQuery, setSearchQuery, cities, types,
      getAccessibilityScore, getStatusSummary, addReport, addLocation, currentUser
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
