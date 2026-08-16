import React, { useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Polygon, Popup, Tooltip } from 'react-leaflet';
import {
  ECOWAS_COUNTRIES,
  OFFICIAL_ALERTS,
  REPORTED_ALERTS,
  SYSTEM_NOTIFICATIONS
} from '../services/ecowasData';
import { getGeoJsonPolygonLatLngs } from '../services/ecowasGeoJson';
import { ShieldAlert, Radio, Activity, ExternalLink, Sun, Moon } from 'lucide-react';

export default function EcowasMap({
  selectedCountryId,
  onSelectCountry,
  selectedHazardFilter,
  onNavigateToWarnings,
  onNavigateToPartners
}) {
  const [isDarkMode, setIsDarkMode] = useState(true);
  
  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'critical': return '#DC2626'; // Red Alert
      case 'warning': return '#EA580C';  // Warning Orange
      case 'watch': return '#D97706';    // Amber Watch
      case 'normal': default: return '#16A34A'; // Green Normal
    }
  };

  // Center over West Africa (spanning Cabo Verde -24° to Nigeria +14°)
  const westAfricaCenter = [11.5, -4.0];
  const defaultZoom = 3.8;

  // Viewport bounds locking West Africa in focus
  const westAfricaBounds = [
    [0.0, -32.0],  // Southwest coordinates
    [28.0, 20.0]   // Northeast coordinates
  ];

  // Prepare scrolling ticker items
  const marqueeText = OFFICIAL_ALERTS.map(a => `🚨 [${a.country.toUpperCase()}] ${a.headline} (Severity: ${a.severity})`).join('   —   ');

  return (
    <div className="ecowas-map-container" style={{ position: 'relative', width: '100%', height: '100%', background: '#0f172a', overflow: 'hidden' }}>
      
      {/* 1. FLOATING TOP SCROLLING WARNINGS TICKER BAR */}
      <div style={{
        position: 'absolute',
        top: '12px',
        left: '0px',
        right: '0px',
        zIndex: 1000,
        background: 'rgba(15, 23, 42, 0.90)',
        backdropFilter: 'blur(50px)',
        border: '1px  rgba(220, 38, 38, 0.4)',
        borderRadius: '0px',
        padding: '8px 30px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        boxShadow: '0 8px 25px rgba(0,0,0,0.4)',
        overflow: 'hidden'
      }}>
        <div style={{ background: '#dc2626', color: '#fff', padding: '5px 7px', borderRadius: '0px', fontSize: '0.7rem', fontWeight: 700, whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Radio size={12} className="pulse-icon" /> ACTIVE WARNINGS TICKER
        </div>
        <div style={{ overflow: 'hidden', whiteSpace: 'nowrap', width: '100%', fontSize: '0.82rem', color: '#fecdd3', fontWeight: 500 }}>
          <marquee behavior="scroll" direction="left" scrollamount="5">
            {marqueeText}
          </marquee>
        </div>
      </div>

      {/* 2. FLOATING HUD STAT OVERLAY POPUP */}
      <div style={{
        position: 'absolute',
        top: '80px',
        right: '30px',
        zIndex: 1000,
        background: 'rgba(15, 23, 42, 0.90)',
        backdropFilter: 'blur(50px)',
        border: '1px solid rgba(255,255,255,0.15)',
        borderRadius: '0px',
        padding: '12px 16px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.4)',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        minWidth: '220px',
        opacity: 0.9,
      }}>
        <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#94a3b8', fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '4px' }}>
          Live Regional Summary HUD
        </div>

        <div
          onClick={() => onNavigateToWarnings && onNavigateToWarnings()}
          style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}
        >
          <span style={{ fontSize: '0.78rem', color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ShieldAlert size={14} color="#dc2626" /> Active Warnings:
          </span>
          <span style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#dc2626', color: '#fff', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {OFFICIAL_ALERTS.length}
          </span>
        </div>

        <div
          onClick={() => onNavigateToWarnings && onNavigateToWarnings()}
          style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}
        >
          <span style={{ fontSize: '0.78rem', color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Radio size={14} color="#ea580c" /> Field Reports:
          </span>
          <span style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#ea580c', color: '#fff', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 6px rgba(234, 88, 12, 0.5)' }}>
            {REPORTED_ALERTS.length}
          </span>
        </div>

        <div
          onClick={() => onNavigateToWarnings && onNavigateToWarnings()}
          style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}
        >
          <span style={{ fontSize: '0.78rem', color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Activity size={14} color="#0284c7" /> Live Stream Logs:
          </span>
          <span style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#0284c7', color: '#fff', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 6px rgba(2, 132, 199, 0.5)' }}>
            {SYSTEM_NOTIFICATIONS.length}
          </span>
        </div>

        <div
          onClick={() => onNavigateToWarnings && onNavigateToWarnings()}
          style={{
            fontSize: '0.7rem',
            color: '#38bdf8',
            textAlign: 'center',
            paddingTop: '4px',
            borderTop: '1px solid rgba(255,255,255,0.08)',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justify: 'center',
            gap: '4px'
          }}
        >
          View Full Feeds Page <ExternalLink size={12} />
        </div>

        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          style={{
            marginTop: '4px',
            padding: '6px 12px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 700,
            fontSize: '0.76rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            transition: 'all 0.2s ease',
            background: isDarkMode ? '#ffffff' : '#1e293b',
            color: isDarkMode ? '#0f172a' : '#ffffff',
            border: isDarkMode ? '1px solid #cbd5e1' : '1px solid rgba(255,255,255,0.2)',
            boxShadow: isDarkMode ? '0 4px 14px rgba(255,255,255,0.25)' : '0 4px 12px rgba(0,0,0,0.3)'
          }}
        >
          {isDarkMode ? (
            <>
              <Sun size={14} color="#f59e0b" />
              <span>Light Mode</span>
            </>
          ) : (
            <>
              <Moon size={14} color="#38bdf8" />
              <span>Dark Mode</span>
            </>
          )}
        </button>
      </div>

      {/* 3. FLOATING RISK LEGEND TABS ON TOP LEFT (UNDER TICKER BAR) */}
      <div style={{
        position: 'absolute',
        top: '80px',
        left: '12px',
        zIndex: 1000,
        background: 'rgba(15, 23, 42, 0.90)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.15)',
        borderRadius: '0px',
        padding: '6px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        fontSize: '0.75rem',
        color: '#ffffff',
        boxShadow: '0 8px 20px rgba(0,0,0,0.35)',
        opacity: 0.9,
      }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
          <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#DC2626', boxShadow: '0 0 8px #DC2626', display: 'inline-block' }}></span> Red Alert
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
          <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#EA580C', display: 'inline-block' }}></span> Orange Warning
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
          <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#f1da08', display: 'inline-block' }}></span> Yellow Advisory
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
          <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#16A34A', display: 'inline-block' }}></span> Normal
        </span>
      </div>

      {/* 4. FLOATING TRANSPARENT BOTTOM ECOWAS MEMBER STATES FLAGS BAR */}
      <style>{`
        .ecowas-flag-btn {
          position: relative;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 0px;
          padding: 6px 8px;
          cursor: pointer;
          font-size: 1.35rem;
          line-height: 1;
          transition: all 0.15s;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .ecowas-flag-btn:hover {
          background: rgba(255,255,255,0.22);
          border-color: rgba(255,255,255,0.4);
          transform: translateY(-2px);
        }
        .ecowas-flag-btn.selected {
          border-color: #ffffff;
          transform: translateY(-2px);
        }
        .ecowas-flag-btn::after {
          content: attr(data-tooltip);
          position: absolute;
          bottom: calc(100% + 8px);
          left: 50%;
          transform: translateX(-50%);
          background: #0f172a;
          color: #f1f5f9;
          font-size: 0.72rem;
          font-weight: 600;
          white-space: nowrap;
          padding: 5px 10px;
          border: 1px solid rgba(255,255,255,0.15);
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.15s, transform 0.15s;
          transform: translateX(-50%) translateY(4px);
          z-index: 9999;
          font-family: 'Outfit', 'Inter', sans-serif;
        }
        .ecowas-flag-btn:hover::after {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
        }
      `}</style>
      <div style={{
        position: 'absolute',
        bottom: '16px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1000,
        background: 'rgba(15, 23, 42, 0.88)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.15)',
        borderRadius: '0px',
        padding: '8px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        maxWidth: '92%',
        overflowX: 'visible',
        boxShadow: '0 10px 30px rgba(0,0,0,0.4)'
      }}>
        <span style={{ fontSize: '0.7rem', color: '#94a3b8', whiteSpace: 'nowrap', fontWeight: 600, marginRight: '8px' }}>ECOWAS:</span>
        {ECOWAS_COUNTRIES.map(c => {
          const isSelected = selectedCountryId === c.id;
          return (
            <button
              key={c.id}
              data-tooltip={c.name}
              className={`ecowas-flag-btn${isSelected ? ' selected' : ''}`}
              style={{
                background: isSelected ? getRiskColor(c.riskLevel) : 'rgba(255,255,255,0.08)'
              }}
              onClick={() => {
                onSelectCountry(isSelected ? null : c.id);
                if (onNavigateToPartners) onNavigateToPartners(c.id);
              }}
            >
              {c.flag}
            </button>
          );
        })}
      </div>

      {/* 5. LEAFLET CANVAS WITH STABLE ZOOM & VISCOSITY BOUNDS */}
      <MapContainer
        center={westAfricaCenter}
        zoom={defaultZoom}
        minZoom={3.5}
        maxZoom={7.5}
        maxBounds={westAfricaBounds}
        maxBoundsViscosity={1.0}
        scrollWheelZoom={true}
        style={{ width: '100%', height: '100%', background: isDarkMode ? '#1e293b' : '#f8fafc' }}
      >
        <TileLayer
          url={isDarkMode ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"}
        />

        {/* Render Official GeoJSON Boundary Shapefiles (100% Intact) & Pins */}
        {ECOWAS_COUNTRIES.map((c) => {
          const isSelected = selectedCountryId === c.id;
          const matchesFilter = selectedHazardFilter === 'All' || c.activeHazards.some(h => h.type.toLowerCase().includes(selectedHazardFilter.toLowerCase()));
          const color = matchesFilter ? getRiskColor(c.riskLevel) : '#64748b';
          const officialShapeCoords = getGeoJsonPolygonLatLngs(c.id);

          return (
            <React.Fragment key={c.id}>
              
              {/* OFFICIAL GEOJSON COUNTRY BOUNDARY SHAPEFILE POLYGON - KEPT 100% INTACT */}
              {officialShapeCoords && (
                <Polygon
                  positions={officialShapeCoords}
                  pathOptions={{
                    color: isSelected ? '#ffffff' : color,
                    fillColor: color,
                    fillOpacity: isSelected ? 0.35 : 0.18, // Faint transparent fill so map tiles & telemetry dots are clearly visible
                    weight: isSelected ? 2.5 : 1.8
                  }}
                  eventHandlers={{
                    click: () => {
                      onSelectCountry(c.id);
                      if (onNavigateToPartners) {
                        onNavigateToPartners(c.id);
                      }
                    }
                  }}
                >
                  {/* RICH HOVER TOOLTIP DISPLAYING COUNTRY HAZARD EVENTS */}
                  <Tooltip direction="top" opacity={0.95} permanent={false}>
                    <div style={{ padding: '4px', fontFamily: 'sans-serif', maxWidth: '240px' }}>
                      <div style={{ fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '2px' }}>
                        {c.flag} {c.name} ({c.riskLevel.toUpperCase()})
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#475569', marginBottom: '4px' }}>
                        Primary: {c.primaryAgency}
                      </div>
                      <div style={{ fontSize: '0.72rem', fontWeight: 600, color: '#dc2626', marginBottom: '2px' }}>
                        Active Events ({c.activeHazards.length}):
                      </div>
                      <ul style={{ margin: 0, paddingLeft: '14px', fontSize: '0.7rem', color: '#1e293b' }}>
                        {c.activeHazards.map(h => (
                          <li key={h.id}><strong>{h.type}</strong>: {h.location}</li>
                        ))}
                      </ul>
                      <div style={{ fontSize: '0.68rem', color: '#0284c7', marginTop: '4px', fontStyle: 'italic' }}>
                        Click country to open Partner Command Page →
                      </div>
                    </div>
                  </Tooltip>

                  <Popup>
                    <div style={{ color: '#1e293b', minWidth: '220px', fontFamily: 'sans-serif' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                        <h4 style={{ margin: 0, fontSize: '1rem' }}>{c.flag} {c.name}</h4>
                        <span style={{ background: color, color: '#fff', padding: '2px 6px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold', textTransform: 'uppercase' }}>
                          {c.riskLevel}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.8rem', color: '#475569', marginBottom: '8px' }}>
                        <strong>Primary Agency:</strong> {c.primaryAgency}
                      </div>
                      <div style={{ background: '#f1f5f9', padding: '6px 10px', borderRadius: '6px', fontSize: '0.75rem', marginBottom: '8px' }}>
                        <div>Active Alerts: <strong>{c.summaryStats.activeAlerts}</strong></div>
                        <div>Affected People: <strong>{c.summaryStats.totalAffected.toLocaleString()}</strong></div>
                      </div>
                      <button
                        onClick={() => {
                          onSelectCountry(c.id);
                          if (onNavigateToPartners) onNavigateToPartners(c.id);
                        }}
                        style={{
                          width: '100%',
                          background: '#0f172a',
                          color: '#fff',
                          border: 'none',
                          padding: '6px',
                          borderRadius: '4px',
                          fontSize: '0.75rem',
                          cursor: 'pointer',
                          fontWeight: 600
                        }}
                      >
                        Open {c.name} Partner Command Page →
                      </button>
                    </div>
                  </Popup>
                </Polygon>
              )}

              {/* Sub-Hazard Location Pins - Clicking event takes to Warnings Page */}
              {c.activeHazards.map((h) => (
                h.coords && (
                  <CircleMarker
                    key={h.id}
                    center={[h.coords.lat, h.coords.lng]}
                    radius={7}
                    pathOptions={{
                      color: '#ffffff',
                      fillColor: '#dc2626',
                      fillOpacity: 0.95,
                      weight: 1.8
                    }}
                    eventHandlers={{
                      click: () => {
                        if (onNavigateToWarnings) onNavigateToWarnings();
                      }
                    }}
                  >
                    <Popup>
                      <div style={{ color: '#1e293b', fontSize: '0.8rem', fontFamily: 'sans-serif' }}>
                        <div style={{ background: '#dc2626', color: '#fff', padding: '2px 6px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold', marginBottom: '4px' }}>
                          HAZARD EVENT: {h.type.toUpperCase()}
                        </div>
                        <strong>{h.location} ({c.name})</strong>
                        <div>Severity: {h.severity}</div>
                        <div>Affected: ~{h.affected.toLocaleString()}</div>
                        <button
                          onClick={() => {
                            if (onNavigateToWarnings) onNavigateToWarnings();
                          }}
                          style={{
                            marginTop: '6px',
                            width: '100%',
                            background: '#dc2626',
                            color: '#fff',
                            border: 'none',
                            padding: '4px 8px',
                            borderRadius: '4px',
                            fontSize: '0.72rem',
                            cursor: 'pointer',
                            fontWeight: 600
                          }}
                        >
                          View Active Warnings Page →
                        </button>
                      </div>
                    </Popup>
                  </CircleMarker>
                )
              ))}
            </React.Fragment>
          );
        })}
      </MapContainer>
    </div>
  );
}
