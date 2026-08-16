import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Polygon, Popup, Tooltip } from 'react-leaflet';
import {
  PARTNERS_AGENCIES,
  ECOWAS_COUNTRIES,
  OFFICIAL_ALERTS,
  AGENCY_FORECASTS,
  AGENCY_REPORTS,
  FOCAL_PERSONS
} from '../services/ecowasData';
import { getGeoJsonPolygonLatLngs } from '../services/ecowasGeoJson';
import {
  Globe,
  Building2,
  Database,
  Radio,
  Activity,
  CheckCircle2,
  ChevronRight,
  MapPin,
  ShieldAlert,
  AlertTriangle,
  Users,
  Search,
  Clock,
  CloudRain,
  FileText,
  X,
  UserCheck,
  Mail,
  Phone,
  Filter,
  Eye,
  Info,
  List,
  Moon,
  Sun
} from 'lucide-react';

export default function EcoSituationPage({ initialCountryId, onNavigateToWarnings }) {
  const [selectedCountryId, setSelectedCountryId] = useState(initialCountryId || 'nigeria');
  const [briefingModalCountry, setBriefingModalCountry] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [riskFilter, setRiskFilter] = useState('All');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Sync initial country prop if provided
  useEffect(() => {
    if (initialCountryId) {
      const match = ECOWAS_COUNTRIES.find(
        c => c.id === initialCountryId || c.code.toLowerCase() === initialCountryId.toLowerCase()
      );
      if (match) {
        setSelectedCountryId(match.id);
      }
    }
  }, [initialCountryId]);

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'critical': return '#DC2626'; // Red Alert
      case 'warning': return '#EA580C';  // Warning Orange
      case 'watch': return '#D97706';    // Amber Watch
      case 'normal': default: return '#16A34A'; // Green Normal
    }
  };

  const getRiskBadge = (riskLevel) => {
    switch (riskLevel) {
      case 'critical': return { label: 'CRITICAL RED ALERT', bg: '#fee2e2', text: '#dc2626' };
      case 'warning': return { label: 'ORANGE WARNING', bg: '#ffedd5', text: '#c2410c' };
      case 'watch': return { label: 'AMBER WATCH', bg: '#fef3c7', text: '#b45309' };
      case 'normal': default: return { label: 'NORMAL MONITORING', bg: '#dcfce7', text: '#15803d' };
    }
  };

  // Dark mode or light mode for the map
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Center over West Africa for full canvas view
  const westAfricaCenter = [11.5, -3.5];
  const defaultZoom = 4.6;
  const westAfricaMaxBounds = [
    [0.0, -28.0], // South-West Atlantic Ocean boundary
    [28.0, 18.0]  // North-East Sahelian boundary
  ];

  // Selected Country Object
  const activeCountryObj = ECOWAS_COUNTRIES.find(
    c => c.id === selectedCountryId || c.code.toLowerCase() === selectedCountryId.toLowerCase()
  ) || ECOWAS_COUNTRIES[0];

  const activePartnerObj = PARTNERS_AGENCIES.find(
    p => p.id === selectedCountryId || p.countryCode.toLowerCase() === activeCountryObj.code.toLowerCase()
  ) || PARTNERS_AGENCIES[0];

  // Handler: User selects country
  const handleOpenCountryBriefing = (countryId) => {
    setSelectedCountryId(countryId);
    const countryObj = ECOWAS_COUNTRIES.find(c => c.id === countryId || c.code.toLowerCase() === countryId.toLowerCase());
    const partnerObj = PARTNERS_AGENCIES.find(p => p.id === countryId || p.countryCode.toLowerCase() === countryObj?.code.toLowerCase());
    
    setBriefingModalCountry({
      country: countryObj,
      partner: partnerObj,
      warnings: OFFICIAL_ALERTS.filter(a => a.country.toLowerCase() === countryObj?.name.toLowerCase()),
      reports: AGENCY_REPORTS.filter(r => r.country.toLowerCase() === countryObj?.name.toLowerCase()),
      focalPersons: FOCAL_PERSONS.filter(fp => fp.country.toLowerCase().includes(countryObj?.name.toLowerCase()))
    });
  };

  // Filtered Member Countries List
  const filteredCountries = ECOWAS_COUNTRIES.filter(c => {
    const matchesSearch = searchQuery === '' || 
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.capital.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.primaryAgency.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesRisk = riskFilter === 'All' || c.riskLevel === riskFilter;

    return matchesSearch && matchesRisk;
  });

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: 'calc(133.333333vh - 76px)',
      overflow: 'hidden',
      background: '#0f172a',
      fontFamily: 'Inter, system-ui, sans-serif'
    }}>

      {/* Flag Tooltip Styles */}
      <style>{`
        .eco-flag-btn {
          position: relative;
          background: rgba(30, 41, 59, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 8px;
          padding: 6px 10px;
          cursor: pointer;
          font-size: 1.25rem;
          line-height: 1;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
          color: #ffffff;
        }
        .eco-flag-btn:hover {
          background: rgba(56, 189, 248, 0.25);
          border-color: #38bdf8;
          transform: translateY(-2px);
        }
        .eco-flag-btn.active {
          background: #0284c7;
          border-color: #38bdf8;
          box-shadow: 0 4px 14px rgba(56, 189, 248, 0.4);
          transform: translateY(-2px);
        }
        .eco-flag-btn::after {
          content: attr(data-tooltip);
          position: absolute;
          top: calc(100% + 8px);
          left: 50%;
          transform: translateX(-50%);
          background: #0f172a;
          color: #f1f5f9;
          font-size: 0.72rem;
          font-weight: 700;
          white-space: nowrap;
          padding: 4px 10px;
          border: 1px solid rgba(56, 189, 248, 0.3);
          border-radius: 6px;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.15s, transform 0.15s;
          z-index: 9999;
          box-shadow: 0 8px 20px rgba(0,0,0,0.5);
        }
        .eco-flag-btn:hover::after {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
        }
      `}</style>

      {/* 1. FLOATING CONTROL BAR ON TOP LEFT OF MAP (MATCHING PARTNERS PAGE & HOME FEED STYLE) */}
      <div style={{
        position: 'absolute',
        top: '16px',
        left: '16px',
        right: '16px',
        zIndex: 1000,
        background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.94) 0%, rgba(30, 41, 59, 0.96) 100%)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(56, 189, 248, 0.25)',
        borderRadius: '16px',
        padding: '12px 18px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '14px',
        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45)'
      }}>
        {/* Title Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            background: 'rgba(56, 189, 248, 0.18)',
            border: '1px solid #38bdf8',
            color: '#38bdf8',
            width: '38px',
            height: '38px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Globe size={22} />
          </div>

          <div>
            <div style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#38bdf8', fontWeight: 800 }}>
              ECOWAS Regional 
            </div>
            <div style={{ fontSize: '0.98rem', fontWeight: 800, color: '#ffffff' }}>
              West Africa Situation Map
            </div>
          </div>
        </div>

        {/* Horizontal Flag Buttons Bar for 15 Countries */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', overflowX: 'auto', padding: '2px 0', maxWidth: '600px' }} className="custom-dark-scroll">
          {ECOWAS_COUNTRIES.map(c => {
            const isSelected = c.id === selectedCountryId;
            const countryWarnings = OFFICIAL_ALERTS.filter(a => a.country.toLowerCase() === c.name.toLowerCase());
            const alertCount = countryWarnings.length;

            return (
              <button
                key={c.id}
                data-tooltip={`${c.name} (${c.capital}) · ${alertCount ? alertCount + ' Alerts' : 'Clear'}`}
                className={`eco-flag-btn${isSelected ? ' active' : ''}`}
                onClick={() => handleOpenCountryBriefing(c.id)}
              >
                <span>{c.flag}</span>
                <span style={{ fontSize: '0.78rem', fontWeight: 700 }}>{c.code}</span>

                {alertCount > 0 && (
                  <span style={{
                    background: '#dc2626',
                    color: '#ffffff',
                    fontSize: '0.62rem',
                    fontWeight: 800,
                    padding: '2px 5px',
                    borderRadius: '50px',
                    lineHeight: 1
                  }}>
                    {alertCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Search & Filter Section */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ position: 'relative' }}>
            <Search size={14} color="#94a3b8" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder="Search country..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                padding: '6px 10px 6px 30px',
                borderRadius: '8px',
                background: 'rgba(30, 41, 59, 0.8)',
                border: '1px solid rgba(255,255,255,0.15)',
                color: '#ffffff',
                fontSize: '0.8rem',
                outline: 'none',
                width: '140px'
              }}
            />
          </div>

          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            style={{
              padding: '6px 12px',
              borderRadius: '8px',
              border: isSidebarOpen ? '1px solid #38bdf8' : '1px solid rgba(255,255,255,0.15)',
              background: isSidebarOpen ? 'rgba(56, 189, 248, 0.2)' : 'rgba(30, 41, 59, 0.8)',
              color: isSidebarOpen ? '#38bdf8' : '#ffffff',
              fontSize: '0.78rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <List size={14} /> {isSidebarOpen ? 'Hide Drawer' : 'All States List'}
          </button>

          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            style={{
              padding: '6px 14px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 700,
              fontSize: '0.78rem',
              display: 'flex',
              alignItems: 'center',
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
      </div>

      {/* 2. FULL CANVAS INTERACTIVE MAP (100% VIEWPORT COVERAGE, PERFECT WEST AFRICA CENTER) */}
      <MapContainer
        center={westAfricaCenter}
        zoom={defaultZoom}
        minZoom={3.8}
        maxZoom={9}
        maxBounds={westAfricaMaxBounds}
        maxBoundsViscosity={1.0}
        style={{ width: '100%', height: '100%', background: isDarkMode ? '#0f172a' : '#f8fafc' }}
        zoomControl={true}
      >
        <TileLayer
          url={isDarkMode ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"}
        />

        {/* Render GIS Boundary Polygons & Markers for all 15 ECOWAS Member States */}
        {filteredCountries.map(country => {
          const polygonCoords = getGeoJsonPolygonLatLngs(country.id);
          const riskColor = getRiskColor(country.riskLevel);
          const isSelected = country.id === selectedCountryId;
          const countryWarnings = OFFICIAL_ALERTS.filter(a => a.country.toLowerCase() === country.name.toLowerCase());

          return (
            <React.Fragment key={country.id}>
              {/* Boundary Polygon */}
              {polygonCoords && (
                <Polygon
                  positions={polygonCoords}
                  pathOptions={{
                    color: isSelected ? '#38bdf8' : riskColor,
                    fillColor: riskColor,
                    fillOpacity: isSelected ? 0.35 : 0.2,
                    weight: isSelected ? 3 : 1.6
                  }}
                  eventHandlers={{
                    click: () => handleOpenCountryBriefing(country.id)
                  }}
                >
                  <Tooltip direction="center" opacity={0.95} sticky={true}>
                    <div style={{ padding: '4px', fontFamily: 'Inter, sans-serif' }}>
                      <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#ffffff' }}>
                        {country.flag} {country.name}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: riskColor, fontWeight: 800, textTransform: 'uppercase' }}>
                        ● {country.riskLevel} — {countryWarnings.length} Alert{countryWarnings.length === 1 ? '' : 's'}
                      </div>
                    </div>
                  </Tooltip>
                </Polygon>
              )}

              {/* Country Capital / HQ Marker */}
              <CircleMarker
                center={[country.coords.lat, country.coords.lng]}
                radius={isSelected ? 10 : 7}
                pathOptions={{
                  color: '#ffffff',
                  fillColor: riskColor,
                  fillOpacity: 0.95,
                  weight: 2
                }}
                eventHandlers={{
                  click: () => handleOpenCountryBriefing(country.id)
                }}
              >
                <Popup className="custom-leaflet-popup">
                  <div style={{ padding: '6px', minWidth: '220px', fontFamily: 'Inter, sans-serif' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                      <span style={{ fontSize: '1.4rem' }}>{country.flag}</span>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#0f172a' }}>{country.name}</div>
                        <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Capital: {country.capital}</div>
                      </div>
                    </div>

                    <div style={{ fontSize: '0.76rem', color: '#334155', marginBottom: '8px' }}>
                      <strong>Agency:</strong> {country.primaryAgency}
                    </div>

                    <button
                      onClick={() => handleOpenCountryBriefing(country.id)}
                      style={{
                        width: '100%',
                        padding: '6px 10px',
                        borderRadius: '6px',
                        border: 'none',
                        background: '#0f172a',
                        color: '#ffffff',
                        fontSize: '0.76rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '4px'
                      }}
                    >
                      <Info size={13} /> Open Warning Briefing
                    </button>
                  </div>
                </Popup>
              </CircleMarker>
            </React.Fragment>
          );
        })}
      </MapContainer>

      {/* 3. OPTIONAL SIDE DRAWER LIST (EXPANDABLE FROM RIGHT) */}
      {isSidebarOpen && (
        <div style={{
          position: 'absolute',
          top: '84px',
          right: '16px',
          bottom: '24px',
          width: '340px',
          zIndex: 1000,
          background: 'rgba(15, 23, 42, 0.94)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(56, 189, 248, 0.3)',
          borderRadius: '16px',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 16px 40px rgba(0,0,0,0.5)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
              ECOWAS Member States ({filteredCountries.length})
            </h3>
            <button
              onClick={() => setIsSidebarOpen(false)}
              style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
            >
              <X size={18} />
            </button>
          </div>

          <div className="custom-dark-scroll" style={{ flex: 1, overflowY: 'scroll', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {filteredCountries.map(c => {
              const countryWarnings = OFFICIAL_ALERTS.filter(a => a.country.toLowerCase() === c.name.toLowerCase());
              const riskColor = getRiskColor(c.riskLevel);

              return (
                <div
                  key={c.id}
                  onClick={() => handleOpenCountryBriefing(c.id)}
                  style={{
                    padding: '10px 12px',
                    borderRadius: '10px',
                    background: selectedCountryId === c.id ? 'rgba(56, 189, 248, 0.18)' : 'rgba(30, 41, 59, 0.6)',
                    border: selectedCountryId === c.id ? '1.5px solid #38bdf8' : '1px solid rgba(255,255,255,0.08)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '1.4rem' }}>{c.flag}</span>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.86rem', color: '#ffffff' }}>{c.name}</div>
                      <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>{c.capital}</div>
                    </div>
                  </div>

                  <span style={{ fontSize: '0.68rem', fontWeight: 800, color: riskColor, textTransform: 'uppercase', background: 'rgba(0,0,0,0.3)', padding: '2px 8px', borderRadius: '4px' }}>
                    {c.riskLevel}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. MAP LEGEND OVERLAY (FLOATING BOTTOM RIGHT) */}
      <div style={{
        position: 'absolute',
        bottom: '24px',
        right: '24px',
        zIndex: 1000,
        background: 'rgba(15, 23, 42, 0.9)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.15)',
        borderRadius: '12px',
        padding: '12px 16px',
        color: '#ffffff',
        boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        fontSize: '0.76rem'
      }}>
        <div style={{ fontWeight: 700, color: '#38bdf8', marginBottom: '2px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          Risk Score Index Legend
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#DC2626' }} />
          <span>Critical Red Alert (80-100 Score)</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#EA580C' }} />
          <span>Orange Warning (60-79 Score)</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#D97706' }} />
          <span>Amber Watch (40-59 Score)</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#16A34A' }} />
          <span>Normal Monitoring (0-39 Score)</span>
        </div>
      </div>

      {/* 5. POPUP BRIEFING MODAL FOR CLICKED COUNTRY */}
      {briefingModalCountry && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 99999,
          background: 'rgba(15, 23, 42, 0.8)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px'
        }}>
          <div style={{
            background: '#ffffff',
            borderRadius: '24px',
            maxWidth: '780px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto',
            boxShadow: '0 25px 60px -15px rgba(0,0,0,0.5)',
            border: '1px solid var(--border)',
            display: 'flex',
            flexDirection: 'column'
          }}>
            
            {/* Modal Header */}
            <div style={{
              background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
              padding: '28px 32px',
              borderRadius: '24px 24px 0 0',
              color: '#ffffff',
              position: 'relative'
            }}>
              <button
                onClick={() => setBriefingModalCountry(null)}
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '24px',
                  background: 'rgba(255,255,255,0.1)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  cursor: 'pointer'
                }}
              >
                <X size={20} />
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '12px' }}>
                <span style={{ fontSize: '3rem' }}>{briefingModalCountry.country.flag}</span>
                <div>
                  <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#38bdf8', fontWeight: 700 }}>
                    ECOWAS Member State Emergency Briefing
                  </div>
                  <h2 style={{ fontSize: '1.75rem', fontWeight: 800, margin: 0, color: '#ffffff' }}>
                    {briefingModalCountry.country.name}
                  </h2>
                </div>
              </div>

              {/* Status Pills */}
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap', marginTop: '12px' }}>
                {(() => {
                  const badge = getRiskBadge(briefingModalCountry.country.riskLevel);
                  return (
                    <span style={{ background: badge.bg, color: badge.text, padding: '4px 12px', borderRadius: '50px', fontSize: '0.78rem', fontWeight: 800 }}>
                      {badge.label}
                    </span>
                  );
                })()}

                <span style={{ background: 'rgba(255,255,255,0.1)', color: '#cbd5e1', padding: '4px 12px', borderRadius: '50px', fontSize: '0.78rem' }}>
                  Capital: {briefingModalCountry.country.capital}
                </span>

                <span style={{ background: 'rgba(255,255,255,0.1)', color: '#cbd5e1', padding: '4px 12px', borderRadius: '50px', fontSize: '0.78rem' }}>
                  ISO Code: {briefingModalCountry.country.code}
                </span>
              </div>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '28px 32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              {/* Primary Agency Info */}
              <div style={{
                background: '#f8fafc',
                borderRadius: '14px',
                padding: '18px 22px',
                border: '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '16px'
              }}>
                <div style={{ background: '#0f172a', color: '#38bdf8', padding: '12px', borderRadius: '12px' }}>
                  <Building2 size={24} />
                </div>
                <div>
                  <div style={{ fontSize: '0.76rem', textTransform: 'uppercase', color: '#64748b', fontWeight: 700 }}>
                    Lead Responsible Emergency Agency
                  </div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', marginTop: '2px' }}>
                    {briefingModalCountry.country.primaryAgency}
                  </div>
                  <div style={{ fontSize: '0.84rem', color: '#475569', marginTop: '4px' }}>
                    {briefingModalCountry.partner?.primaryAgency?.role || 'National Disaster Operations Command'}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#0284c7', fontWeight: 600, marginTop: '6px' }}>
                    HQ: {briefingModalCountry.partner?.primaryAgency?.hq || briefingModalCountry.country.capital}
                  </div>
                </div>
              </div>

              {/* Active Warnings Section */}
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ShieldAlert size={18} color="#dc2626" /> Active Official Warnings & Emergencies
                </h3>

                {briefingModalCountry.warnings.length === 0 ? (
                  <div style={{ padding: '16px', borderRadius: '10px', background: '#f0fdf4', color: '#166534', fontSize: '0.86rem' }}>
                    No active emergency alerts currently issued for {briefingModalCountry.country.name}.
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {briefingModalCountry.warnings.map(alert => (
                      <div key={alert.id} style={{
                        padding: '16px 20px',
                        borderRadius: '12px',
                        background: '#fff5f5',
                        border: '1.5px solid #fecdd3'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ background: '#dc2626', color: '#fff', fontSize: '0.72rem', fontWeight: 800, padding: '3px 8px', borderRadius: '4px' }}>
                            {alert.severity}
                          </span>
                          <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                            Valid until: {new Date(alert.validUntil).toLocaleDateString()}
                          </span>
                        </div>

                        <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#991b1b', margin: '8px 0 4px' }}>
                          {alert.headline}
                        </h4>
                        
                        <p style={{ fontSize: '0.86rem', color: '#374151', margin: 0, lineHeight: 1.45 }}>
                          {alert.description}
                        </p>

                        <div style={{ marginTop: '10px', fontSize: '0.8rem', color: '#991b1b', fontWeight: 700 }}>
                          Action Required: {alert.actionRequired}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Active Country Hazards */}
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <AlertTriangle size={18} color="#d97706" /> Active Hazard Zones
                </h3>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  {(briefingModalCountry.country.activeHazards || []).map((hazard, idx) => (
                    <div key={idx} style={{ padding: '12px 14px', borderRadius: '10px', background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                      <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#0f172a' }}>{hazard.type} ({hazard.severity})</div>
                      <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '2px' }}>Location: {hazard.location}</div>
                      <div style={{ fontSize: '0.75rem', color: '#dc2626', fontWeight: 700, marginTop: '4px' }}>
                        Affected Population: {(hazard.affected || 0).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Focal Person Contact */}
              {briefingModalCountry.focalPersons.length > 0 && (
                <div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Users size={18} color="#0284c7" /> Emergency Focal Person
                  </h3>
                  {briefingModalCountry.focalPersons.map(fp => (
                    <div key={fp.id} style={{ padding: '14px 18px', borderRadius: '12px', background: '#e0f2fe', border: '1px solid #bae6fd', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#0369a1' }}>{fp.name}</div>
                        <div style={{ fontSize: '0.78rem', color: '#0c4a6e' }}>{fp.role}</div>
                      </div>
                      <div style={{ textAlign: 'right', fontSize: '0.78rem', color: '#0284c7' }}>
                        <div>📞 {fp.phone}</div>
                        <div>✉️ {fp.email}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>

            {/* Modal Footer */}
            <div style={{
              padding: '18px 32px',
              background: '#f8fafc',
              borderTop: '1px solid #e2e8f0',
              borderRadius: '0 0 24px 24px',
              display: 'flex',
              justify: 'space-between',
              alignItems: 'center'
            }}>
              <span style={{ fontSize: '0.8rem', color: '#64748b' }}>ECOWAS E-MHEWS Regional Situation Briefing</span>
              <button
                onClick={() => setBriefingModalCountry(null)}
                style={{
                  padding: '10px 24px',
                  borderRadius: '10px',
                  border: 'none',
                  background: '#0f172a',
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: '0.86rem',
                  cursor: 'pointer'
                }}
              >
                Close Briefing Window
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
