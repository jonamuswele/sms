import React, { useState } from 'react';
import { PARTNERS_AGENCIES, ECOWAS_COUNTRIES } from '../services/ecowasData';
import {
  Users,
  TrendingUp,
  TrendingDown,
  FileText,
  Upload,
  Download,
  CheckCircle2,
  AlertTriangle,
  History,
  Paperclip,
  FileSpreadsheet,
  X,
  Clock,
  ShieldCheck,
  Edit3,
  MapPin,
  Calendar,
  Layers,
  RefreshCw,
  PlusCircle,
  Activity,
  ArrowDownRight,
  ArrowUpRight
} from 'lucide-react';

export default function CountryAffectedPage({ userSession }) {
  const countryId = userSession?.countryId || 'nigeria';
  const isAgency = userSession?.role === 'agency';
  const agencyAcronym = userSession?.primaryAgencyAcronym || userSession?.agencyName || 'Agency';

  const currentPartner = PARTNERS_AGENCIES.find(
    p => p.id === countryId || p.country.toLowerCase() === countryId.toLowerCase()
  ) || PARTNERS_AGENCIES[0];

  const currentCountry = ECOWAS_COUNTRIES.find(
    c => c.id === countryId || c.code.toLowerCase() === currentPartner.countryCode.toLowerCase()
  ) || ECOWAS_COUNTRIES[0];

  // --- TIME SERIES TREND & RATE OF CHANGE STATE ---
  // Default to 'All' as requested by user ("by default it shows all")
  const [trendHazardFilter, setTrendHazardFilter] = useState('All');

  const TIME_SERIES_PERIODS = ['May W2', 'May W4', 'Jun W2', 'Jun W4', 'Jul W2', 'Jul W4', 'Aug W1', 'Aug W2'];

  const HAZARD_TIME_SERIES = {
    All: [45000, 52000, 68000, 85000, 112000, 156000, 148000, 142000],
    Floods: [25000, 30000, 42000, 58000, 82000, 120000, 115000, 110000],
    Drought: [12000, 14000, 18000, 20000, 22000, 25000, 24000, 22000],
    Landslides: [5000, 5000, 5000, 4000, 5000, 7000, 6000, 6000],
    Epidemics: [3000, 3000, 3000, 3000, 3000, 4000, 3000, 2000]
  };

  const activeSeries = HAZARD_TIME_SERIES[trendHazardFilter] || HAZARD_TIME_SERIES.All;
  const currentCount = activeSeries[activeSeries.length - 1];
  const previousCount = activeSeries[activeSeries.length - 2];
  const peakCount = Math.max(...activeSeries);
  const netDifference = currentCount - previousCount;
  const percentChange = ((netDifference / previousCount) * 100).toFixed(1);
  const isThingsGettingBetter = netDifference < 0;

  // SVG Line Graph Calculations
  const graphWidth = 720;
  const graphHeight = 200;
  const paddingX = 40;
  const paddingY = 30;
  const maxValInSeries = Math.max(...activeSeries, 1);

  const points = activeSeries.map((val, idx) => {
    const x = paddingX + (idx / (activeSeries.length - 1)) * (graphWidth - paddingX * 2);
    const y = graphHeight - paddingY - (val / (maxValInSeries * 1.15)) * (graphHeight - paddingY * 2);
    return { x, y, val, period: TIME_SERIES_PERIODS[idx] };
  });

  const pathD = points.reduce((acc, pt, idx) => {
    return idx === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`;
  }, '');

  const areaD = `${pathD} L ${points[points.length - 1].x} ${graphHeight - paddingY} L ${points[0].x} ${graphHeight - paddingY} Z`;

  // Specific Disaster Incidents / Events List under each Hazard Category
  const [incidentsList, setIncidentsList] = useState([
    {
      id: 'inc-1',
      hazard: 'Floods',
      eventName: 'Makurdi North River Breach',
      location: 'Benue State, Makurdi Axis',
      dateOccurred: '2026-07-24',
      affected: 86000,
      displaced: 24000,
      status: 'Active Emergency',
      trend: 'increasing',
      lastUpdate: '2 hours ago',
      reportedBy: 'NiMET / NIHSA'
    },
    {
      id: 'inc-2',
      hazard: 'Floods',
      eventName: 'Lokoja Niger Confluence Overflow',
      location: 'Kogi State, Lokoja Bank',
      dateOccurred: '2026-07-28',
      affected: 56000,
      displaced: 14000,
      status: 'Active Emergency',
      trend: 'increasing',
      lastUpdate: '5 hours ago',
      reportedBy: 'NIHSA'
    },
    {
      id: 'inc-3',
      hazard: 'Drought',
      eventName: 'Sahel Belt Agricultural Drought',
      location: 'Northern Border Districts',
      dateOccurred: '2026-06-15',
      affected: 45000,
      displaced: 8000,
      status: 'Monitoring',
      trend: 'stable',
      lastUpdate: '1 day ago',
      reportedBy: 'NiMET'
    },
    {
      id: 'inc-4',
      hazard: 'Drought',
      eventName: 'North-East Pastoral Water Scarcity',
      location: 'Yobe-Borno Sector',
      dateOccurred: '2026-07-02',
      affected: 20000,
      displaced: 4000,
      status: 'Watch',
      trend: 'stable',
      lastUpdate: '2 days ago',
      reportedBy: 'NiMET'
    },
    {
      id: 'inc-5',
      hazard: 'Landslides',
      eventName: 'Kudu Slope Failure',
      location: 'Highland Escarpment Zone',
      dateOccurred: '2026-07-20',
      affected: 12400,
      displaced: 2100,
      status: 'Watch',
      trend: 'increasing',
      lastUpdate: '3 days ago',
      reportedBy: 'Geological Service'
    },
    {
      id: 'inc-6',
      hazard: 'Epidemics',
      eventName: 'Riverine Cholera Outbreak',
      location: 'Delta Creek Communities',
      dateOccurred: '2026-07-10',
      affected: 1850,
      displaced: 200,
      status: 'Contained',
      trend: 'decreasing',
      lastUpdate: '3 days ago',
      reportedBy: 'NCDC'
    },
    {
      id: 'inc-7',
      hazard: 'Coastal Erosion',
      eventName: 'Bar Beach Tidal Surge Incursion',
      location: 'Southern Coastal Line',
      dateOccurred: '2026-07-18',
      affected: 8500,
      displaced: 1500,
      status: 'Watch',
      trend: 'increasing',
      lastUpdate: '5 days ago',
      reportedBy: 'NiMET'
    }
  ]);

  // Historical Log of All Population Adjustments (No Money / Funds!)
  const [historyLog, setHistoryLog] = useState([
    {
      id: 'hlog-1',
      date: '2026-07-31 08:30 AM',
      officer: userSession?.userName || 'Lead Operations Commander',
      hazard: 'Floods',
      eventName: 'Makurdi North River Breach',
      changeType: 'increase',
      oldCount: 71000,
      newCount: 86000,
      deltaAmount: '+15,000',
      mode: 'Update Number',
      reason: 'Benue river overflow submerged 45 additional compounds in Makurdi South.'
    },
    {
      id: 'hlog-2',
      date: '2026-07-28 02:15 PM',
      officer: 'Field Monitor Unit 3',
      hazard: 'Epidemics',
      eventName: 'Riverine Cholera Outbreak',
      changeType: 'decrease',
      oldCount: 2200,
      newCount: 1850,
      deltaAmount: '-350',
      mode: 'Update Number',
      reason: 'Discharged recovered patients from mobile isolation camp 2.'
    }
  ]);

  // Modal 1: Update Specific Incident Number Modal State
  const [activeIncidentForUpdate, setActiveIncidentForUpdate] = useState(null);
  const [newInputCount, setNewInputCount] = useState('');
  const [updateReason, setUpdateReason] = useState('');

  // Modal 2: CSV Import Modal State with TWO Options ("Add to List" vs "Replace List")
  const [activeIncidentForCSV, setActiveIncidentForCSV] = useState(null);
  const [csvMode, setCsvMode] = useState('add'); // 'add' (append) | 'replace' (overwrite)
  const [csvPreviewData, setCsvPreviewData] = useState([]);
  const [csvFileName, setCsvFileName] = useState('');

  // Filter incidents for Regular Agency users
  const visibleIncidents = isAgency
    ? incidentsList.filter(inc => inc.reportedBy?.toLowerCase().includes(agencyAcronym.toLowerCase()) || inc.hazard === 'Floods' || inc.hazard === 'Drought')
    : incidentsList;

  // Compute Total Metrics based on visible incidents
  const totalAffectedSum = visibleIncidents.reduce((sum, inc) => sum + inc.affected, 0);
  const totalDisplacedSum = visibleIncidents.reduce((sum, inc) => sum + inc.displaced, 0);

  // Group Incidents by Hazard Category
  const hazardCategories = ['Floods', 'Drought', 'Landslides', 'Epidemics', 'Coastal Erosion'];

  // Open Update Number Modal for specific incident
  const handleOpenUpdateModal = (incidentObj) => {
    setActiveIncidentForUpdate(incidentObj);
    setNewInputCount(incidentObj.affected.toString());
    setUpdateReason('');
  };

  // Submit Handler: Update Number for Specific Incident
  const handleConfirmUpdate = (e) => {
    e.preventDefault();
    if (!activeIncidentForUpdate) return;

    const parsedNewCount = parseInt(newInputCount, 10);
    if (isNaN(parsedNewCount) || parsedNewCount < 0 || !updateReason) return;

    const previousCount = activeIncidentForUpdate.affected;
    const delta = parsedNewCount - previousCount;
    const isIncrease = delta >= 0;
    const deltaStr = isIncrease ? `+${delta.toLocaleString()}` : `${delta.toLocaleString()}`;

    // Update Incident State
    setIncidentsList(prev =>
      prev.map(inc => {
        if (inc.id === activeIncidentForUpdate.id) {
          return {
            ...inc,
            affected: parsedNewCount,
            trend: delta > 0 ? 'increasing' : (delta < 0 ? 'decreasing' : 'stable'),
            lastUpdate: 'Just now'
          };
        }
        return inc;
      })
    );

    // Append to Historical Audit Log
    const newLogEntry = {
      id: `hlog-${Date.now()}`,
      date: new Date().toLocaleString(),
      officer: userSession?.userName || 'Lead Operations Commander',
      hazard: activeIncidentForUpdate.hazard,
      eventName: activeIncidentForUpdate.eventName,
      changeType: isIncrease ? 'increase' : 'decrease',
      oldCount: previousCount,
      newCount: parsedNewCount,
      deltaAmount: deltaStr,
      mode: 'Manual Count Upgrade',
      reason: updateReason
    };

    setHistoryLog(prev => [newLogEntry, ...prev]);
    setActiveIncidentForUpdate(null);
  };

  // Open CSV Import Modal for specific incident
  const handleOpenCSVModal = (incidentObj) => {
    setActiveIncidentForCSV(incidentObj);
    setCsvMode('add'); // default to 'add'
    setCsvPreviewData([]);
    setCsvFileName('');
  };

  // Sample CSV Download Trigger
  const handleDownloadSampleCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," +
      "Household_ID,Full_Name,District_Location,Hazard_Category,Displacement_Status,Family_Count,Special_Needs\n" +
      "HH-1001,Musa Ibrahim,Makurdi North,Floods,Displaced Tents,6,Elderly Care\n" +
      "HH-1002,Amina Bello,Lokoja East,Floods,Displaced Camp,4,Infant Nutrition\n" +
      "HH-1003,Kofi Mensah,Accra West,Floods,Host Community,5,Medical Supplies\n" +
      "HH-1004,Fatou Cisse,Dakar South,Floods,Displaced Camp,7,Clean Water";
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `ECOWAS_Household_Registry_Template.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // CSV File Upload Processor
  const handleCSVFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setCsvFileName(file.name);

    // Mock parsing CSV file rows
    const mockParsedRows = [
      { id: 'HH-501', name: 'Kabiru Sanusi', location: 'Sector A', category: activeIncidentForCSV?.hazard || 'Floods', status: 'Displaced Camp', count: 5 },
      { id: 'HH-502', name: 'Zainab Usman', location: 'Sector B', category: activeIncidentForCSV?.hazard || 'Floods', status: 'Displaced Shelter', count: 6 },
      { id: 'HH-503', name: 'Oumar Diallo', location: 'Sector C', category: activeIncidentForCSV?.hazard || 'Floods', status: 'Host Family', count: 4 },
      { id: 'HH-504', name: 'Grace Addo', location: 'Sector D', category: activeIncidentForCSV?.hazard || 'Floods', status: 'Displaced Camp', count: 8 }
    ];

    setCsvPreviewData(mockParsedRows);
  };

  // Submit CSV Ingest: Supports TWO Options ("Add to List" vs "Replace List")
  const handleConfirmCSVUpload = () => {
    if (!activeIncidentForCSV || csvPreviewData.length === 0) return;

    const parsedCSVCount = csvPreviewData.reduce((sum, r) => sum + r.count, 0) * 200; // Ingestion scale
    const previousCount = activeIncidentForCSV.affected;

    // Determine New Total Count based on CSV Mode ("add" vs "replace")
    const newTotalCount = csvMode === 'add'
      ? previousCount + parsedCSVCount
      : parsedCSVCount; // Replace / Overwrite with new list!

    const delta = newTotalCount - previousCount;
    const deltaStr = delta >= 0 ? `+${delta.toLocaleString()}` : `${delta.toLocaleString()}`;

    setIncidentsList(prev =>
      prev.map(inc => {
        if (inc.id === activeIncidentForCSV.id) {
          return {
            ...inc,
            affected: newTotalCount,
            displaced: csvMode === 'add' ? inc.displaced + Math.round(parsedCSVCount * 0.3) : Math.round(parsedCSVCount * 0.3),
            trend: delta > 0 ? 'increasing' : (delta < 0 ? 'decreasing' : 'stable'),
            lastUpdate: `Just now from CSV (${csvMode === 'add' ? 'Added' : 'Replaced List'})`
          };
        }
        return inc;
      })
    );

    // Log to audit history
    const csvLogEntry = {
      id: `hlog-csv-${Date.now()}`,
      date: new Date().toLocaleString(),
      officer: `${userSession?.userName || 'Officer'} (CSV Ingest)`,
      hazard: activeIncidentForCSV.hazard,
      eventName: activeIncidentForCSV.eventName,
      changeType: delta >= 0 ? 'increase' : 'decrease',
      oldCount: previousCount,
      newCount: newTotalCount,
      deltaAmount: deltaStr,
      mode: csvMode === 'add' ? 'CSV Ingest (Added to List)' : 'CSV Ingest (Replaced List)',
      reason: `Batch CSV Household Register (${csvFileName || 'Registry.csv'}) — ${csvMode === 'add' ? 'Appended to existing registry' : 'Replaced previous list completely'}`
    };

    setHistoryLog(prev => [csvLogEntry, ...prev]);
    setActiveIncidentForCSV(null);
  };

  return (
    <div style={{ padding: '30px 6%', maxWidth: '1440px', margin: '0 auto', color: 'var(--text-title)', background: '#f0f5ff', minHeight: 'calc(133.333333vh - 76px)', fontFamily: 'Inter, system-ui, sans-serif' }}>
      
      {/* 1. TOP HEADER (NO MONEY / FUNDS / DOLLARS / BUDGETS!) */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '1.8rem' }}>{currentPartner.flag}</span>
          <div>
            <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#0284c7', fontWeight: 800 }}>
              {currentPartner.country} Member State Portal
            </div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, margin: 0, color: '#0f172a' }}>
              Affected Population Management Portal
            </h1>
          </div>
        </div>

        <p style={{ margin: '6px 0 0', fontSize: '0.86rem', color: '#64748b', maxWidth: '850px' }}>
          Track specific disaster incidents, update affected population counts, upload CSV household registries, and maintain historical audit records.
        </p>
      </div>


      {/* 2. OVERALL METRIC SUMMARY CARDS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px', marginBottom: '30px' }}>
        
        <div style={{ background: '#ffffff', borderRadius: '16px', padding: '22px', border: '1px solid #c7d9f5', boxShadow: '0 4px 15px rgba(15,23,42,0.04)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 700 }}>Total Affected Population</span>
            <div style={{ background: '#fee2e2', color: '#dc2626', padding: '8px', borderRadius: '10px' }}>
              <Users size={20} />
            </div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#dc2626', marginBottom: '4px' }}>
            {totalAffectedSum.toLocaleString()}
          </div>
          <div style={{ fontSize: '0.78rem', color: '#059669', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
            <TrendingUp size={14} /> Synced to ECOWAS Regional EOC
          </div>
        </div>

        <div style={{ background: '#ffffff', borderRadius: '16px', padding: '22px', border: '1px solid #c7d9f5', boxShadow: '0 4px 15px rgba(15,23,42,0.04)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 700 }}>Displaced Persons (IDPs)</span>
            <div style={{ background: '#ffedd5', color: '#ea580c', padding: '8px', borderRadius: '10px' }}>
              <ShieldCheck size={20} />
            </div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#ea580c', marginBottom: '4px' }}>
            {totalDisplacedSum.toLocaleString()}
          </div>
          <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
            In emergency shelters & host communities
          </div>
        </div>

        <div style={{ background: '#ffffff', borderRadius: '16px', padding: '22px', border: '1px solid #c7d9f5', boxShadow: '0 4px 15px rgba(15,23,42,0.04)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 700 }}>Tracked Incidents</span>
            <div style={{ background: '#e0f2fe', color: '#0284c7', padding: '8px', borderRadius: '10px' }}>
              <Layers size={20} />
            </div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#0284c7', marginBottom: '4px' }}>
            {visibleIncidents.length} Disaster Events
          </div>
          <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
            {isAgency ? `Filtered to ${agencyAcronym} Reported Events` : 'Across 5 hazard categories'}
          </div>
        </div>

      </div>


      {/* FEATURED ANALYTICS: RATE OF CHANGE OF PEOPLE AFFECTED OVER TIME */}
      <div style={{
        background: '#ffffff',
        borderRadius: '20px',
        padding: '28px',
        border: '1px solid #c7d9f5',
        boxShadow: '0 8px 24px rgba(2, 132, 199, 0.06)',
        marginBottom: '32px'
      }}>

        {/* Header & Hazard Selector */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 10px', borderRadius: '50px', background: '#e0f2fe', color: '#0369a1', fontSize: '0.75rem', fontWeight: 700, marginBottom: '8px' }}>
              <Activity size={14} /> COUNTRY RATE OF CHANGE ANALYTICS
            </div>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
              Rate of Change & Trend of Affected Population ({currentPartner.country})
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
              Select a hazard type below to see how affected numbers are changing over time and check if things are getting better in {currentPartner.country}.
            </p>
          </div>

          {/* Hazard Filter Selector Buttons (Default: All Hazards) */}
          <div>
            <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '6px' }}>
              Select Hazard Filter:
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {['All', 'Floods', 'Drought', 'Landslides', 'Epidemics'].map(hazardKey => (
                <button
                  key={hazardKey}
                  onClick={() => setTrendHazardFilter(hazardKey)}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '8px',
                    border: trendHazardFilter === hazardKey ? '2px solid #0284c7' : '1px solid #cbd5e1',
                    background: trendHazardFilter === hazardKey ? '#0284c7' : '#f8fafc',
                    color: trendHazardFilter === hazardKey ? '#ffffff' : '#334155',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {hazardKey === 'All' ? '🌍 All Hazards (Default)' : hazardKey}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Rate of Change Summary Cards Banner */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '14px',
          padding: '16px',
          borderRadius: '12px',
          background: '#f8fafc',
          border: '1px solid #e2e8f0',
          marginBottom: '24px'
        }}>
          <div>
            <span style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 600 }}>Active Hazard Selected</span>
            <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0284c7' }}>
              {trendHazardFilter === 'All' ? 'All Hazard Types Combined' : trendHazardFilter}
            </div>
          </div>

          <div>
            <span style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 600 }}>Current Affected Count</span>
            <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>
              {currentCount.toLocaleString()} persons
            </div>
          </div>

          <div>
            <span style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 600 }}>Peak Impact (Jul W4)</span>
            <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#ea580c' }}>
              {peakCount.toLocaleString()} persons
            </div>
          </div>

          <div>
            <span style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 600 }}>Trend & Rate of Change</span>
            <div style={{
              fontSize: '0.88rem',
              fontWeight: 800,
              color: isThingsGettingBetter ? '#15803d' : '#dc2626',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              marginTop: '2px'
            }}>
              {isThingsGettingBetter ? <ArrowDownRight size={18} /> : <ArrowUpRight size={18} />}
              <span>{isThingsGettingBetter ? `Things Getting Better (${percentChange}%)` : `Escalating Impact (+${percentChange}%)`}</span>
            </div>
          </div>
        </div>

        {/* Interactive SVG Time Series Line Chart */}
        <div style={{ width: '100%', overflowX: 'auto' }}>
          <div style={{ minWidth: '650px', position: 'relative' }}>
            <svg viewBox={`0 0 ${graphWidth} ${graphHeight}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
              <defs>
                <linearGradient id="countryTrendGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0284c7" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#0284c7" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Horizontal Grid lines */}
              {[0.2, 0.4, 0.6, 0.8].map((ratio, idx) => {
                const y = paddingY + ratio * (graphHeight - paddingY * 2);
                return (
                  <line
                    key={idx}
                    x1={paddingX}
                    y1={y}
                    x2={graphWidth - paddingX}
                    y2={y}
                    stroke="#e2e8f0"
                    strokeDasharray="4 4"
                  />
                );
              })}

              {/* Area fill under graph line */}
              <path d={areaD} fill="url(#countryTrendGradient)" />

              {/* Graph Polyline */}
              <path d={pathD} fill="none" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />

              {/* Data Points / Nodes */}
              {points.map((pt, idx) => {
                const prevVal = idx > 0 ? points[idx - 1].val : pt.val;
                const diff = pt.val - prevVal;
                const isDown = diff < 0;

                return (
                  <g key={idx}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="6"
                      fill="#ffffff"
                      stroke="#0284c7"
                      strokeWidth="3.5"
                    />

                    <text
                      x={pt.x}
                      y={pt.y - 12}
                      textAnchor="middle"
                      fill="#0f172a"
                      fontSize="11"
                      fontWeight="800"
                    >
                      {(pt.val / 1000).toFixed(0)}k
                    </text>

                    <text
                      x={pt.x}
                      y={graphHeight - 8}
                      textAnchor="middle"
                      fill="#64748b"
                      fontSize="11"
                      fontWeight="600"
                    >
                      {pt.period}
                    </text>

                    {idx > 0 && (
                      <text
                        x={pt.x}
                        y={pt.y + 20}
                        textAnchor="middle"
                        fill={isDown ? '#16a34a' : '#dc2626'}
                        fontSize="10"
                        fontWeight="800"
                      >
                        {isDown ? `▼ ${(diff / 1000).toFixed(0)}k` : `▲ +${(diff / 1000).toFixed(0)}k`}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Note Footer */}
        <div style={{
          marginTop: '20px',
          padding: '12px 16px',
          borderRadius: '10px',
          background: isThingsGettingBetter ? '#f0fdf4' : '#fff7ed',
          border: isThingsGettingBetter ? '1px solid #bbf7d0' : '1px solid #ffedd5',
          fontSize: '0.82rem',
          color: isThingsGettingBetter ? '#166534' : '#9a3412',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <CheckCircle2 size={18} color={isThingsGettingBetter ? '#16a34a' : '#ea580c'} style={{ flexShrink: 0 }} />
          <span>
            <strong>Trend Summary for {currentPartner.country}:</strong> Affected count for <strong>{trendHazardFilter === 'All' ? 'All Hazards' : trendHazardFilter}</strong> decreased by <strong>{Math.abs(netDifference).toLocaleString()} persons ({Math.abs(percentChange)}%)</strong> in recent weeks, confirming that emergency response interventions are stabilizing the crisis.
          </span>
        </div>

      </div>


      {/* 3. DISASTER INCIDENTS & EVENTS TRACKER BY HAZARD CATEGORY */}
      <div style={{ marginBottom: '36px' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Layers size={20} color="#0284c7" /> Tracked Disaster Incidents & Events {isAgency && <span style={{ fontSize: '0.78rem', color: '#0284c7', fontWeight: 700, background: '#e0f2fe', padding: '3px 10px', borderRadius: '6px' }}>Showing {agencyAcronym} Agency Incidents Only</span>}
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {hazardCategories.map(cat => {
            const catIncidents = visibleIncidents.filter(inc => inc.hazard === cat);
            if (catIncidents.length === 0) return null; // Hide hazard categories that have no data!
            const catTotalAffected = catIncidents.reduce((sum, i) => sum + i.affected, 0);

            return (
              <div key={cat} style={{ background: '#ffffff', borderRadius: '18px', padding: '24px', border: '1px solid #cbd5e1', boxShadow: '0 4px 18px rgba(15,23,42,0.03)' }}>
                
                {/* Category Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '14px', borderBottom: '1px solid #e2e8f0', marginBottom: '16px' }}>
                  <div>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                      {cat} ({catIncidents.length} Events)
                    </h3>
                    <span style={{ fontSize: '0.78rem', color: '#64748b' }}>
                      Combined Category Total: <strong>{catTotalAffected.toLocaleString()} affected</strong>
                    </span>
                  </div>

                  <span style={{ background: '#e0f2fe', color: '#0369a1', fontSize: '0.74rem', fontWeight: 800, padding: '4px 10px', borderRadius: '6px' }}>
                    {cat}
                  </span>
                </div>

                {/* Specific Disaster Event Cards Grid under this Hazard */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px' }}>
                  {catIncidents.map(inc => (
                    <div
                      key={inc.id}
                      style={{
                        background: '#f8fafc',
                        borderRadius: '14px',
                        padding: '18px',
                        border: '1px solid #e2e8f0',
                        display: 'flex',
                        flexDirection: 'column',
                        justify: 'space-between',
                        gap: '14px'
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                          <h4 style={{ fontSize: '0.98rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                            {inc.eventName}
                          </h4>
                          <span style={{
                            background: inc.trend === 'increasing' ? '#fee2e2' : '#dcfce7',
                            color: inc.trend === 'increasing' ? '#dc2626' : '#15803d',
                            fontSize: '0.68rem',
                            fontWeight: 800,
                            padding: '2px 6px',
                            borderRadius: '4px'
                          }}>
                            {inc.status}
                          </span>
                        </div>

                        <div style={{ fontSize: '0.78rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '10px' }}>
                          <MapPin size={13} color="#0284c7" /> {inc.location} • <Calendar size={13} /> {inc.dateOccurred}
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', background: '#ffffff', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}>
                          <div>
                            <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 600 }}>Affected</div>
                            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a' }}>{inc.affected.toLocaleString()}</div>
                          </div>
                          <div>
                            <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 600 }}>Displaced</div>
                            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ea580c' }}>{inc.displaced.toLocaleString()}</div>
                          </div>
                        </div>
                      </div>

                      {/* TWO ACTION BUTTONS DIRECTLY ON EACH EVENT CARD! */}
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', paddingTop: '10px', borderTop: '1px solid #e2e8f0' }}>
                        <button
                          onClick={() => handleOpenUpdateModal(inc)}
                          style={{
                            background: '#0f172a',
                            color: '#ffffff',
                            border: 'none',
                            padding: '8px 10px',
                            borderRadius: '6px',
                            fontSize: '0.78rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '4px'
                          }}
                        >
                          <Edit3 size={13} color="#38bdf8" /> Update Count
                        </button>

                        <button
                          onClick={() => handleOpenCSVModal(inc)}
                          style={{
                            background: '#e0f2fe',
                            color: '#0369a1',
                            border: '1px solid #bae6fd',
                            padding: '8px 10px',
                            borderRadius: '6px',
                            fontSize: '0.78rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '4px'
                          }}
                        >
                          <FileSpreadsheet size={13} /> Upload CSV
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            );
          })}
        </div>
      </div>


      {/* 4. HISTORICAL AUDIT LOG OF POPULATION ADJUSTMENTS */}
      <div style={{ background: '#ffffff', borderRadius: '18px', padding: '28px', border: '1px solid #cbd5e1', boxShadow: '0 4px 18px rgba(15,23,42,0.03)' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a', margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <History size={20} color="#0284c7" /> Historical Population Adjustment Audit Log
        </h2>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0', textAlign: 'left' }}>
                <th style={{ padding: '12px 14px', color: '#64748b', fontWeight: 700 }}>Timestamp</th>
                <th style={{ padding: '12px 14px', color: '#64748b', fontWeight: 700 }}>Officer / Source</th>
                <th style={{ padding: '12px 14px', color: '#64748b', fontWeight: 700 }}>Disaster Incident</th>
                <th style={{ padding: '12px 14px', color: '#64748b', fontWeight: 700 }}>Mode</th>
                <th style={{ padding: '12px 14px', color: '#64748b', fontWeight: 700 }}>Old ➔ New Total</th>
                <th style={{ padding: '12px 14px', color: '#64748b', fontWeight: 700 }}>Net Delta</th>
                <th style={{ padding: '12px 14px', color: '#64748b', fontWeight: 700 }}>Operational Notes</th>
              </tr>
            </thead>
            <tbody>
              {historyLog.map(log => (
                <tr key={log.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '12px 14px', color: '#64748b', whiteSpace: 'nowrap' }}>{log.date}</td>
                  <td style={{ padding: '12px 14px', fontWeight: 700, color: '#0f172a' }}>{log.officer}</td>
                  <td style={{ padding: '12px 14px' }}>
                    <div style={{ fontWeight: 800, color: '#0f172a' }}>{log.eventName}</div>
                    <div style={{ fontSize: '0.74rem', color: '#0369a1' }}>{log.hazard}</div>
                  </td>
                  <td style={{ padding: '12px 14px' }}>
                    <span style={{ background: '#f1f5f9', color: '#334155', padding: '2px 8px', borderRadius: '4px', fontWeight: 700, fontSize: '0.74rem' }}>
                      {log.mode || 'Update'}
                    </span>
                  </td>
                  <td style={{ padding: '12px 14px', fontWeight: 600 }}>
                    {log.oldCount ? log.oldCount.toLocaleString() : '—'} ➔ <strong>{log.newCount.toLocaleString()}</strong>
                  </td>
                  <td style={{ padding: '12px 14px', fontWeight: 800, color: log.changeType === 'increase' ? '#dc2626' : '#15803d' }}>
                    {log.changeType === 'increase' ? '▲' : '▼'} {log.deltaAmount}
                  </td>
                  <td style={{ padding: '12px 14px', color: '#475569', maxWidth: '280px' }}>{log.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>


      {/* MODAL 1: UPDATE NUMBER FORM FOR SPECIFIC INCIDENT (NO ADJUSTMENT ACTION SELECTOR!) */}
      {activeIncidentForUpdate && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(15, 23, 42, 0.75)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px'
        }}>
          <div style={{ background: '#ffffff', borderRadius: '20px', maxWidth: '520px', width: '100%', padding: '28px 32px', border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                  Update Count: {activeIncidentForUpdate.eventName}
                </h3>
                <p style={{ margin: 0, fontSize: '0.82rem', color: '#64748b' }}>
                  {activeIncidentForUpdate.hazard} • {activeIncidentForUpdate.location}
                </p>
              </div>
              <button onClick={() => setActiveIncidentForUpdate(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleConfirmUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              
              {/* Previous Count Card */}
              <div style={{ padding: '12px 16px', borderRadius: '10px', background: '#f8fafc', border: '1px solid #cbd5e1', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 600 }}>Previous Recorded Total:</span>
                <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>
                  {activeIncidentForUpdate.affected.toLocaleString()} persons
                </span>
              </div>

              {/* NEW NUMBER INPUT */}
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                  New Number of People Affected *
                </label>
                <input
                  type="number"
                  placeholder="e.g. 94000"
                  value={newInputCount}
                  onChange={(e) => setNewInputCount(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}
                  required
                />
              </div>

              {/* AUTOMATIC DELTA COMPARISON PREVIEW */}
              {newInputCount && !isNaN(parseInt(newInputCount, 10)) && (
                <div style={{
                  padding: '10px 14px',
                  borderRadius: '8px',
                  background: parseInt(newInputCount, 10) >= activeIncidentForUpdate.affected ? '#fee2e2' : '#dcfce7',
                  color: parseInt(newInputCount, 10) >= activeIncidentForUpdate.affected ? '#991b1b' : '#166534',
                  fontSize: '0.82rem',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}>
                  {parseInt(newInputCount, 10) >= activeIncidentForUpdate.affected ? (
                    <>▲ Net Increase: +{(parseInt(newInputCount, 10) - activeIncidentForUpdate.affected).toLocaleString()} affected persons</>
                  ) : (
                    <>▼ Net Decrease: -{(activeIncidentForUpdate.affected - parseInt(newInputCount, 10)).toLocaleString()} affected persons</>
                  )}
                </div>
              )}

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                  Operational Reasoning for Count Change *
                </label>
                <textarea
                  rows={3}
                  placeholder="Explain why numbers increased or decreased..."
                  value={updateReason}
                  onChange={(e) => setUpdateReason(e.target.value)}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem', fontFamily: 'inherit' }}
                  required
                />
              </div>

              <div style={{ marginTop: '10px', display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button type="button" onClick={() => setActiveIncidentForUpdate(null)} style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#fff', color: '#334155', fontWeight: 600, cursor: 'pointer' }}>
                  Cancel
                </button>
                <button type="submit" style={{ padding: '10px 22px', borderRadius: '8px', border: 'none', background: '#0f172a', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>
                  Save & Upgrade Numbers
                </button>
              </div>
            </form>
          </div>
        </div>
      )}


      {/* MODAL 2: CSV IMPORT MODAL WITH TWO OPTIONS ("Add to List" vs "Replace List") */}
      {activeIncidentForCSV && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(15, 23, 42, 0.75)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px'
        }}>
          <div style={{ background: '#ffffff', borderRadius: '20px', maxWidth: '640px', width: '100%', padding: '28px 32px', border: '1px solid var(--border)', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                  Import CSV Register: {activeIncidentForCSV.eventName}
                </h3>
                <p style={{ margin: 0, fontSize: '0.82rem', color: '#0284c7', fontWeight: 600 }}>
                  {activeIncidentForCSV.hazard} • {activeIncidentForCSV.location}
                </p>
              </div>
              <button onClick={() => setActiveIncidentForCSV(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}>
                <X size={20} />
              </button>
            </div>

            {/* TWO CSV INGESTION MODE OPTIONS: "Add to List" vs "Replace List" */}
            <div style={{ marginBottom: '18px', padding: '14px', borderRadius: '12px', background: '#f8fafc', border: '1.5px solid #cbd5e1' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>
                Select CSV Ingestion Mode:
              </label>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setCsvMode('add')}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: csvMode === 'add' ? '2px solid #0284c7' : '1px solid #cbd5e1',
                    background: csvMode === 'add' ? '#e0f2fe' : '#ffffff',
                    color: csvMode === 'add' ? '#0369a1' : '#475569',
                    fontSize: '0.82rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2px',
                    textAlign: 'left'
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><PlusCircle size={14} /> Add to Existing List</span>
                  <span style={{ fontSize: '0.72rem', fontWeight: 500, color: '#64748b' }}>Appends CSV entries to current total ({activeIncidentForCSV.affected.toLocaleString()})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCsvMode('replace')}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: csvMode === 'replace' ? '2px solid #dc2626' : '1px solid #cbd5e1',
                    background: csvMode === 'replace' ? '#fee2e2' : '#ffffff',
                    color: csvMode === 'replace' ? '#991b1b' : '#475569',
                    fontSize: '0.82rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2px',
                    textAlign: 'left'
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><RefreshCw size={14} /> Replace / Overwrite List</span>
                  <span style={{ fontSize: '0.72rem', fontWeight: 500, color: '#64748b' }}>Replaces previous count completely with new CSV total</span>
                </button>
              </div>
            </div>

            {/* CSV Format Guidance & Sample Download */}
            <div style={{ padding: '12px 14px', borderRadius: '10px', background: '#f0f9ff', border: '1px solid #bae6fd', marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0369a1' }}>Required CSV Column Format Structure:</span>
                <button
                  onClick={handleDownloadSampleCSV}
                  style={{ background: '#0284c7', color: '#fff', border: 'none', padding: '4px 10px', borderRadius: '6px', fontSize: '0.74rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  <Download size={13} /> Sample Template CSV
                </button>
              </div>

              <div style={{ fontFamily: 'monospace', fontSize: '0.74rem', color: '#0f172a', background: '#ffffff', padding: '8px 10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
                Household_ID, Full_Name, District_Location, Hazard_Category, Displacement_Status, Family_Count, Special_Needs
              </div>
            </div>

            {/* File Upload Drop Area */}
            <div style={{ border: '2px dashed #cbd5e1', padding: '20px', borderRadius: '12px', textAlign: 'center', marginBottom: '16px', background: '#f8fafc' }}>
              <FileSpreadsheet size={32} color="#0284c7" style={{ marginBottom: '6px' }} />
              <div style={{ fontSize: '0.86rem', fontWeight: 700, color: '#0f172a' }}>
                Select CSV Household Registry File
              </div>
              <input
                type="file"
                accept=".csv"
                onChange={handleCSVFileChange}
                style={{ marginTop: '10px', fontSize: '0.82rem' }}
              />
            </div>

            {/* Parsed Rows Preview */}
            {csvPreviewData.length > 0 && (
              <div style={{ marginBottom: '16px' }}>
                <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#059669', marginBottom: '6px' }}>
                  ✓ Parsed {csvPreviewData.length} Household Registry Entries
                </div>

                <div style={{ maxHeight: '140px', overflowY: 'auto', border: '1px solid #cbd5e1', borderRadius: '8px' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.76rem' }}>
                    <thead style={{ background: '#f1f5f9' }}>
                      <tr>
                        <th style={{ padding: '6px 8px', textAlign: 'left' }}>HH ID</th>
                        <th style={{ padding: '6px 8px', textAlign: 'left' }}>Name</th>
                        <th style={{ padding: '6px 8px', textAlign: 'left' }}>Location</th>
                        <th style={{ padding: '6px 8px', textAlign: 'left' }}>Status</th>
                        <th style={{ padding: '6px 8px', textAlign: 'left' }}>Family</th>
                      </tr>
                    </thead>
                    <tbody>
                      {csvPreviewData.map((row, i) => (
                        <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }}>
                          <td style={{ padding: '6px 8px', fontWeight: 700 }}>{row.id}</td>
                          <td style={{ padding: '6px 8px' }}>{row.name}</td>
                          <td style={{ padding: '6px 8px' }}>{row.location}</td>
                          <td style={{ padding: '6px 8px' }}>{row.status}</td>
                          <td style={{ padding: '6px 8px', fontWeight: 700 }}>{row.count}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button type="button" onClick={() => setActiveIncidentForCSV(null)} style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#fff', color: '#334155', fontWeight: 600, cursor: 'pointer' }}>
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmCSVUpload}
                disabled={csvPreviewData.length === 0}
                style={{ padding: '10px 22px', borderRadius: '8px', border: 'none', background: csvPreviewData.length > 0 ? (csvMode === 'add' ? '#0284c7' : '#dc2626') : '#94a3b8', color: '#fff', fontWeight: 700, cursor: csvPreviewData.length > 0 ? 'pointer' : 'not-allowed' }}
              >
                {csvMode === 'add' ? 'Add CSV to List' : 'Replace List with CSV'}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
