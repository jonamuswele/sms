import React, { useState } from 'react';
import EcowasMap from './EcowasMap';

export default function DashboardPage({ onNavigateToPage }) {
  const [selectedCountryId, setSelectedCountryId] = useState(null);
  const [selectedHazardFilter, setSelectedHazardFilter] = useState('All');

  return (
    <div style={{ width: '100%', height: 'calc(133.333333vh - 76px)', background: '#0f172a', margin: 0, padding: 0, overflow: 'hidden' }}>
      <EcowasMap
        selectedCountryId={selectedCountryId}
        onSelectCountry={setSelectedCountryId}
        selectedHazardFilter={selectedHazardFilter}
        onNavigateToWarnings={() => onNavigateToPage('warnings')}
        onNavigateToPartners={(cId) => onNavigateToPage('partners', cId)}
      />
    </div>
  );
}
