import React, { useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Polygon, Popup, Tooltip } from 'react-leaflet';
import {
  PARTNERS_AGENCIES,
  ECOWAS_COUNTRIES,
  OFFICIAL_ALERTS,
  AGENCY_REPORTS,
  FOCAL_PERSONS
} from '../services/ecowasData';
import { getGeoJsonPolygonLatLngs } from '../services/ecowasGeoJson';
import {
  Building2,
  ShieldAlert,
  Users,
  Send,
  FileText,
  X,
  ShieldCheck,
  Info,
  Sun,
  Moon
} from 'lucide-react';

export default function CountryAgenciesPage({ userSession }) {
  const countryId = userSession?.countryId || 'nigeria';
  const [isDarkMode, setIsDarkMode] = useState(true);

  const currentPartner = PARTNERS_AGENCIES.find(
    p => p.id === countryId || p.country.toLowerCase() === countryId.toLowerCase()
  ) || PARTNERS_AGENCIES[0];

  const currentCountry = ECOWAS_COUNTRIES.find(
    c => c.id === countryId || c.code.toLowerCase() === currentPartner.countryCode.toLowerCase()
  ) || ECOWAS_COUNTRIES[0];

  // Master Agencies List for this country (Lead Agency + Sub-Partners)
  const countryAgencies = [
    {
      id: currentPartner.primaryAgency?.id || 'lead-agency',
      alias: currentPartner.primaryAgency?.acronym || 'NEMA',
      name: currentPartner.primaryAgency?.name || `${currentPartner.country} Emergency Authority`,
      role: currentPartner.primaryAgency?.role || 'Lead National Disaster Management Authority',
      hq: currentPartner.primaryAgency?.hq || `${currentPartner.country} Capital`,
      contact: currentPartner.primaryAgency?.contact || `eoc@${currentPartner.countryCode.toLowerCase()}.ecowas.int`,
      leadOfficer: 'Director General',
      personnel: currentPartner.primaryAgency?.personnel || '1,800+ Responders',
      telemetryStreams: 8,
      status: 'Active Command',
      isPrimary: true
    },
    ...(currentPartner.subPartners || []).map(sp => ({
      id: sp.id,
      alias: sp.acronym,
      name: sp.name,
      role: sp.type || 'Sub-Agency / Telemetry Provider',
      hq: sp.hq || `${currentPartner.country} EOC`,
      contact: sp.contact || `info@${sp.acronym.toLowerCase()}.${currentPartner.countryCode.toLowerCase()}.gov`,
      leadOfficer: sp.leadOfficer || 'Chief Analyst',
      personnel: '450+ Field Officers',
      telemetryStreams: sp.telemetryFeeds?.length || 4,
      status: 'Active Feed',
      isPrimary: false
    }))
  ];

  // Active Selected Agency Alias (default to first agency)
  const [selectedAgencyAlias, setSelectedAgencyAlias] = useState(countryAgencies[0].alias);

  // Modals State
  const [activeMessageAgency, setActiveMessageAgency] = useState(null);
  const [messageText, setMessageText] = useState('');
  const [messagePriority, setMessagePriority] = useState('Flash Alert');

  const [activeRequestReportAgency, setActiveRequestReportAgency] = useState(null);
  const [requestReportType, setRequestReportType] = useState('Flash Flood SitRep');

  // Success Notification Toast
  const [actionSuccessMsg, setActionSuccessMsg] = useState('');

  const selectedAgency = countryAgencies.find(
    a => a.alias.toLowerCase() === selectedAgencyAlias.toLowerCase()
  ) || countryAgencies[0];

  // Country Center & GIS Polygon shape for Leaflet
  const countryCenter = currentCountry?.coords ? [currentCountry.coords.lat, currentCountry.coords.lng] : [9.0820, 8.6753];
  const countryZoom = currentCountry?.zoomLevel ? Math.max(5.8, currentCountry.zoomLevel + 0.5) : 6.2;
  const polygonCoords = currentCountry ? getGeoJsonPolygonLatLngs(currentCountry.id) : null;

  // Filter Warnings given by this selected agency (or all for lead agency)
  const agencyWarnings = OFFICIAL_ALERTS.filter(a =>
    a.country.toLowerCase() === currentPartner.country.toLowerCase() &&
    (a.issuedBy.toLowerCase().includes(selectedAgency.alias.toLowerCase()) || selectedAgency.isPrimary)
  );

  // Filter Reports given by this selected agency
  const agencyReports = AGENCY_REPORTS.filter(r =>
    r.country.toLowerCase() === currentPartner.country.toLowerCase() &&
    (r.agency.toLowerCase().includes(selectedAgency.alias.toLowerCase()) || selectedAgency.isPrimary)
  );

  // Focal Persons for this country & agency
  const countryFocalPersons = FOCAL_PERSONS.filter(fp =>
    fp.country.toLowerCase().includes(currentPartner.country.toLowerCase()) ||
    currentPartner.country.toLowerCase().includes(fp.country.toLowerCase())
  );

  const agencyFocalPersons = countryFocalPersons.filter(fp =>
    fp.institution.toLowerCase().includes(selectedAgency.alias.toLowerCase()) ||
    fp.role.toLowerCase().includes(selectedAgency.alias.toLowerCase()) ||
    selectedAgency.isPrimary
  ).length > 0 ? countryFocalPersons.filter(fp =>
    fp.institution.toLowerCase().includes(selectedAgency.alias.toLowerCase()) ||
    fp.role.toLowerCase().includes(selectedAgency.alias.toLowerCase()) ||
    selectedAgency.isPrimary
  ) : countryFocalPersons;

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'Red Alert': case 'Critical': case 'Critical Emergency': return '#DC2626';
      case 'Orange Warning': case 'High Emergency': case 'Severe': return '#EA580C';
      case 'Watch': case 'Moderate': return '#D97706';
      default: return '#16A34A';
    }
  };

  const handleSendMessageSubmit = (e) => {
    e.preventDefault();
    if (!messageText) return;
    setActionSuccessMsg(`Operational message dispatched to ${activeMessageAgency.alias} Command Desk!`);
    setTimeout(() => {
      setActiveMessageAgency(null);
      setMessageText('');
      setActionSuccessMsg('');
    }, 2200);
  };

  const handleRequestReportSubmit = (e) => {
    e.preventDefault();
    setActionSuccessMsg(`Official SitRep report request issued to ${activeRequestReportAgency.alias}!`);
    setTimeout(() => {
      setActiveRequestReportAgency(null);
      setActionSuccessMsg('');
    }, 2200);
  };

  return (
    <div style={{
      width: '100%',
      height: 'calc(133.333333vh - 76px)',
      display: 'flex',
      flexDirection: 'column',
      background: '#0f172a',
      fontFamily: 'Inter, system-ui, sans-serif',
      position: 'relative',
      overflow: 'hidden'
    }}>

      {/* 1. FLOATING BEAUTIFUL AGENCY ALIAS FILTER BAR */}
      <div style={{
        margin: '14px 20px 10px',
        padding: '12px 22px',
        borderRadius: '16px',
        background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.94) 0%, rgba(30, 41, 59, 0.96) 100%)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(56, 189, 248, 0.25)',
        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '14px',
        zIndex: 500
      }}>
        {/* Left Title Label */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            background: 'rgba(56, 189, 248, 0.18)',
            border: '1px solid #38bdf8',
            color: '#38bdf8',
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Building2 size={20} />
          </div>

          <div>
            <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#38bdf8', fontWeight: 800 }}>
              {currentPartner.flag} {currentPartner.country} Agencies Command
            </div>
            <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#ffffff' }}>
              Sub-Agencies & Operational Desks
            </div>
          </div>
        </div>

        {/* Agency Alias Switcher Buttons */}
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', overflowX: 'auto', padding: '2px 0' }}>
          {countryAgencies.map(agency => {
            const isSelected = agency.alias.toLowerCase() === selectedAgencyAlias.toLowerCase();
            const warningCount = OFFICIAL_ALERTS.filter(a =>
              a.country.toLowerCase() === currentPartner.country.toLowerCase() &&
              (a.issuedBy.toLowerCase().includes(agency.alias.toLowerCase()) || agency.isPrimary)
            ).length;

            return (
              <button
                key={agency.id}
                onClick={() => setSelectedAgencyAlias(agency.alias)}
                style={{
                  padding: '9px 18px',
                  borderRadius: '12px',
                  border: isSelected ? '1.5px solid #38bdf8' : '1px solid rgba(255, 255, 255, 0.12)',
                  background: isSelected
                    ? 'linear-gradient(135deg, rgba(2, 132, 199, 0.35) 0%, rgba(15, 23, 42, 0.9) 100%)'
                    : 'rgba(30, 41, 59, 0.65)',
                  color: isSelected ? '#ffffff' : '#cbd5e1',
                  fontSize: '0.84rem',
                  fontWeight: isSelected ? 800 : 600,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: isSelected ? '0 4px 14px rgba(56, 189, 248, 0.25)' : 'none',
                  transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
              >
                <span>{agency.alias}</span>
                
                {agency.isPrimary ? (
                  <span style={{ background: '#38bdf8', color: '#0f172a', fontSize: '0.62rem', fontWeight: 800, padding: '2px 6px', borderRadius: '4px' }}>
                    LEAD
                  </span>
                ) : (
                  <span style={{ background: isSelected ? '#0284c7' : 'rgba(255,255,255,0.1)', color: '#ffffff', fontSize: '0.68rem', fontWeight: 800, padding: '2px 6px', borderRadius: '4px' }}>
                    {warningCount} Alerts
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>


      {/* 2. MAIN SPLIT VIEWPORT: LEAFLET MAP + RIGHT SIDEBAR WITH CONDITIONAL ACTION BUTTONS */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', flex: 1, position: 'relative', overflow: 'hidden' }}>
        
        {/* LEFT: LEAFLET MAP SHOWING WARNINGS & REPORTS GIVEN BY SELECTED AGENCY */}
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          <MapContainer
            center={countryCenter}
            zoom={countryZoom}
            minZoom={5.0}
            maxZoom={11}
            style={{ width: '100%', height: '100%', background: isDarkMode ? '#0f172a' : '#f8fafc' }}
            zoomControl={true}
          >
            <TileLayer
              url={isDarkMode ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"}
              attribution='&copy; <a href="https://carto.com/">CARTO</a> | ECOWAS E-MHEWS'
            />

            {/* Official Country Boundary Shape Polygon */}
            {polygonCoords && (
              <Polygon
                positions={polygonCoords}
                pathOptions={{
                  color: '#38bdf8',
                  fillColor: '#0284c7',
                  fillOpacity: 0.16,
                  weight: 2.5
                }}
              />
            )}

            {/* PLOT AGENCY WARNINGS ON MAP WITH HOVER TOOLTIPS */}
            {agencyWarnings.map((warn, idx) => {
              const dotColor = getSeverityColor(warn.severity);
              const lat = (currentCountry.coords?.lat || 9.0) + (idx * 0.35 - 0.15);
              const lng = (currentCountry.coords?.lng || 8.0) + (idx * 0.45 - 0.2);

              return (
                <CircleMarker
                  key={`warn-dot-${warn.id}`}
                  center={[lat, lng]}
                  radius={13}
                  pathOptions={{
                    color: '#ffffff',
                    fillColor: dotColor,
                    fillOpacity: 0.95,
                    weight: 3
                  }}
                >
                  {/* HOVER TOOLTIP */}
                  <Tooltip direction="top" offset={[0, -12]} opacity={1.0} sticky={true}>
                    <div style={{ padding: '4px', maxWidth: '280px', wordBreak: 'break-word', whiteSpace: 'normal', fontFamily: 'Inter, sans-serif' }}>
                      <div style={{ fontSize: '0.68rem', fontWeight: 800, color: dotColor, textTransform: 'uppercase' }}>
                        {warn.severity} — {warn.hazard}
                      </div>
                      <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#ffffff', margin: '2px 0', lineHeight: 1.3 }}>
                        {warn.headline}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#cbd5e1' }}>
                        Agency: {warn.issuedBy}
                      </div>
                    </div>
                  </Tooltip>

                  {/* CLICK POPUP */}
                  <Popup className="custom-leaflet-popup">
                    <div style={{ padding: '8px', minWidth: '240px', fontFamily: 'Inter, sans-serif' }}>
                      <span style={{ background: dotColor, color: '#fff', fontSize: '0.7rem', fontWeight: 800, padding: '3px 8px', borderRadius: '4px' }}>
                        {warn.severity} — {warn.hazard}
                      </span>
                      <h4 style={{ fontWeight: 800, fontSize: '0.96rem', color: '#0f172a', margin: '6px 0 4px' }}>
                        {warn.headline}
                      </h4>
                      <p style={{ fontSize: '0.8rem', color: '#475569', margin: '0 0 8px', lineHeight: 1.4 }}>
                        {warn.description}
                      </p>
                      <div style={{ fontSize: '0.78rem', color: '#dc2626', fontWeight: 700 }}>
                        Action: {warn.actionRequired}
                      </div>
                    </div>
                  </Popup>
                </CircleMarker>
              );
            })}

            {/* PLOT AGENCY REPORTS ON MAP WITH HOVER TOOLTIPS */}
            {agencyReports.map((rep, idx) => {
              const lat = (currentCountry.coords?.lat || 9.0) - (idx * 0.3 - 0.1);
              const lng = (currentCountry.coords?.lng || 8.0) + (idx * 0.35 - 0.1);

              return (
                <CircleMarker
                  key={`rep-dot-${rep.id}`}
                  center={[lat, lng]}
                  radius={10}
                  pathOptions={{
                    color: '#ffffff',
                    fillColor: '#0284c7',
                    fillOpacity: 0.9,
                    weight: 2
                  }}
                >
                  {/* HOVER TOOLTIP */}
                  <Tooltip direction="top" offset={[0, -10]} opacity={1.0} sticky={true}>
                    <div style={{ padding: '4px', maxWidth: '260px', wordBreak: 'break-word', whiteSpace: 'normal', fontFamily: 'Inter, sans-serif' }}>
                      <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#38bdf8', textTransform: 'uppercase' }}>
                        {rep.agency || selectedAgency.alias} Report
                      </div>
                      <div style={{ fontWeight: 800, fontSize: '0.84rem', color: '#ffffff', margin: '2px 0' }}>
                        {rep.title}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#cbd5e1' }}>
                        Reporter: {rep.reporter}
                      </div>
                    </div>
                  </Tooltip>

                  <Popup className="custom-leaflet-popup">
                    <div style={{ padding: '8px', minWidth: '220px', fontFamily: 'Inter, sans-serif' }}>
                      <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#0f172a', margin: '0 0 4px' }}>
                        {rep.title}
                      </div>
                      <p style={{ fontSize: '0.8rem', color: '#475569', margin: '0 0 6px' }}>
                        {rep.summary}
                      </p>
                      <div style={{ fontSize: '0.74rem', color: '#059669', fontWeight: 700 }}>
                        ✓ {rep.status}
                      </div>
                    </div>
                  </Popup>
                </CircleMarker>
              );
            })}
          </MapContainer>

          {/* Map Overlay Badge */}
          <div style={{
            position: 'absolute',
            top: '16px',
            left: '16px',
            zIndex: 400,
            background: 'rgba(15, 23, 42, 0.9)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '10px',
            padding: '8px 14px',
            color: '#ffffff',
            fontSize: '0.78rem',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <span style={{ fontWeight: 800, color: '#38bdf8' }}>{selectedAgency.alias} Map Feed:</span>
            <span>Hover markers for warning & report details</span>
            
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              style={{
                marginLeft: '8px',
                padding: '5px 10px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: 700,
                fontSize: '0.74rem',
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
                  <Sun size={13} color="#f59e0b" />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon size={13} color="#38bdf8" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>
          </div>
        </div>


        {/* RIGHT SIDEBAR: AGENCY PROFILE, ACTION BUTTONS (DISABLED/HIDDEN FOR OWN LEAD AGENCY!), ANALYTICS NUMBERS & FOCAL PERSONS */}
        <div style={{
          background: '#0f172a',
          borderLeft: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          overflowY: 'auto',
          padding: '24px 20px',
          color: '#ffffff',
          gap: '20px'
        }}>
          
          {/* Selected Agency Header */}
          <div>
            <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#38bdf8', fontWeight: 800 }}>
              Agency Analytics Command
            </div>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff', margin: '4px 0 2px' }}>
              {selectedAgency.alias}
            </h2>
            <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
              {selectedAgency.name}
            </div>
          </div>

          {/* ACTION BUTTONS RULE: YOU CANNOT SEND A MESSAGE OR REQUEST REPORT TO YOURSELF (LEAD AGENCY)! */}
          {selectedAgency.isPrimary ? (
            <div style={{
              padding: '12px 16px',
              borderRadius: '12px',
              background: 'rgba(56, 189, 248, 0.12)',
              border: '1.5px dashed #38bdf8',
              color: '#38bdf8',
              fontSize: '0.82rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              textAlign: 'center'
            }}>
              <ShieldCheck size={18} />
              <span>Primary Lead Command (Your Agency Desk)</span>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                onClick={() => setActiveMessageAgency(selectedAgency)}
                style={{
                  width: '100%',
                  padding: '11px 16px',
                  borderRadius: '10px',
                  border: '1.5px solid #38bdf8',
                  background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.2) 0%, rgba(2, 132, 199, 0.3) 100%)',
                  color: '#38bdf8',
                  fontSize: '0.84rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 14px rgba(56, 189, 248, 0.15)',
                  transition: 'all 0.2s'
                }}
              >
                <Send size={16} /> Send Message to {selectedAgency.alias}
              </button>

              <button
                onClick={() => setActiveRequestReportAgency(selectedAgency)}
                style={{
                  width: '100%',
                  padding: '11px 16px',
                  borderRadius: '10px',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  background: 'rgba(30, 41, 59, 0.7)',
                  color: '#ffffff',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  transition: 'all 0.2s'
                }}
              >
                <FileText size={16} color="#38bdf8" /> Request SitRep from {selectedAgency.alias}
              </button>
            </div>
          )}

          {/* 1. ANALYTICS NUMBERS CARDS */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div style={{ background: 'rgba(30, 41, 59, 0.6)', padding: '14px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ fontSize: '0.72rem', color: '#94a3b8', textTransform: 'uppercase', fontWeight: 700 }}>Warnings Given</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ef4444', marginTop: '4px' }}>
                {agencyWarnings.length}
              </div>
              <div style={{ fontSize: '0.7rem', color: '#cbd5e1', marginTop: '2px' }}>Official alerts</div>
            </div>

            <div style={{ background: 'rgba(30, 41, 59, 0.6)', padding: '14px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ fontSize: '0.72rem', color: '#94a3b8', textTransform: 'uppercase', fontWeight: 700 }}>Reports Given</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#38bdf8', marginTop: '4px' }}>
                {agencyReports.length}
              </div>
              <div style={{ fontSize: '0.7rem', color: '#cbd5e1', marginTop: '2px' }}>Field SitReps</div>
            </div>

            <div style={{ background: 'rgba(30, 41, 59, 0.6)', padding: '14px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ fontSize: '0.72rem', color: '#94a3b8', textTransform: 'uppercase', fontWeight: 700 }}>Telemetry Feeds</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#10b981', marginTop: '4px' }}>
                {selectedAgency.telemetryStreams}
              </div>
              <div style={{ fontSize: '0.7rem', color: '#cbd5e1', marginTop: '2px' }}>Active sensors</div>
            </div>

            <div style={{ background: 'rgba(30, 41, 59, 0.6)', padding: '14px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ fontSize: '0.72rem', color: '#94a3b8', textTransform: 'uppercase', fontWeight: 700 }}>Personnel</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fbbf24', marginTop: '4px' }}>
                {selectedAgency.personnel}
              </div>
              <div style={{ fontSize: '0.7rem', color: '#cbd5e1', marginTop: '2px' }}>Field Responders</div>
            </div>
          </div>

          {/* 2. AGENCY FOCAL PERSONS LIST */}
          <div style={{ paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <h3 style={{ fontSize: '0.98rem', fontWeight: 800, color: '#ffffff', margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Users size={16} color="#38bdf8" /> {selectedAgency.alias} Focal Persons ({agencyFocalPersons.length})
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {agencyFocalPersons.map(fp => (
                <div
                  key={fp.id}
                  style={{
                    background: 'rgba(30, 41, 59, 0.5)',
                    borderRadius: '10px',
                    padding: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <img
                      src={fp.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}
                      alt={fp.name}
                      style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover', border: '1.5px solid #38bdf8' }}
                    />
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.86rem', color: '#ffffff' }}>{fp.name}</div>
                      <div style={{ fontSize: '0.74rem', color: '#38bdf8', fontWeight: 600 }}>{fp.role}</div>
                    </div>
                  </div>

                  <div style={{ fontSize: '0.74rem', color: '#cbd5e1', display: 'flex', flexDirection: 'column', gap: '2px', marginTop: '4px' }}>
                    <div>✉️ {fp.email}</div>
                    <div>📞 {fp.phone}</div>
                  </div>

                  <div style={{ fontSize: '0.7rem', color: '#4ade80', fontWeight: 700, marginTop: '2px' }}>
                    ● {fp.status}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* MODAL 1: SEND OPERATIONAL MESSAGE */}
      {activeMessageAgency && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(15, 23, 42, 0.75)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px'
        }}>
          <div style={{ background: '#ffffff', borderRadius: '20px', maxWidth: '480px', width: '100%', padding: '28px 32px', border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                Message {activeMessageAgency.alias} Command
              </h3>
              <button onClick={() => setActiveMessageAgency(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSendMessageSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Priority Level</label>
                <select value={messagePriority} onChange={(e) => setMessagePriority(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem', fontWeight: 700 }}>
                  <option value="Flash Alert">Flash Alert (High Priority)</option>
                  <option value="Operational Advisory">Operational Advisory</option>
                  <option value="Routine Query">Routine Direct Query</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Message Body *</label>
                <textarea rows={4} placeholder="Type operational instructions or query for sub-agency commander..." value={messageText} onChange={(e) => setMessageText(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem', fontFamily: 'inherit' }} required />
              </div>

              {actionSuccessMsg ? (
                <div style={{ padding: '10px', borderRadius: '8px', background: '#dcfce7', color: '#15803d', fontSize: '0.82rem', fontWeight: 700, textAlign: 'center' }}>
                  {actionSuccessMsg}
                </div>
              ) : (
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                  <button type="button" onClick={() => setActiveMessageAgency(null)} style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#fff', color: '#334155', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
                  <button type="submit" style={{ padding: '10px 22px', borderRadius: '8px', border: 'none', background: '#0284c7', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>Dispatch Message</button>
                </div>
              )}
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: REQUEST FIELD SITREP REPORT */}
      {activeRequestReportAgency && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(15, 23, 42, 0.75)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px'
        }}>
          <div style={{ background: '#ffffff', borderRadius: '20px', maxWidth: '480px', width: '100%', padding: '28px 32px', border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                Request Field SitRep from {activeRequestReportAgency.alias}
              </h3>
              <button onClick={() => setActiveRequestReportAgency(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleRequestReportSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Report Type Requested</label>
                <select value={requestReportType} onChange={(e) => setRequestReportType(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem', fontWeight: 700 }}>
                  <option value="Flash Flood SitRep">Flash Flood Rapid Assessment SitRep</option>
                  <option value="Displaced IDP Report">Displaced Persons Shelter Status Report</option>
                  <option value="Damage Assessment">Infrastructure Damage Assessment Report</option>
                </select>
              </div>

              {actionSuccessMsg ? (
                <div style={{ padding: '10px', borderRadius: '8px', background: '#dcfce7', color: '#15803d', fontSize: '0.82rem', fontWeight: 700, textAlign: 'center' }}>
                  {actionSuccessMsg}
                </div>
              ) : (
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                  <button type="button" onClick={() => setActiveRequestReportAgency(null)} style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#fff', color: '#334155', fontWeight: 600, cursor: 'pointer' }}>Cancel</button>
                  <button type="submit" style={{ padding: '10px 22px', borderRadius: '8px', border: 'none', background: '#0284c7', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>Dispatch SitRep Request</button>
                </div>
              )}
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
