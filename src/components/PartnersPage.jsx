import React, { useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Polygon, Popup } from 'react-leaflet';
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
  Building2,
  Database,
  Radio,
  Activity,
  CheckCircle2,
  ChevronRight,
  ArrowLeft,
  MapPin,
  ShieldAlert,
  AlertTriangle,
  Users,
  Search,
  Clock,
  CloudRain,
  FileText,
  Send,
  X,
  Upload,
  UserCheck,
  Mail,
  Phone,
  Sun,
  Moon
} from 'lucide-react';

export default function PartnersPage({ initialCountryId }) {
  const [selectedCountryId, setSelectedCountryId] = useState(initialCountryId || 'p-nga');
  const [isDarkMode, setIsDarkMode] = useState(true);

  React.useEffect(() => {
    if (initialCountryId) {
      const match = PARTNERS_AGENCIES.find(p => p.id === initialCountryId || p.countryCode.toLowerCase() === initialCountryId.toLowerCase());
      if (match) {
        setSelectedCountryId(match.id);
      }
    }
  }, [initialCountryId]);

  const [selectedAgencyDetail, setSelectedAgencyDetail] = useState(null);
  const [isAgencyUploadModalOpen, setIsAgencyUploadModalOpen] = useState(false);
  const [activeMessageAgency, setActiveMessageAgency] = useState(null);
  const [messageText, setMessageText] = useState('');
  const [dispatchPriority, setDispatchPriority] = useState('Flash Alert');

  // Dynamic state for Agency Forecasts & Reports
  const [forecastsList, setForecastsList] = useState(AGENCY_FORECASTS);
  const [reportsList, setReportsList] = useState(AGENCY_REPORTS);
  const [alertsList, setAlertsList] = useState(OFFICIAL_ALERTS);

  // Form State for Dedicated Agency Data Upload
  const [newAgencyUpload, setNewAgencyUpload] = useState({
    dataType: 'telemetry_reading',
    title: '',
    summary: '',
    dataValue: '',
    validityWindow: 'Next 48 Hours',
    confidence: '98% Sensor Precision'
  });

  // Selected Country Objects
  const currentCountryPartner = PARTNERS_AGENCIES.find(p => p.id === selectedCountryId || p.countryCode.toLowerCase() === selectedCountryId?.toLowerCase()) || PARTNERS_AGENCIES[0];
  const currentCountryObj = ECOWAS_COUNTRIES.find(c => c.id === selectedCountryId || c.code.toLowerCase() === currentCountryPartner.countryCode.toLowerCase()) || ECOWAS_COUNTRIES[0];

  // Country Center Coordinates & Zoom for Leaflet
  const countryCenter = currentCountryObj?.coords ? [currentCountryObj.coords.lat, currentCountryObj.coords.lng] : [9.0820, 8.6753];
  const countryZoom = currentCountryObj?.zoomLevel || 5.8;
  const officialGeoJsonShape = currentCountryObj ? getGeoJsonPolygonLatLngs(currentCountryObj.id) : null;

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'critical': return '#DC2626';
      case 'warning': return '#EA580C';
      case 'watch': return '#D97706';
      case 'normal': default: return '#16A34A';
    }
  };

  // Country Specific Lists
  const countryOfficialAlerts = alertsList.filter(a => a.country.toLowerCase() === currentCountryPartner.country.toLowerCase());
  const countryForecasts = forecastsList.filter(f => f.country.toLowerCase() === currentCountryPartner.country.toLowerCase());
  const countryReports = reportsList.filter(r => r.country.toLowerCase() === currentCountryPartner.country.toLowerCase());

  // Country Specific Focal Persons
  const countryFocalPersons = FOCAL_PERSONS.filter(fp =>
    fp.country.toLowerCase().includes(currentCountryPartner.country.toLowerCase()) ||
    currentCountryPartner.country.toLowerCase().includes(fp.country.toLowerCase())
  );

  // Agency Specific Scoped Lists
  const agencyOfficialAlerts = selectedAgencyDetail
    ? alertsList.filter(a => a.issuedBy?.toLowerCase().includes(selectedAgencyDetail.acronym.toLowerCase()))
    : [];
  
  const agencyForecasts = selectedAgencyDetail
    ? forecastsList.filter(f => f.agency?.toLowerCase() === selectedAgencyDetail.acronym.toLowerCase())
    : [];

  const agencyReports = selectedAgencyDetail
    ? reportsList.filter(r => r.agency?.toLowerCase().includes(selectedAgencyDetail.acronym.toLowerCase()))
    : [];

  const agencyFocalPersons = selectedAgencyDetail
    ? countryFocalPersons.filter(fp =>
        fp.role.toLowerCase().includes(selectedAgencyDetail.acronym.toLowerCase()) ||
        fp.institution.toLowerCase().includes(selectedAgencyDetail.acronym.toLowerCase()) ||
        fp.name.toLowerCase().includes(selectedAgencyDetail.acronym.toLowerCase())
      )
    : [];

  // Handle Dedicated Agency Telemetry Upload
  const handleAgencyUploadSubmit = (e) => {
    e.preventDefault();
    if (!newAgencyUpload.title || !newAgencyUpload.summary) return;

    if (newAgencyUpload.dataType === 'forecast') {
      const createdFc = {
        id: `fc-${Date.now()}`,
        agency: selectedAgencyDetail.acronym,
        agencyFull: selectedAgencyDetail.name,
        country: currentCountryPartner.country,
        countryCode: currentCountryPartner.countryCode,
        forecastType: newAgencyUpload.title,
        summary: newAgencyUpload.summary,
        validityWindow: newAgencyUpload.validityWindow,
        confidence: newAgencyUpload.confidence,
        timePushed: 'Just now',
        category: 'Live Agency Upload'
      };
      setForecastsList([createdFc, ...forecastsList]);
    } else {
      const createdRep = {
        id: `ar-${Date.now()}`,
        agency: selectedAgencyDetail.acronym,
        country: currentCountryPartner.country,
        reporter: `${selectedAgencyDetail.acronym} Data Desk`,
        title: newAgencyUpload.title,
        summary: `${newAgencyUpload.summary} [Telemetry Reading: ${newAgencyUpload.dataValue || 'Verified Sensor Ingest'}]`,
        timestamp: 'Just now',
        status: 'Live Telemetry Uploaded',
        priority: 'Telemetry Feed'
      };
      setReportsList([createdRep, ...reportsList]);
    }

    setIsAgencyUploadModalOpen(false);
    setNewAgencyUpload({ dataType: 'telemetry_reading', title: '', summary: '', dataValue: '', validityWindow: 'Next 48 Hours', confidence: '98% Sensor Precision' });
  };

  // Handle Send Direct Message Submit
  const handleSendMessageSubmit = (e) => {
    e.preventDefault();
    if (!messageText || !activeMessageAgency) return;
    alert(`Emergency directive successfully transmitted to ${activeMessageAgency.acronym || activeMessageAgency.name} (${currentCountryPartner.country}) Command Desk!`);
    setActiveMessageAgency(null);
    setMessageText('');
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: 'calc(133.333333vh - 76px)', overflow: 'hidden', background: '#0f172a' }}>
      
      {/* CSS TOOLTIP STYLES FOR FLAG SELECTOR */}
      <style>{`
        .partners-flag-bar {
          scrollbar-width: none !important;
          -ms-overflow-style: none !important;
        }
        .partners-flag-bar::-webkit-scrollbar {
          display: none !important;
          width: 0 !important;
          height: 0 !important;
        }
        .partners-flag-btn {
          position: relative;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.18);
          border-radius: 8px;
          padding: 6px 10px;
          cursor: pointer;
          font-size: 1.35rem;
          line-height: 1;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .partners-flag-btn:hover {
          background: rgba(56, 189, 248, 0.25);
          border-color: #38bdf8;
          transform: translateY(-2px);
        }
        .partners-flag-btn.active {
          background: #0284c7;
          border-color: #38bdf8;
          box-shadow: 0 4px 14px rgba(56, 189, 248, 0.4);
          transform: translateY(-2px);
        }
        .partners-flag-btn::after {
          content: attr(data-tooltip);
          position: absolute;
          top: calc(100% + 8px);
          left: 50%;
          transform: translateX(-50%) translateY(4px);
          background: #0f172a;
          color: #ffffff;
          font-size: 0.76rem;
          font-weight: 800;
          white-space: nowrap;
          padding: 5px 10px;
          border: 1px solid #38bdf8;
          border-radius: 6px;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.2s ease, transform 0.2s ease;
          z-index: 999999 !important;
          box-shadow: 0 8px 24px rgba(0,0,0,0.6);
          font-family: 'Outfit', 'Inter', sans-serif;
        }
        .partners-flag-btn:hover::after {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
        }
      `}</style>

      {/* 1. FLOATING COUNTRY FLAG SELECTOR ON TOP LEFT OF MAP */}
      <div
        className="partners-flag-bar"
        style={{
          position: 'absolute',
          top: '16px',
          left: '16px',
          zIndex: 1000,
          background: 'rgba(15, 23, 42, 0.92)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(56, 189, 248, 0.25)',
          borderRadius: '12px',
          padding: '8px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.45)',
          maxWidth: 'calc(100% - 460px)',
          overflowX: 'visible'
        }}
      >
        <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#38bdf8', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '6px', marginRight: '4px' }}>
          <Building2 size={16} color="#38bdf8" /> Member Country Command:
        </span>
        {PARTNERS_AGENCIES.map(p => {
          const isSelected = selectedCountryId === p.id;
          return (
            <button
              key={p.id}
              data-tooltip={`${p.country} (${p.primaryAgency.acronym})`}
              className={`partners-flag-btn${isSelected ? ' active' : ''}`}
              onClick={() => { setSelectedCountryId(p.id); setSelectedAgencyDetail(null); }}
            >
              {p.flag}
            </button>
          );
        })}

        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          style={{
            marginLeft: '8px',
            padding: '6px 12px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 700,
            fontSize: '0.78rem',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'all 0.2s ease',
            whiteSpace: 'nowrap',
            flexShrink: 0,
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

      {/* 2. FULLSCREEN LEAFLET BACKGROUND CANVAS */}
      <MapContainer
        key={selectedAgencyDetail ? `${selectedCountryId}-${selectedAgencyDetail.id}-${isDarkMode}` : `${selectedCountryId}-${isDarkMode}`}
        center={countryCenter}
        zoom={countryZoom}
        scrollWheelZoom={true}
        style={{ width: '100%', height: '100%', background: isDarkMode ? '#1e293b' : '#f8fafc' }}
      >
        <TileLayer
          url={isDarkMode ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"}
        />

        {/* Official GeoJSON Shapefile Boundary Polygon */}
        {officialGeoJsonShape && (
          <Polygon
            positions={officialGeoJsonShape}
            pathOptions={{
              color: selectedAgencyDetail ? '#0284c7' : getRiskColor(currentCountryObj.riskLevel),
              fillColor: selectedAgencyDetail ? '#0284c7' : getRiskColor(currentCountryObj.riskLevel),
              fillOpacity: 0.18,
              weight: 2.2
            }}
          />
        )}

        {/* Active Hazard Markers on Map */}
        {!selectedAgencyDetail && currentCountryObj?.activeHazards.map(h => (
          h.coords && (
            <CircleMarker
              key={h.id}
              center={[h.coords.lat, h.coords.lng]}
              radius={9}
              pathOptions={{ color: '#ffffff', fillColor: '#ea580c', fillOpacity: 0.9, weight: 2 }}
            >
              <Popup>
                <div style={{ color: '#1e293b', fontSize: '0.8rem', fontFamily: 'sans-serif' }}>
                  <strong>{h.type} ({h.severity})</strong>
                  <div>Location: {h.location}</div>
                </div>
              </Popup>
            </CircleMarker>
          )
        ))}

        {/* Telemetry Sensor Station Pins for Selected Agency */}
        {selectedAgencyDetail && selectedAgencyDetail.telemetryFeeds.map((feed, idx) => (
          feed.coords && (
            <CircleMarker
              key={idx}
              center={[feed.coords.lat, feed.coords.lng]}
              radius={11}
              pathOptions={{ color: '#ffffff', fillColor: '#0284c7', fillOpacity: 0.95, weight: 2.5 }}
            >
              <Popup>
                <div style={{ color: '#1e293b', fontFamily: 'sans-serif' }}>
                  <span style={{ background: '#0284c7', color: '#fff', fontSize: '0.68rem', fontWeight: 'bold', padding: '2px 6px', borderRadius: '4px' }}>
                    {selectedAgencyDetail.acronym} STATION
                  </span>
                  <h4 style={{ margin: '4px 0 2px 0', fontSize: '0.9rem' }}>{feed.name}</h4>
                  <div style={{ fontSize: '0.78rem', color: '#16a34a', fontWeight: 'bold' }}>
                    Status: {feed.status} ({feed.uptime} Uptime)
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          )
        ))}
      </MapContainer>

      {/* 3. RIGHT TRANSPARENT TOP-TO-BOTTOM OVERLAY SIDEBAR */}
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        bottom: 0,
        width: '420px',
        zIndex: 1000,
        background: 'rgba(15, 23, 42, 0.92)',
        backdropFilter: 'blur(12px)',
        borderLeft: '1px solid rgba(255,255,255,0.15)',
        color: '#ffffff',
        overflowY: 'auto',
        padding: '24px',
        boxShadow: '-10px 0 30px rgba(0,0,0,0.4)',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
      }}>
        {selectedAgencyDetail ? (
          /* SIDEBAR VIEW MODE 1: DEDICATED AGENCY DETAIL VIEW */
          <div>
            {/* Back Button to Country View */}
            <button
              onClick={() => setSelectedAgencyDetail(null)}
              style={{
                background: 'rgba(255,255,255,0.1)',
                color: '#ffffff',
                border: '1px solid rgba(255,255,255,0.2)',
                padding: '6px 14px',
                borderRadius: '0px',
                fontWeight: 600,
                fontSize: '0.8rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                marginBottom: '16px'
              }}
            >
              <ArrowLeft size={14} /> Back to {currentCountryPartner.country} Overview
            </button>

            {/* Agency Title & Action Buttons */}
            <div style={{ borderBottom: '1px solid rgba(255,255,255,0.15)', paddingBottom: '14px', marginBottom: '16px' }}>
              <span style={{ background: '#38bdf8', color: '#0f172a', fontSize: '0.75rem', fontWeight: 800, padding: '2px 8px', borderRadius: '0px' }}>
                {selectedAgencyDetail.acronym} AGENCY CONSOLE
              </span>
              <h2 style={{ margin: '8px 0 4px 0', fontSize: '1.25rem', color: '#ffffff', fontWeight: 700 }}>
                {selectedAgencyDetail.name}
              </h2>
              <p style={{ margin: '0 0 14px 0', fontSize: '0.8rem', color: '#94a3b8', lineHeight: 1.4 }}>
                {selectedAgencyDetail.description}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <button
                  onClick={() => setIsAgencyUploadModalOpen(true)}
                  style={{
                    background: '#0284c7',
                    color: '#ffffff',
                    border: 'none',
                    padding: '8px 10px',
                    borderRadius: '0px',
                    fontWeight: 700,
                    fontSize: '0.78rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  <Upload size={14} /> + Upload Data
                </button>

                <button
                  onClick={() => setActiveMessageAgency(selectedAgencyDetail)}
                  style={{
                    background: '#38bdf8',
                    color: '#0f172a',
                    border: 'none',
                    padding: '8px 10px',
                    borderRadius: '0px',
                    fontWeight: 700,
                    fontSize: '0.78rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  <Send size={14} /> Send Message
                </button>
              </div>
            </div>

            {/* Agency Metrics */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '18px' }}>
              <div style={{ background: 'rgba(255,255,255,0.06)', padding: '10px', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>Daily Data Ingest</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#38bdf8' }}>{selectedAgencyDetail.stats.dailyLogsIngested}</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.06)', padding: '10px', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>Data Reliability</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#4ade80' }}>{selectedAgencyDetail.stats.dataReliabilityScore}%</div>
              </div>
            </div>

            {/* Agency Active Warnings */}
            <div style={{ marginBottom: '18px' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#f87171', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <ShieldAlert size={15} /> Active Agency Warnings ({agencyOfficialAlerts.length}):
              </div>
              {agencyOfficialAlerts.length === 0 ? (
                <div style={{ fontSize: '0.78rem', color: '#94a3b8', fontStyle: 'italic' }}>No warnings issued by this agency.</div>
              ) : (
                agencyOfficialAlerts.map(alert => (
                  <div key={alert.id} style={{ background: 'rgba(220, 38, 38, 0.15)', borderLeft: '3px solid #f87171', padding: '8px 10px', marginBottom: '6px', fontSize: '0.78rem' }}>
                    <strong style={{ display: 'block', color: '#ffffff' }}>{alert.headline}</strong>
                    <span style={{ color: '#cbd5e1' }}>{alert.description}</span>
                  </div>
                ))
              )}
            </div>

            {/* Agency Technical Forecasts */}
            <div style={{ marginBottom: '18px' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#38bdf8', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <CloudRain size={15} /> Technical Forecasts ({agencyForecasts.length}):
              </div>
              {agencyForecasts.length === 0 ? (
                <div style={{ fontSize: '0.78rem', color: '#94a3b8', fontStyle: 'italic' }}>No forecasts published by this agency.</div>
              ) : (
                agencyForecasts.map(fc => (
                  <div key={fc.id} style={{ background: 'rgba(56, 189, 248, 0.12)', borderLeft: '3px solid #38bdf8', padding: '8px 10px', marginBottom: '6px', fontSize: '0.78rem' }}>
                    <strong style={{ display: 'block', color: '#ffffff' }}>{fc.forecastType}</strong>
                    <span style={{ color: '#cbd5e1' }}>{fc.summary}</span>
                  </div>
                ))
              )}
            </div>

            {/* Agency Focal Persons */}
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#4ade80', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <UserCheck size={15} /> Agency Focal Officers:
              </div>
              {agencyFocalPersons.length === 0 ? (
                <div style={{ fontSize: '0.78rem', color: '#94a3b8', fontStyle: 'italic' }}>No focal officers explicitly mapped.</div>
              ) : (
                agencyFocalPersons.map(fp => (
                  <div key={fp.id} style={{ background: 'rgba(255,255,255,0.06)', padding: '10px', border: '1px solid rgba(255,255,255,0.1)', marginBottom: '8px', fontSize: '0.78rem' }}>
                    <div style={{ fontWeight: 700, color: '#ffffff' }}>{fp.name}</div>
                    <div style={{ color: '#38bdf8', fontSize: '0.72rem' }}>{fp.role}</div>
                    <div style={{ color: '#cbd5e1', fontSize: '0.72rem', marginTop: '4px' }}>
                      <Mail size={12} style={{ display: 'inline' }} /> {fp.email} | <Phone size={12} style={{ display: 'inline' }} /> {fp.phone}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : (
          /* SIDEBAR VIEW MODE 2: COUNTRY OVERVIEW */
          <div>
            {/* Header Title & Send Message Button */}
            <div style={{ borderBottom: '1px solid rgba(255,255,255,0.15)', paddingBottom: '14px', marginBottom: '16px' }}>
              <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#38bdf8', fontWeight: 700 }}>
                PARTNER COMMAND SIDEBAR
              </div>
              <h2 style={{ margin: '2px 0 10px 0', fontSize: '1.3rem', color: '#ffffff', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>{currentCountryPartner.flag}</span> {currentCountryPartner.country} Command
              </h2>

              <button
                onClick={() => setActiveMessageAgency(currentCountryPartner.primaryAgency)}
                style={{
                  width: '100%',
                  background: '#38bdf8',
                  color: '#0f172a',
                  border: 'none',
                  padding: '8px 12px',
                  borderRadius: '0px',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
              >
                <Send size={15} /> Send Message to {currentCountryPartner.primaryAgency.acronym} Command Desk
              </button>
            </div>

            {/* KPI METRIC CARDS OVERLAY */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' }}>
              
              <div style={{ background: 'rgba(220, 38, 38, 0.15)', border: '1px solid rgba(220, 38, 38, 0.3)', padding: '12px' }}>
                <div style={{ fontSize: '0.72rem', color: '#fca5a5', fontWeight: 600 }}>Active Country Warnings</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#f87171' }}>{countryOfficialAlerts.length}</div>
              </div>

              <div style={{ background: 'rgba(2, 132, 199, 0.15)', border: '1px solid rgba(2, 132, 199, 0.3)', padding: '12px' }}>
                <div style={{ fontSize: '0.72rem', color: '#7dd3fc', fontWeight: 600 }}>Incoming Agency Forecasts</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#38bdf8' }}>{countryForecasts.length}</div>
              </div>

              <div style={{ background: 'rgba(234, 88, 12, 0.15)', border: '1px solid rgba(234, 88, 12, 0.3)', padding: '12px' }}>
                <div style={{ fontSize: '0.72rem', color: '#fdba74', fontWeight: 600 }}>Agency Field Reports</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fb923c' }}>{countryReports.length}</div>
              </div>

              <div style={{ background: 'rgba(22, 163, 74, 0.15)', border: '1px solid rgba(22, 163, 74, 0.3)', padding: '12px' }}>
                <div style={{ fontSize: '0.72rem', color: '#86efac', fontWeight: 600 }}>Partner Telemetry Health</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#4ade80' }}>98.8%</div>
              </div>

            </div>

            {/* ASSOCIATED TECHNICAL AGENCIES LIST */}
            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#38bdf8', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Database size={16} /> Associated Agencies in {currentCountryPartner.country}:
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {currentCountryPartner.subPartners.map(sub => (
                  <div
                    key={sub.id}
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      padding: '12px',
                      transition: 'all 0.15s'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                      <span style={{ background: '#0284c7', color: '#fff', fontSize: '0.72rem', fontWeight: 700, padding: '2px 6px' }}>
                        {sub.acronym}
                      </span>
                      <span style={{ color: '#4ade80', fontSize: '0.72rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <CheckCircle2 size={13} /> {sub.stats.dataReliabilityScore}% Score
                      </span>
                    </div>

                    <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#ffffff' }}>
                      {sub.name}
                    </div>

                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <button
                        onClick={() => setSelectedAgencyDetail(sub)}
                        style={{ background: 'none', border: 'none', color: '#38bdf8', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '2px', padding: 0 }}
                      >
                        View Console <ChevronRight size={13} />
                      </button>

                      <button
                        onClick={() => setActiveMessageAgency(sub)}
                        style={{ background: 'rgba(56, 189, 248, 0.2)', color: '#ffffff', border: '1px solid rgba(56, 189, 248, 0.4)', padding: '3px 8px', fontSize: '0.7rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                      >
                        <Send size={12} /> Message
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* DESIGNATED FOCAL PERSONS LIST */}
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#4ade80', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <UserCheck size={16} /> Country Focal Officers:
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {countryFocalPersons.length === 0 ? (
                  <div style={{ fontSize: '0.78rem', color: '#94a3b8', fontStyle: 'italic' }}>No focal officers registered for this state.</div>
                ) : (
                  countryFocalPersons.map(fp => (
                    <div key={fp.id} style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', padding: '10px', fontSize: '0.78rem' }}>
                      <div style={{ fontWeight: 700, color: '#ffffff' }}>{fp.name}</div>
                      <div style={{ color: '#38bdf8', fontSize: '0.72rem' }}>{fp.role}</div>
                      <div style={{ color: '#cbd5e1', fontSize: '0.72rem', marginTop: '4px' }}>
                        <Mail size={12} style={{ display: 'inline' }} /> {fp.email} | <Phone size={12} style={{ display: 'inline' }} /> {fp.phone}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 4. DEDICATED AGENCY DATA UPLOAD MODAL */}
      {isAgencyUploadModalOpen && selectedAgencyDetail && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          justify: 'center',
          alignItems: 'center',
          zIndex: 2000,
          padding: '20px'
        }}>
          <div style={{
            background: '#ffffff',
            borderRadius: '0px',
            maxWidth: '520px',
            width: '100%',
            padding: '28px',
            border: '1px solid #c7d9f5',
            position: 'relative'
          }}>
            <button
              onClick={() => setIsAgencyUploadModalOpen(false)}
              style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}
            >
              <X size={20} />
            </button>

            <div style={{ fontSize: '0.75rem', color: '#0284c7', fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px' }}>
              {selectedAgencyDetail.acronym} DATA DISPATCH PORTAL
            </div>
            <h3 style={{ margin: '0 0 4px 0', fontSize: '1.25rem', color: 'var(--text-title)', fontWeight: 600 }}>
              Upload Telemetry &amp; Forecast Data
            </h3>
            <p style={{ margin: '0 0 18px 0', fontSize: '0.85rem', color: '#64748b' }}>
              Publish new sensor readings, weather models, or hydrological reports for all ECOWAS stakeholders to see.
            </p>

            <form onSubmit={handleAgencyUploadSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '4px' }}>
                  Data Type Category
                </label>
                <select
                  value={newAgencyUpload.dataType}
                  onChange={(e) => setNewAgencyUpload({ ...newAgencyUpload, dataType: e.target.value })}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '0px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                >
                  <option value="telemetry_reading">Telemetry Station Sensor Ingest (AWS / River Gauge)</option>
                  <option value="forecast">Official Weather / Hydro Model Forecast</option>
                  <option value="bulletin">Agency Incident Bulletin &amp; Field Report</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '4px' }}>
                  Title / Subject Headline
                </label>
                <input
                  type="text"
                  placeholder="e.g. River Niger Hydro Station Water Level Reading (13.4m)"
                  value={newAgencyUpload.title}
                  onChange={(e) => setNewAgencyUpload({ ...newAgencyUpload, title: e.target.value })}
                  required
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '0px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '4px' }}>
                  Technical Summary &amp; Model Readings
                </label>
                <textarea
                  rows={3}
                  placeholder="Enter detailed telemetry data, peak discharge velocity, or forecast model precision..."
                  value={newAgencyUpload.summary}
                  onChange={(e) => setNewAgencyUpload({ ...newAgencyUpload, summary: e.target.value })}
                  required
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '0px', border: '1px solid #cbd5e1', fontSize: '0.9rem', resize: 'vertical' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setIsAgencyUploadModalOpen(false)}
                  style={{ background: '#f0f5ff', color: '#475569', border: '1px solid #c7d9f5', padding: '10px 18px', borderRadius: '0px', fontWeight: 600, cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ background: '#0f172a', color: '#ffffff', border: 'none', padding: '10px 20px', borderRadius: '0px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <Send size={16} /> Publish Telemetry Feed
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. DIRECT EMERGENCY DISPATCH MESSAGE MODAL */}
      {activeMessageAgency && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          justify: 'center',
          alignItems: 'center',
          zIndex: 2000,
          padding: '20px'
        }}>
          <div style={{
            background: '#ffffff',
            borderRadius: '0px',
            maxWidth: '520px',
            width: '100%',
            padding: '28px',
            border: '1px solid #c7d9f5',
            position: 'relative'
          }}>
            <button
              onClick={() => setActiveMessageAgency(null)}
              style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}
            >
              <X size={20} />
            </button>

            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#38bdf8', fontWeight: 700, marginBottom: '4px' }}>
              DIRECT EMERGENCY DESK DISPATCH
            </div>
            <h3 style={{ margin: '0 0 6px 0', fontSize: '1.25rem', color: '#0f172a', fontWeight: 600 }}>
              Transmit Directive to {activeMessageAgency.acronym || activeMessageAgency.name} ({currentCountryPartner.country})
            </h3>
            <p style={{ margin: '0 0 18px 0', fontSize: '0.85rem', color: '#64748b' }}>
              Recipient Agency HQ: <strong>{activeMessageAgency.name}</strong>
            </p>

            <form onSubmit={handleSendMessageSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '4px', color: '#334155' }}>
                  Directive Priority Level
                </label>
                <select
                  value={dispatchPriority}
                  onChange={(e) => setDispatchPriority(e.target.value)}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '0px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                >
                  <option value="Flash Alert">Flash Alert (Immediate Emergency Action)</option>
                  <option value="Telemetry Synchronization Request">Telemetry Stream Synchronization Request</option>
                  <option value="Situational Briefing">Situational Briefing &amp; Data Inquiry</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '4px', color: '#334155' }}>
                  Official Instruction / Message Content
                </label>
                <textarea
                  rows={4}
                  placeholder="Type official directive to agency command desk..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  required
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '0px', border: '1px solid #cbd5e1', fontSize: '0.9rem', resize: 'vertical' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setActiveMessageAgency(null)}
                  style={{ background: '#f0f5ff', color: '#475569', border: '1px solid #c7d9f5', padding: '10px 18px', borderRadius: '0px', fontWeight: 600, cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ background: '#0f172a', color: '#ffffff', border: 'none', padding: '10px 20px', borderRadius: '0px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <Send size={16} /> Transmit Message
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
