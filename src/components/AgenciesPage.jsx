import React, { useState } from 'react';
import {
  Building2,
  Send,
  Ban,
  CheckCircle2,
  UserCheck,
  Mail,
  Phone,
  MapPin,
  X,
  AlertTriangle,
  Shield,
  Search,
  Radio
} from 'lucide-react';
import { ECOWAS_COUNTRIES, FOCAL_PERSONS } from '../services/ecowasData';

export default function AgenciesPage({ userSession, initialCountryId }) {
  const [selectedCountryId, setSelectedCountryId] = useState(initialCountryId || 'nigeria');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeMessageAgency, setActiveMessageAgency] = useState(null);
  const [messageText, setMessageText] = useState('');
  const [dispatchPriority, setDispatchPriority] = useState('Flash Alert');

  const isHeadquarters = userSession?.role === 'regional' || userSession?.role === 'headquarters' || userSession?.primaryAgencyAcronym === 'ECOWAS HQ';


  // Master list of Agencies per Member State with initial state
  const [agenciesList, setAgenciesList] = useState([
    // NIGERIA
    {
      id: 'ag-nga-1',
      countryId: 'nigeria',
      country: 'Nigeria',
      countryFlag: '🇳🇬',
      acronym: 'NEMA',
      name: 'National Emergency Management Agency',
      type: 'Primary National Disaster Management Agency',
      hq: 'Abuja, Nigeria',
      status: 'Active', // 'Active' or 'Suspended'
      telemetryStreams: 4,
      focalPersons: [
        { name: 'Engr. Mustapha Maihaja', role: 'Director General', email: 'dg@nema.gov.ng', phone: '+234 9 290 5777', status: 'On Duty' },
        { name: 'Dr. Vincent Owan', role: 'Director of Relief & Rehabilitation', email: 'v.owan@nema.gov.ng', phone: '+234 803 300 4455', status: 'On Duty' }
      ]
    },
    {
      id: 'ag-nga-2',
      countryId: 'nigeria',
      country: 'Nigeria',
      countryFlag: '🇳🇬',
      acronym: 'NIHSA',
      name: 'Nigeria Hydrological Services Agency',
      type: 'National River Hydrometry & Flood Modeling Service',
      hq: 'Abuja, Nigeria',
      status: 'Active',
      telemetryStreams: 6,
      focalPersons: [
        { name: 'Dr. Umar Magashi', role: 'Head of Hydrological Forecasts', email: 'u.magashi@nihsa.gov.ng', phone: '+234 9 870 1122', status: 'On Duty' }
      ]
    },
    {
      id: 'ag-nga-3',
      countryId: 'nigeria',
      country: 'Nigeria',
      countryFlag: '🇳🇬',
      acronym: 'NiMET',
      name: 'Nigerian Meteorological Agency',
      type: 'National Weather & Agrometeorology Directorate',
      hq: 'Abuja, Nigeria',
      status: 'Active',
      telemetryStreams: 148,
      focalPersons: [
        { name: 'Prof. Charles Anosike', role: 'Director General & CEO', email: 'dg@nimet.gov.ng', phone: '+234 9 291 3344', status: 'On Duty' }
      ]
    },

    // GHANA
    {
      id: 'ag-gha-1',
      countryId: 'ghana',
      country: 'Ghana',
      countryFlag: '🇬🇭',
      acronym: 'NADMO',
      name: 'National Disaster Management Organisation',
      type: 'Primary National Disaster Management Agency',
      hq: 'Accra, Ghana',
      status: 'Active',
      telemetryStreams: 3,
      focalPersons: [
        { name: 'Kwabena Nketia Yirenkyi', role: 'Executive Director', email: 'ed@nadmo.gov.gh', phone: '+233 30 277 2926', status: 'On Duty' }
      ]
    },
    {
      id: 'ag-gha-2',
      countryId: 'ghana',
      country: 'Ghana',
      countryFlag: '🇬🇭',
      acronym: 'GMet',
      name: 'Ghana Meteorological Agency',
      type: 'National Weather Forecasting Service',
      hq: 'Legon, Accra, Ghana',
      status: 'Active',
      telemetryStreams: 24,
      focalPersons: [
        { name: 'Eric Asuman', role: 'Director General', email: 'dg@meteo.gov.gh', phone: '+233 30 277 7172', status: 'On Duty' }
      ]
    },

    // SENEGAL
    {
      id: 'ag-sen-1',
      countryId: 'senegal',
      country: 'Senegal',
      countryFlag: '🇸🇳',
      acronym: 'DGPC',
      name: 'Direction Générale de la Protection Civile',
      type: 'Primary Civil Protection Command',
      hq: 'Dakar, Senegal',
      status: 'Active',
      telemetryStreams: 2,
      focalPersons: [
        { name: 'Col. Abdoulaye Ndiaye', role: 'Directeur Général', email: 'dg@protectioncivile.sn', phone: '+221 33 823 0909', status: 'On Duty' }
      ]
    },
    {
      id: 'ag-sen-2',
      countryId: 'senegal',
      country: 'Senegal',
      countryFlag: '🇸🇳',
      acronym: 'ANACIM',
      name: 'Agence Nationale de l’Aviation Civile et de la Météorologie',
      type: 'National Meteorological & Agro-Climatology Agency',
      hq: 'Dakar-Yoff, Senegal',
      status: 'Active',
      telemetryStreams: 18,
      focalPersons: [
        { name: 'Dr. Ousmane Ndiaye', role: 'Chef du Service Météorologique', email: 'o.ndiaye@anacim.sn', phone: '+221 33 869 5353', status: 'On Duty' }
      ]
    },

    // MALI
    {
      id: 'ag-mli-1',
      countryId: 'mali',
      country: 'Mali',
      countryFlag: '🇲🇱',
      acronym: 'DGPC Mali',
      name: 'Direction Générale de la Protection Civile du Mali',
      type: 'Primary National Civil Protection Agency',
      hq: 'Bamako, Mali',
      status: 'Active',
      telemetryStreams: 2,
      focalPersons: [
        { name: 'Col.-Maj. Seydou Doumbia', role: 'Directeur Général', email: 'dg@protectioncivile.gouv.ml', phone: '+223 20 22 20 50', status: 'On Duty' }
      ]
    },
    {
      id: 'ag-mli-2',
      countryId: 'mali',
      country: 'Mali',
      countryFlag: '🇲🇱',
      acronym: 'Mali Météo',
      name: 'Agence Nationale de la Météorologie du Mali',
      type: 'National Agro-Meteorological Service',
      hq: 'Bamako, Mali',
      status: 'Active',
      telemetryStreams: 12,
      focalPersons: [
        { name: 'M. Djibrilla Maïga', role: 'Directeur Technique Weather Service', email: 'd.maiga@malimeteo.ml', phone: '+223 20 20 44 11', status: 'On Duty' }
      ]
    },

    // NIGER
    {
      id: 'ag-ner-1',
      countryId: 'niger',
      country: 'Niger',
      countryFlag: '🇳🇪',
      acronym: 'DNPGCA',
      name: 'Dispositif National de Prévention des Crises Alimentaires',
      type: 'National Food & Crisis Prevention Agency',
      hq: 'Niamey, Niger',
      status: 'Active',
      telemetryStreams: 3,
      focalPersons: [
        { name: 'Dr. Yabilan Maman', role: 'Coordonnateur National', email: 'coordonnateur@dnpgca.ne', phone: '+227 20 72 26 40', status: 'On Duty' }
      ]
    },

    // BURKINA FASO
    {
      id: 'ag-bfa-1',
      countryId: 'burkina-faso',
      country: 'Burkina Faso',
      countryFlag: '🇧🇫',
      acronym: 'CONASUR',
      name: 'Conseil National de Secours d’Urgence et de Réhabilitation',
      type: 'National Relief & Emergency Rehabilitation Council',
      hq: 'Ouagadougou, Burkina Faso',
      status: 'Active',
      telemetryStreams: 2,
      focalPersons: [
        { name: 'Col. Boubacar Diallo', role: 'Secrétaire Permanent', email: 'sp@conasur.gov.bf', phone: '+226 25 31 20 00', status: 'On Duty' }
      ]
    },

    // GUINEA
    {
      id: 'ag-gin-1',
      countryId: 'guinea',
      country: 'Guinea',
      countryFlag: '🇬🇳',
      acronym: 'ANPC',
      name: 'Agence Nationale de la Protection Civile',
      type: 'National Civil Protection Agency',
      hq: 'Conakry, Guinea',
      status: 'Active',
      telemetryStreams: 2,
      focalPersons: [
        { name: 'Col. Ibrahima Kourouma', role: 'Directeur Général', email: 'dg@anpc.gov.gn', phone: '+224 622 00 11 22', status: 'On Duty' }
      ]
    },

    // SIERRA LEONE
    {
      id: 'ag-sle-1',
      countryId: 'sierra-leone',
      country: 'Sierra Leone',
      countryFlag: '🇸🇱',
      acronym: 'NDMA SL',
      name: 'National Disaster Management Agency Sierra Leone',
      type: 'National Disaster Management Agency',
      hq: 'Freetown, Sierra Leone',
      status: 'Active',
      telemetryStreams: 2,
      focalPersons: [
        { name: 'Lt. Gen. (Rtd) Brima Sesay', role: 'Director General', email: 'dg@ndma.gov.sl', phone: '+232 76 600 000', status: 'On Duty' }
      ]
    },

    // LIBERIA
    {
      id: 'ag-lbr-1',
      countryId: 'liberia',
      country: 'Liberia',
      countryFlag: '🇱🇷',
      acronym: 'NDMA Liberia',
      name: 'National Disaster Management Agency Liberia',
      type: 'National Disaster Management Directorate',
      hq: 'Monrovia, Liberia',
      status: 'Active',
      telemetryStreams: 1,
      focalPersons: [
        { name: 'Henry O. Williams', role: 'Executive Director', email: 'ed@ndma.gov.lr', phone: '+231 886 500 100', status: 'On Duty' }
      ]
    },

    // TOGO
    {
      id: 'ag-tgo-1',
      countryId: 'togo',
      country: 'Togo',
      countryFlag: '🇹🇬',
      acronym: 'ANPC Togo',
      name: 'Agence Nationale de la Protection Civile du Togo',
      type: 'National Civil Protection Agency',
      hq: 'Lomé, Togo',
      status: 'Active',
      telemetryStreams: 2,
      focalPersons: [
        { name: 'Lt.-Col. Yoma Baka', role: 'Directeur Général', email: 'dg@anpc.gouv.tg', phone: '+228 22 21 00 00', status: 'On Duty' }
      ]
    },

    // BENIN
    {
      id: 'ag-ben-1',
      countryId: 'benin',
      country: 'Benin',
      countryFlag: '🇧🇯',
      acronym: 'ANPC Bénin',
      name: 'Agence Nationale de la Protection Civile du Bénin',
      type: 'National Civil Protection Command',
      hq: 'Porto-Novo, Benin',
      status: 'Active',
      telemetryStreams: 2,
      focalPersons: [
        { name: 'Col. Aristide Dagou', role: 'Directeur Général', email: 'dg@anpc.bj', phone: '+229 21 30 00 00', status: 'On Duty' }
      ]
    },

    // GAMBIA
    {
      id: 'ag-gmb-1',
      countryId: 'gambia',
      country: 'The Gambia',
      countryFlag: '🇬🇲',
      acronym: 'NDMA Gambia',
      name: 'National Disaster Management Agency',
      type: 'National Disaster Agency',
      hq: 'Banjul, The Gambia',
      status: 'Active',
      telemetryStreams: 1,
      focalPersons: [
        { name: 'Sanna Dahaba', role: 'Executive Director', email: 'ed@ndma.gm', phone: '+220 422 3000', status: 'On Duty' }
      ]
    },

    // GUINEA-BISSAU
    {
      id: 'ag-gnb-1',
      countryId: 'guinea-bissau',
      country: 'Guinea-Bissau',
      countryFlag: '🇬🇼',
      acronym: 'SNPCB',
      name: 'Serviço Nacional de Proteção Civil e Bombeiros',
      type: 'National Civil Protection & Fire Service',
      hq: 'Bissau, Guinea-Bissau',
      status: 'Active',
      telemetryStreams: 1,
      focalPersons: [
        { name: 'Maj. Manuel Dos Santos', role: 'Comandante Nacional', email: 'snpcb@gov.gw', phone: '+245 95 500 0000', status: 'On Duty' }
      ]
    },

    // CABO VERDE
    {
      id: 'ag-cpv-1',
      countryId: 'cabo-verde',
      country: 'Cabo Verde',
      countryFlag: '🇨🇻',
      acronym: 'SNPC CPV',
      name: 'Serviço Nacional de Proteção Civil',
      type: 'National Civil Protection Service',
      hq: 'Praia, Cabo Verde',
      status: 'Active',
      telemetryStreams: 1,
      focalPersons: [
        { name: 'Capt. Helio Rocha', role: 'Presidente SNPC', email: 'snpc@gov.cv', phone: '+238 260 0000', status: 'On Duty' }
      ]
    }
  ]);

  // Current Country Object
  const currentCountry = ECOWAS_COUNTRIES.find(c => c.id === selectedCountryId) || ECOWAS_COUNTRIES[0];

  // Filter agencies by country & search query
  const currentAgencies = agenciesList.filter(ag => {
    const matchesCountry = ag.countryId === selectedCountryId;
    const matchesSearch =
      !searchTerm ||
      ag.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ag.acronym.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ag.type.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCountry && matchesSearch;
  });

  // Handle Account Suspension Toggle with Confirmation
  const toggleAgencySuspension = (agencyId, currentStatus, agencyName) => {
    if (!isHeadquarters) {
      alert('ACCESS DENIED:\nPermission Denied: The only people allowed to suspend an account are Headquarters.');
      return;
    }

    const actionText = currentStatus === 'Active' ? 'SUSPEND' : 'REACTIVATE';
    const confirmMessage = `CONFIRMATION REQUIRED:\nAre you sure you want to ${actionText} the agency account for "${agencyName}"?\n\n${currentStatus === 'Active' ? 'This will block the agency from publishing alerts and ingesting telemetry feeds.' : 'This will restore full publishing and telemetry access.'}`;
    
    if (window.confirm(confirmMessage)) {
      setAgenciesList(prev =>
        prev.map(ag => {
          if (ag.id === agencyId) {
            const newStatus = ag.status === 'Active' ? 'Suspended' : 'Active';
            return { ...ag, status: newStatus };
          }
          return ag;
        })
      );
    }
  };

  // Handle Send Direct Message Submit
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageText || !activeMessageAgency) return;
    alert(`Emergency directive successfully transmitted to ${activeMessageAgency.acronym} (${activeMessageAgency.country}) Desk!`);
    setActiveMessageAgency(null);
    setMessageText('');
  };

  return (
    <div style={{ padding: '30px 6%', maxWidth: '1440px', margin: '0 auto', color: 'var(--text-title)', background: '#f0f5ff', minHeight: 'calc(133.333333vh - 76px)' }}>
      
      {/* 1. PAGE HEADER */}
      <div style={{
        background: '#0f172a',
        border: '1px solid #c7d9f5',
        borderRadius: '0px',
        padding: '24px 30px',
        marginBottom: '28px',
        color: '#ffffff',
        display: 'flex',
        justify: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px',
        boxShadow: '0 10px 25px rgba(15,23,42,0.15)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ background: '#38bdf8', color: '#0f172a', padding: '12px', borderRadius: '0px' }}>
            <Building2 size={28} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#38bdf8', fontWeight: 700 }}>
              ECOWAS Member State Command Directory
            </div>
            <h1 style={{ margin: '2px 0 0 0', fontSize: '1.6rem', color: '#ffffff', fontWeight: 600 }}>
              National Technical Partner Agencies Directory
            </h1>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ background: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8', border: '1px solid rgba(56, 189, 248, 0.3)', padding: '6px 14px', fontSize: '0.8rem', fontWeight: 700 }}>
            {agenciesList.length} REGISTERED AGENCIES ACROSS 15 STATES
          </div>
        </div>
      </div>

      {/* 2. COUNTRY SELECTOR TABS — FLAG-ONLY WITH HOVER TOOLTIPS */}
      <style>{`
        .agency-flag-btn {
          position: relative;
          background: #ffffff;
          border: 1px solid #c7d9f5;
          border-radius: 0px;
          padding: 8px 10px;
          cursor: pointer;
          font-size: 1.5rem;
          line-height: 1;
          transition: all 0.15s;
          display: flex;
          align-items: center;
          justify: 'center';
          flex-shrink: 0;
          min-width: 44px;
        }
        .agency-flag-btn:hover {
          background: #e8f0fe;
          border-color: #0f172a;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(15,23,42,0.12);
        }
        .agency-flag-btn.active {
          background: #0f172a;
          border-color: #0f172a;
          box-shadow: 0 4px 12px rgba(15,23,42,0.2);
          transform: translateY(-2px);
        }
        .agency-flag-btn::after {
          content: attr(data-tooltip);
          position: absolute;
          bottom: calc(100% + 8px);
          left: 50%;
          transform: translateX(-50%) translateY(4px);
          background: #0f172a;
          color: #f1f5f9;
          font-size: 0.72rem;
          font-weight: 600;
          white-space: nowrap;
          padding: 5px 10px;
          border: 1px solid rgba(15,23,42,0.15);
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.15s, transform 0.15s;
          z-index: 9999;
          font-family: 'Outfit', 'Inter', sans-serif;
        }
        .agency-flag-btn:hover::after {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
        }
      `}</style>

      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', paddingBottom: '16px', marginBottom: '24px', borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-title)', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '6px', marginRight: '4px' }}>
          <Building2 size={16} /> Select Member State:
        </span>
        {ECOWAS_COUNTRIES.map(c => {
          const isSelected = selectedCountryId === c.id;
          return (
            <button
              key={c.id}
              data-tooltip={`${c.name} (${c.code})`}
              className={`agency-flag-btn${isSelected ? ' active' : ''}`}
              onClick={() => setSelectedCountryId(c.id)}
            >
              {c.flag}
            </button>
          );
        })}
      </div>

      {/* 3. SELECTED COUNTRY OVERVIEW BANNER & SEARCH */}
      <div style={{
        background: '#ffffff',
        border: '1px solid #c7d9f5',
        borderRadius: '0px',
        padding: '16px 20px',
        marginBottom: '28px',
        display: 'flex',
        justify: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
        boxShadow: '0 4px 15px rgba(15,23,42,0.04)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '2rem' }}>{currentCountry.flag}</span>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#0f172a', fontWeight: 700 }}>
              {currentCountry.name} Registered Technical Agencies
            </h2>
            <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '2px' }}>
              Primary Disaster Agency: <strong>{currentCountry.primaryAgency}</strong>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Search size={16} color="#64748b" />
          <input
            type="text"
            placeholder="Search agency name or acronym..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ padding: '8px 14px', borderRadius: '0px', border: '1px solid #c7d9f5', fontSize: '0.85rem', background: '#f0f5ff', minWidth: '240px' }}
          />
        </div>
      </div>

      {/* 4. AGENCIES CLEAN LIST */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {currentAgencies.length === 0 ? (
          <div style={{ background: '#ffffff', padding: '40px', textAlign: 'center', color: '#94a3b8', border: '1px solid #c7d9f5' }}>
            No agencies registered for {currentCountry.name} matching your search filter.
          </div>
        ) : (
          currentAgencies.map((agency) => {
            const isSuspended = agency.status === 'Suspended';

            return (
              <div
                key={agency.id}
                style={{
                  background: '#ffffff',
                  borderRadius: '0px',
                  border: `1px solid ${isSuspended ? '#dc2626' : '#c7d9f5'}`,
                  borderLeft: `6px solid ${isSuspended ? '#dc2626' : '#0f172a'}`,
                  boxShadow: '0 4px 15px rgba(15,23,42,0.04)',
                  overflow: 'hidden'
                }}
              >
                {/* Agency Header Banner */}
                <div style={{
                  background: '#0f172a',
                  padding: '14px 24px',
                  display: 'flex',
                  justify: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '12px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{
                      background: '#38bdf8',
                      color: '#0f172a',
                      fontSize: '0.85rem',
                      fontWeight: 800,
                      padding: '4px 10px',
                      borderRadius: '0px'
                    }}>
                      {agency.acronym}
                    </span>
                    <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#ffffff', fontWeight: 600 }}>
                      {agency.name}
                    </h3>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {/* Prominently Visible Account Status Badge */}
                    <div style={{
                      background: isSuspended ? '#dc2626' : '#16a34a',
                      color: '#ffffff',
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      padding: '6px 16px',
                      borderRadius: '0px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      boxShadow: isSuspended ? '0 0 10px rgba(220, 38, 38, 0.5)' : '0 0 10px rgba(22, 163, 74, 0.4)'
                    }}>
                      {isSuspended ? <Ban size={15} /> : <CheckCircle2 size={15} />}
                      <span>STATUS: {agency.status.toUpperCase()}</span>
                    </div>

                    {/* Send Message & Account Actions Menu Button */}
                    <button
                      onClick={() => setActiveMessageAgency(agency)}
                      style={{
                        background: '#38bdf8',
                        color: '#0f172a',
                        border: 'none',
                        padding: '8px 18px',
                        borderRadius: '0px',
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      <Send size={15} /> Send Message &amp; Account Actions
                    </button>
                  </div>
                </div>

                {/* Agency Body Content */}
                <div style={{ padding: '20px 24px' }}>
                  {/* Account Status Info Banner */}
                  <div style={{
                    background: isSuspended ? '#fef2f2' : '#f0fdf4',
                    border: `1px solid ${isSuspended ? '#fca5a5' : '#86efac'}`,
                    padding: '10px 16px',
                    marginBottom: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justify: 'space-between',
                    fontSize: '0.82rem',
                    color: isSuspended ? '#991b1b' : '#166534'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                      {isSuspended ? <AlertTriangle size={16} color="#dc2626" /> : <CheckCircle2 size={16} color="#16a34a" />}
                      <span>
                        {isSuspended
                          ? `ACCOUNT SUSPENDED: ${agency.name} publish & telemetry privileges are currently blocked by Regional Command.`
                          : `ACCOUNT ACTIVE: ${agency.name} is authorized for regional alert broadcasting & telemetry stream ingestion.`}
                      </span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '20px', fontSize: '0.85rem', color: '#475569' }}>
                    <div>Category: <strong style={{ color: '#0f172a' }}>{agency.type}</strong></div>
                    <div>HQ Location: <strong style={{ color: '#0f172a' }}><MapPin size={14} style={{ display: 'inline' }} /> {agency.hq}</strong></div>
                    <div>Live Telemetry Feeds: <strong style={{ color: '#0284c7' }}>{agency.telemetryStreams} Active Streams</strong></div>
                  </div>

                  {/* List of Focal Persons per Agency */}
                  <div style={{ background: '#f0f5ff', border: '1px solid #c7d9f5', padding: '16px 20px', borderRadius: '0px' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0f172a', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <UserCheck size={16} color="#0284c7" /> Designated Focal Persons ({agency.focalPersons.length}):
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
                      {agency.focalPersons.map((fp, idx) => (
                        <div
                          key={idx}
                          style={{
                            background: '#ffffff',
                            border: '1px solid #c7d9f5',
                            padding: '12px 14px',
                            borderRadius: '0px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '4px'
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <strong style={{ fontSize: '0.9rem', color: '#0f172a' }}>{fp.name}</strong>
                            <span style={{ fontSize: '0.7rem', background: 'rgba(22, 163, 74, 0.1)', color: '#16a34a', padding: '2px 6px', fontWeight: 600 }}>
                              ● {fp.status}
                            </span>
                          </div>

                          <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 500 }}>{fp.role}</div>

                          <div style={{ display: 'flex', gap: '12px', fontSize: '0.75rem', color: '#475569', marginTop: '4px' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                              <Mail size={12} color="#0284c7" /> {fp.email}
                            </span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                              <Phone size={12} color="#0284c7" /> {fp.phone}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            );
          })
        )}
      </div>

      {/* 5. DIRECT MESSAGE & ACCOUNT ACTIONS MODAL */}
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
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            background: '#ffffff',
            borderRadius: '0px',
            maxWidth: '560px',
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
              AGENCY DISPATCH &amp; ACCESS CONTROL CONSOLE
            </div>
            <h3 style={{ margin: '0 0 6px 0', fontSize: '1.25rem', color: '#0f172a', fontWeight: 600 }}>
              {activeMessageAgency.acronym} ({activeMessageAgency.country}) Desk Actions
            </h3>
            <p style={{ margin: '0 0 18px 0', fontSize: '0.85rem', color: '#64748b' }}>
              Official Agency: <strong>{activeMessageAgency.name}</strong>
            </p>

            {/* Account Status Control Card inside Modal */}
            <div style={{
              background: activeMessageAgency.status === 'Suspended' ? '#fef2f2' : '#f0fdf4',
              border: `1px solid ${activeMessageAgency.status === 'Suspended' ? '#fca5a5' : '#86efac'}`,
              padding: '14px 18px',
              marginBottom: '20px',
              display: 'flex',
              justify: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>CURRENT ACCOUNT ACCESS STATUS</div>
                <div style={{ fontSize: '1rem', fontWeight: 800, color: activeMessageAgency.status === 'Suspended' ? '#dc2626' : '#16a34a' }}>
                  ● {activeMessageAgency.status.toUpperCase()}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  toggleAgencySuspension(activeMessageAgency.id, activeMessageAgency.status, activeMessageAgency.acronym);
                  setActiveMessageAgency(null);
                }}
                style={{
                  background: activeMessageAgency.status === 'Suspended' ? '#16a34a' : '#dc2626',
                  color: '#ffffff',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '0px',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                {activeMessageAgency.status === 'Suspended' ? (
                  <>
                    <CheckCircle2 size={15} /> Reactivate Account
                  </>
                ) : (
                  <>
                    <Ban size={15} /> Suspend Account
                  </>
                )}
              </button>
            </div>

            {/* Message Dispatch Form */}
            <form onSubmit={handleSendMessage} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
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
