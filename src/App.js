// src/App.js
import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import MapPage from './pages/MapPage';
import Dashboard from './pages/Dashboard';
import AddLocationModal from './components/AddLocationModal';
import './styles/global.css';

export default function App() {
  const [activePage, setActivePage] = useState('map');
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <AppProvider>
      <div className="app-layout">
        <Header
          activePage={activePage}
          setActivePage={setActivePage}
          onAddLocation={() => setShowAddModal(true)}
        />
        {activePage === 'map' ? <MapPage /> : <Dashboard />}
        {showAddModal && <AddLocationModal onClose={() => setShowAddModal(false)} />}
      </div>
    </AppProvider>
  );
}
