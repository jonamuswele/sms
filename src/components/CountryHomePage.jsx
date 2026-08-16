import React, { useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Polygon, Popup, Tooltip } from 'react-leaflet';
import {
  PARTNERS_AGENCIES,
  ECOWAS_COUNTRIES,
  OFFICIAL_ALERTS
} from '../services/ecowasData';
import { getGeoJsonPolygonLatLngs } from '../services/ecowasGeoJson';
import {
  Radio,
  ShieldAlert,
  Users,
  Building2,
  Sun,
  Moon
} from 'lucide-react';

export default function CountryHomePage({ userSession, onNavigateTab }) {
  const partnerCountryId = userSession?.countryId || 'nigeria';
  const isAgency = userSession?.role === 'agency';
  const agencyAlias = userSession?.primaryAgencyAcronym || userSession?.agencyName || '';

  const currentPartner = PARTNERS_AGENCIES.find(
    p => p.id === partnerCountryId || p.country.toLowerCase() === partnerCountryId.toLowerCase()
  ) || PARTNERS_AGENCIES[0];

  const currentCountry = ECOWAS_COUNTRIES.find(
    c => c.id === partnerCountryId || c.code.toLowerCase() === currentPartner.countryCode.toLowerCase()
  ) || ECOWAS_COUNTRIES[0];

  // Country Warnings & Hazards State — scoped to Agency if logged in as Regular Agency!
  const [allCountryWarnings] = useState(() =>
    OFFICIAL_ALERTS.filter(a => a.country.toLowerCase() === currentPartner.country.toLowerCase())
  );

  // Dark mode or light mode for the map
  const [isDarkMode, setIsDarkMode] = useState(true);

  const countryWarnings = isAgency
    ? allCountryWarnings.filter(w =>
        w.issuedBy.toLowerCase().includes(agencyAlias.toLowerCase()) ||
        agencyAlias.toLowerCase().includes(w.issuedBy.toLowerCase())
      )
    : allCountryWarnings;

  const rawHazards = currentCountry?.activeHazards || [];
  const activeHazards = isAgency
    ? rawHazards.filter((h, idx) => idx === 0 || h.type.toLowerCase().includes('flood') || h.type.toLowerCase().includes('weather'))
    : rawHazards;

  const agencyAffectedEstimate = countryWarnings.reduce((acc, w) => acc + (w.affectedEstimate || 0), 0) ||
    (activeHazards.reduce((acc, h) => acc + (h.affected || 0), 0) || 45000);

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'Red Alert': case 'Critical': return '#DC2626';
      case 'Orange Warning': case 'High Emergency': case 'Severe': return '#EA580C';
      case 'Watch': case 'Moderate': return '#D97706';
      default: return '#16A34A';
    }
  };

  // Map settings: Locked around member country coordinates with max bounds and min/max zoom limits
  const countryCenter = currentCountry?.coords ? [currentCountry.coords.lat, currentCountry.coords.lng] : [9.0820, 8.6753];
  const countryZoom = currentCountry?.zoomLevel ? Math.max(5.8, currentCountry.zoomLevel + 0.5) : 6.2;
  const polygonCoords = currentCountry ? getGeoJsonPolygonLatLngs(currentCountry.id) : null;

  // Strict bounding box locking around country
  const countryBounds = [
    [countryCenter[0] - 6.0, countryCenter[1] - 8.0],
    [countryCenter[0] + 6.0, countryCenter[1] + 8.0]
  ];

  // Live Ticker Bar Text
  const tickerText = countryWarnings.length > 0
    ? countryWarnings.map(w => `🚨 ${w.headline} (Severity: ${w.severity}) — Action Required: ${w.actionRequired}`).join('   —   ')
    : `🟢 MONITORED HAZARD ZONES OPERATIONAL — NO ACTIVE ALERTS FOR ${isAgency ? agencyAlias : currentPartner.country.toUpperCase()}`;

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: 'calc(133.333333vh - 76px)',
      background: '#0f172a',
      overflow: 'hidden',
      fontFamily: 'Inter, system-ui, sans-serif'
    }}>
      
      {/* 1. FLOATING TOP SCROLLING LIVE TICKER BAR (RENAMED BADGE TO JUST "LIVE", Z-INDEX 500) */}
      <div style={{
        position: 'absolute',
        top: '12px',
        left: '16px',
        right: '16px',
        zIndex: 500,
        background: 'rgba(15, 23, 42, 0.92)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(220, 38, 38, 0.4)',
        borderRadius: '12px',
        padding: '8px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        boxShadow: '0 8px 25px rgba(0,0,0,0.4)',
        overflow: 'hidden'
      }}>
        {/* TICKER BADGE RENAMED TO JUST "LIVE" */}
        <div style={{
          background: '#dc2626',
          color: '#ffffff',
          padding: '4px 10px',
          borderRadius: '6px',
          fontSize: '0.72rem',
          fontWeight: 800,
          whiteSpace: 'nowrap',
          display: 'flex',
          alignItems: 'center',
          gap: '6px'
        }}>
          <Radio size={13} className="pulse-icon" /> LIVE
        </div>

        <div style={{ overflow: 'hidden', whiteSpace: 'nowrap', width: '100%', fontSize: '0.82rem', color: '#fecdd3', fontWeight: 600 }}>
          <marquee behavior="scroll" direction="left" scrollamount="5">
            {tickerText}
          </marquee>
        </div>
      </div>


      {/* 2. HORIZONTAL MAP LEGEND ON TOP LEFT UNDER LIVE TICKER (Z-INDEX 500) */}
      <div style={{
        position: 'absolute',
        top: '58px',
        left: '16px',
        zIndex: 500,
        background: 'rgba(15, 23, 42, 0.92)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        borderRadius: '10px',
        padding: '8px 16px',
        color: '#ffffff',
        boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: '16px',
        fontSize: '0.76rem'
      }}>
        <div style={{ fontWeight: 800, color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          Legend:
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#DC2626', boxShadow: '0 0 8px #DC2626' }} />
          <span style={{ fontWeight: 600 }}>Red Alert</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#EA580C', boxShadow: '0 0 8px #EA580C' }} />
          <span style={{ fontWeight: 600 }}>Orange Warning</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#D97706' }} />
          <span style={{ fontWeight: 600 }}>Amber Watch</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#16A34A' }} />
          <span style={{ fontWeight: 600 }}>Normal Zone</span>
        </div>
      </div>


      {/* 3. FLOATING RIGHT HUD STAT OVERLAY BOX (Z-INDEX 500) */}
      <div style={{
        position: 'absolute',
        top: '70px',
        right: '24px',
        zIndex: 500,
        background: 'rgba(15, 23, 42, 0.92)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.15)',
        borderRadius: '16px',
        padding: '16px 20px',
        boxShadow: '0 12px 32px rgba(0,0,0,0.5)',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        minWidth: '260px',
        color: '#ffffff'
      }}>
        <div style={{ fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#38bdf8', fontWeight: 800, borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>{isAgency ? `${agencyAlias} (${currentPartner.countryCode}) HUD` : `${currentPartner.country} EOC HUD`}</span>
          <span>● LIVE</span>
        </div>

        <div
          onClick={() => onNavigateTab && onNavigateTab('warnings')}
          style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
        >
          <span style={{ fontSize: '0.8rem', color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ShieldAlert size={15} color="#dc2626" /> {isAgency ? 'Agency Alerts:' : 'Active Warnings:'}
          </span>
          <span style={{ fontWeight: 800, fontSize: '0.92rem', color: '#ef4444' }}>
            {countryWarnings.length} Alerts
          </span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.8rem', color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Users size={15} color="#f59e0b" /> Affected Estimate:
          </span>
          <span style={{ fontWeight: 800, fontSize: '0.92rem', color: '#fbbf24' }}>
            {(isAgency ? agencyAffectedEstimate : (currentCountry.summaryStats?.totalAffected || 142000)).toLocaleString()}
          </span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.8rem', color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Building2 size={15} color="#38bdf8" /> {isAgency ? 'Agency Status:' : 'Agencies Monitored:'}
          </span>
          <span style={{ fontWeight: 800, fontSize: '0.92rem', color: '#38bdf8' }}>
            {isAgency ? 'Active Publisher' : `${(currentPartner.subPartners?.length || 0) + 1} Agencies`}
          </span>
        </div>

        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          style={{
            marginTop: '12px',
            padding: '8px 14px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 700,
            fontSize: '0.82rem',
            display: 'flex',
            alignItems: 'center',
            justify: 'center',
            gap: '8px',
            transition: 'all 0.2s ease',
            background: isDarkMode ? '#ffffff' : '#1e293b',
            color: isDarkMode ? '#0f172a' : '#ffffff',
            border: isDarkMode ? '1px solid #cbd5e1' : '1px solid rgba(255,255,255,0.2)',
            boxShadow: isDarkMode ? '0 4px 14px rgba(255,255,255,0.25)' : '0 4px 12px rgba(0,0,0,0.3)'
          }}
        >
          {isDarkMode ? (
            <>
              <Sun size={16} color="#f59e0b" />
              <span>Light Mode</span>
            </>
          ) : (
            <>
              <Moon size={16} color="#38bdf8" />
              <span>Dark Mode</span>
            </>
          )}
        </button>
      </div>


      {/* 4. FULL-VIEWPORT LEAFLET MAP (HOVER BRIEFING TOOLTIP HAS Z-INDEX 999999 TO HIDE TICKER/LEGEND ON OVERLAP) */}
      <MapContainer
        center={countryCenter}
        zoom={countryZoom}
        minZoom={5.0}
        maxZoom={11}
        maxBounds={countryBounds}
        style={{ width: '100%', height: '100%', background: isDarkMode ? '#0f172a' : '#f8fafc' }}
        zoomControl={true}
      >
        <TileLayer
          url={isDarkMode ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"}
        />

        {/* Official Country Boundary Shape Polygon */}
        {polygonCoords && (
          <Polygon
            positions={polygonCoords}
            pathOptions={{
              color: '#38bdf8',
              fillColor: '#0284c7',
              fillOpacity: 0.18,
              weight: 3.0
            }}
          />
        )}

        {/* HAZARD CIRCLE MARKERS WITH TOP-PRIORITY TOOLTIP BRIEFINGS */}
        {(currentCountry.activeHazards || []).map((hazard, idx) => {
          const dotColor = getSeverityColor(hazard.severity);
          const coords = hazard.coords ? [hazard.coords.lat, hazard.coords.lng] : countryCenter;

          return (
            <CircleMarker
              key={`h-dot-${idx}`}
              center={coords}
              radius={12}
              pathOptions={{
                color: '#ffffff',
                fillColor: dotColor,
                fillOpacity: 0.9,
                weight: 2.5
              }}
            >
              {/* HOVER TOOLTIP RENDERS ON TOP OF EVERYTHING */}
              <Tooltip direction="top" offset={[0, -12]} opacity={1.0} sticky={true}>
                <div style={{ padding: '4px', maxWidth: '280px', wordBreak: 'break-word', whiteSpace: 'normal', fontFamily: 'Inter, sans-serif' }}>
                  <div style={{ background: dotColor, color: '#fff', fontSize: '0.68rem', fontWeight: 800, padding: '2px 6px', borderRadius: '4px', display: 'inline-block', marginBottom: '4px' }}>
                    {hazard.severity} — {hazard.type}
                  </div>
                  <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#ffffff', margin: '2px 0', lineHeight: 1.3 }}>
                    {hazard.location}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#fca5a5', fontWeight: 700 }}>
                    Affected: {(hazard.affected || 0).toLocaleString()} • Status: {hazard.status}
                  </div>
                </div>
              </Tooltip>

              <Popup className="custom-leaflet-popup">
                <div style={{ padding: '8px', minWidth: '240px', fontFamily: 'Inter, sans-serif' }}>
                  <span style={{ background: dotColor, color: '#fff', fontSize: '0.7rem', fontWeight: 800, padding: '2px 8px', borderRadius: '4px' }}>
                    {hazard.severity}
                  </span>
                  <div style={{ fontWeight: 800, fontSize: '0.98rem', color: '#0f172a', margin: '4px 0' }}>
                    {hazard.type} — {hazard.location}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#334155', marginTop: '4px' }}>
                    Status: <strong>{hazard.status || 'Active Emergency'}</strong>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#dc2626', fontWeight: 700, marginTop: '4px' }}>
                    Affected Population: {(hazard.affected || 0).toLocaleString()}
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}

        {/* COUNTRY WARNINGS CIRCLE MARKERS WITH TOP-PRIORITY TOOLTIP BRIEFINGS */}
        {countryWarnings.map((warn, idx) => {
          const dotColor = getSeverityColor(warn.severity);
          const lat = (currentCountry.coords?.lat || 9.0) + (idx * 0.4 - 0.2);
          const lng = (currentCountry.coords?.lng || 8.0) + (idx * 0.5 - 0.2);

          return (
            <CircleMarker
              key={`w-dot-${warn.id}`}
              center={[lat, lng]}
              radius={14}
              pathOptions={{
                color: '#ffffff',
                fillColor: dotColor,
                fillOpacity: 0.95,
                weight: 3
              }}
            >
              {/* HOVER TOOLTIP RENDERS ON TOP OF EVERYTHING */}
              <Tooltip direction="top" offset={[0, -12]} opacity={1.0} sticky={true}>
                <div style={{ padding: '4px', maxWidth: '280px', wordBreak: 'break-word', whiteSpace: 'normal', fontFamily: 'Inter, sans-serif' }}>
                  <div style={{ background: dotColor, color: '#fff', fontSize: '0.68rem', fontWeight: 800, padding: '2px 6px', borderRadius: '4px', display: 'inline-block', marginBottom: '4px' }}>
                    {warn.severity} — {warn.hazard}
                  </div>
                  <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#ffffff', margin: '2px 0', lineHeight: 1.3 }}>
                    {warn.headline}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#fca5a5', fontWeight: 700, margin: '2px 0' }}>
                    Action Required: {warn.actionRequired}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                    Issued by: {warn.issuedBy}
                  </div>
                </div>
              </Tooltip>

              <Popup className="custom-leaflet-popup">
                <div style={{ padding: '8px', minWidth: '250px', fontFamily: 'Inter, sans-serif' }}>
                  <div style={{ background: dotColor, color: '#fff', fontSize: '0.72rem', fontWeight: 800, padding: '3px 8px', borderRadius: '4px', display: 'inline-block', marginBottom: '6px' }}>
                    {warn.severity} — {warn.hazard}
                  </div>
                  <div style={{ fontWeight: 800, fontSize: '0.96rem', color: '#0f172a', margin: '4px 0', lineHeight: 1.3 }}>
                    {warn.headline}
                  </div>
                  <p style={{ fontSize: '0.8rem', color: '#475569', margin: '4px 0 8px' }}>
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
      </MapContainer>

    </div>
  );
}
