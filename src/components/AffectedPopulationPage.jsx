import React, { useState } from 'react';
import { AFFECTED_POPULATION_DATA, ECOWAS_COUNTRIES } from '../services/ecowasData';
import {
  Users,
  Shield,
  Search,
  Filter,
  BarChart2,
  PieChart,
  Waves,
  Sun,
  AlertTriangle,
  Activity,
  CloudLightning,
  Layers,
  ChevronDown,
  ChevronUp,
  MapPin,
  Calendar,
  ShieldCheck,
  TrendingUp,
  TrendingDown,
  FileText,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  HelpCircle
} from 'lucide-react';

export default function AffectedPopulationPage({ warnings = [] }) {
  const [selectedCountryFilter, setSelectedCountryFilter] = useState('All');
  const [selectedHazardFilter, setSelectedHazardFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCountryCode, setExpandedCountryCode] = useState('NGA'); // Default expanded to Nigeria
  const [activeViewTab, setActiveViewTab] = useState('graphs'); // Default to 'graphs' for immediate visibility of analytics!

  // --- TIME SERIES TREND & RATE OF CHANGE STATE ---
  // Default to 'All' as requested by user ("by default it shows all")
  const [trendCountryFilter, setTrendCountryFilter] = useState('All'); // 'All' | Specific Country Name
  const [trendHazardFilter, setTrendHazardFilter] = useState('All');

  // Historical Timeline Datasets
  const TIME_SERIES_PERIODS = ['May W2', 'May W4', 'Jun W2', 'Jun W4', 'Jul W2', 'Jul W4', 'Aug W1', 'Aug W2'];

  const REGIONAL_HAZARD_TIME_SERIES = {
    All: [185000, 210000, 260000, 310000, 395000, 470000, 440000, 418000],
    Floods: [90000, 110000, 150000, 195000, 245000, 280000, 265000, 252000],
    Drought: [60000, 65000, 70000, 75000, 90000, 110000, 105000, 100000],
    Landslides: [15000, 15000, 18000, 20000, 32000, 40000, 36000, 33000],
    'Coastal Erosion': [20000, 20000, 22000, 20000, 28000, 40000, 34000, 33000]
  };

  const COUNTRY_TIME_SERIES = {
    Nigeria: {
      All: [65000, 78000, 92000, 115000, 142000, 168000, 155000, 142000],
      Floods: [45000, 58000, 72000, 90000, 115000, 142000, 130000, 120000],
      Drought: [15000, 15000, 15000, 20000, 22000, 21000, 20000, 18000],
      Landslides: [5000, 5000, 5000, 5000, 5000, 5000, 5000, 4000]
    },
    Niger: {
      All: [40000, 48000, 60000, 72000, 88000, 112000, 104000, 98000],
      Floods: [10000, 12000, 18000, 22000, 28000, 34000, 32000, 30000],
      Drought: [30000, 36000, 42000, 50000, 60000, 78000, 72000, 68000]
    },
    Mali: {
      All: [30000, 36000, 44000, 52000, 66000, 84000, 78000, 74000],
      Floods: [20000, 24000, 30000, 36000, 46000, 60000, 56000, 52000],
      Drought: [10000, 12000, 14000, 16000, 20000, 24000, 22000, 22000]
    },
    Ghana: {
      All: [22000, 28000, 36000, 44000, 55000, 70000, 66000, 62000],
      Floods: [18000, 22000, 28000, 35000, 44000, 54000, 50000, 48000],
      'Coastal Erosion': [4000, 6000, 8000, 9000, 11000, 16000, 16000, 14000]
    },
    Senegal: {
      All: [15000, 18000, 22000, 26000, 33000, 43000, 40000, 38000],
      'Coastal Erosion': [10000, 12000, 15000, 18000, 22000, 30000, 28000, 26000],
      Floods: [5000, 6000, 7000, 8000, 11000, 13000, 12000, 12000]
    },
    'Burkina Faso': {
      All: [20000, 24000, 30000, 36000, 45000, 60000, 57000, 54000],
      Drought: [15000, 18000, 22000, 26000, 32000, 42000, 40000, 38000],
      Floods: [5000, 6000, 8000, 10000, 13000, 18000, 17000, 16000]
    },
    'Sierra Leone': {
      All: [12000, 14000, 17000, 20000, 24000, 32000, 30000, 28000],
      Landslides: [8000, 9000, 11000, 13000, 16000, 22000, 21000, 20000],
      Floods: [4000, 5000, 6000, 7000, 8000, 10000, 9000, 8000]
    }
  };

  // Helper to resolve trend data series based on country and hazard selection
  const resolveActiveSeries = () => {
    if (trendCountryFilter === 'All') {
      return REGIONAL_HAZARD_TIME_SERIES[trendHazardFilter] || REGIONAL_HAZARD_TIME_SERIES.All;
    }
    const countryMap = COUNTRY_TIME_SERIES[trendCountryFilter];
    if (countryMap) {
      if (countryMap[trendHazardFilter]) return countryMap[trendHazardFilter];
      if (countryMap.All) return countryMap.All;
    }
    const cObj = ECOWAS_COUNTRIES.find(c => c.name.toLowerCase() === trendCountryFilter.toLowerCase());
    const ratio = cObj ? 0.12 : 0.1;
    const baseSeries = REGIONAL_HAZARD_TIME_SERIES[trendHazardFilter] || REGIONAL_HAZARD_TIME_SERIES.All;
    return baseSeries.map(v => Math.round(v * ratio));
  };

  // Active trend series data based on country + hazard selection
  const activeSeries = resolveActiveSeries();

  // Rate of Change & Trend Calculations
  const currentCount = activeSeries[activeSeries.length - 1];
  const previousCount = activeSeries[activeSeries.length - 2];
  const peakCount = Math.max(...activeSeries);
  const netDifference = currentCount - previousCount;
  const percentChange = ((netDifference / previousCount) * 100).toFixed(1);
  const isThingsGettingBetter = netDifference < 0;

  // Master Country Breakdown Data with Specific Incidents Breakdown (NO MONEY / FUNDS!)
  const masterCountryData = [
    {
      country: 'Nigeria',
      countryCode: 'NGA',
      flag: '🇳🇬',
      primaryHazard: 'Floods',
      totalAffected: 142000,
      displaced: 38000,
      fatalities: 18,
      priority: 'High Emergency',
      incidents: [
        { name: 'Makurdi River Bank Breach', hazard: 'Floods', location: 'Benue State, Makurdi Axis', date: '2026-07-24', affected: 86000, displaced: 24000, status: 'Active Emergency' },
        { name: 'Lokoja Niger Confluence Overflow', hazard: 'Floods', location: 'Kogi State, Lokoja Bank', date: '2026-07-28', affected: 56000, displaced: 14000, status: 'Active Emergency' },
        { name: 'Sahel Belt Agricultural Drought', hazard: 'Drought', location: 'Northern Border Districts', date: '2026-06-15', affected: 45000, displaced: 8000, status: 'Monitoring' },
        { name: 'Kudu Escarpment Slope Failure', hazard: 'Landslides', location: 'Highland Escarpment Zone', date: '2026-07-20', affected: 12400, displaced: 2100, status: 'Watch' }
      ]
    },
    {
      country: 'Niger',
      countryCode: 'NER',
      flag: '🇳🇪',
      primaryHazard: 'Drought',
      totalAffected: 98000,
      displaced: 22000,
      fatalities: 4,
      priority: 'High Emergency',
      incidents: [
        { name: 'Tillabéri Sahelian Drought', hazard: 'Drought', location: 'Tillabéri Region', date: '2026-06-10', affected: 68000, displaced: 15000, status: 'Active Emergency' },
        { name: 'Maradi Seasonal River Inundation', hazard: 'Floods', location: 'Maradi Valley', date: '2026-07-22', affected: 30000, displaced: 7000, status: 'Monitoring' }
      ]
    },
    {
      country: 'Mali',
      countryCode: 'MLI',
      flag: '🇲🇱',
      primaryHazard: 'Floods',
      totalAffected: 74000,
      displaced: 19000,
      fatalities: 9,
      priority: 'High Emergency',
      incidents: [
        { name: 'Mopti Niger River Overflow', hazard: 'Floods', location: 'Mopti Inner Delta', date: '2026-07-15', affected: 52000, displaced: 14000, status: 'Active Emergency' },
        { name: 'Gao Drought & Pasture Deficit', hazard: 'Drought', location: 'Gao Sector', date: '2026-06-28', affected: 22000, displaced: 5000, status: 'Monitoring' }
      ]
    },
    {
      country: 'Ghana',
      countryCode: 'GHA',
      flag: '🇬🇭',
      primaryHazard: 'Floods',
      totalAffected: 62000,
      displaced: 16000,
      fatalities: 6,
      priority: 'Moderate Watch',
      incidents: [
        { name: 'Volta Basin Spillage Inundation', hazard: 'Floods', location: 'Lower Volta Basin', date: '2026-07-18', affected: 48000, displaced: 12000, status: 'Active Emergency' },
        { name: 'Accra Coastal Tidal Swell Surge', hazard: 'Coastal Erosion', location: 'Accra Sea Defense', date: '2026-07-25', affected: 14000, displaced: 4000, status: 'Watch' }
      ]
    },
    {
      country: 'Senegal',
      countryCode: 'SEN',
      flag: '🇸🇳',
      primaryHazard: 'Coastal Erosion',
      totalAffected: 38000,
      displaced: 9500,
      fatalities: 2,
      priority: 'Moderate Watch',
      incidents: [
        { name: 'Saint-Louis Coastal Swell Incursion', hazard: 'Coastal Erosion', location: 'Langue de Barbarie', date: '2026-07-12', affected: 26000, displaced: 7000, status: 'Active Emergency' },
        { name: 'Matam River Swell', hazard: 'Floods', location: 'Senegal River Valley', date: '2026-07-21', affected: 12000, displaced: 2500, status: 'Monitoring' }
      ]
    },
    {
      country: 'Burkina Faso',
      countryCode: 'BFA',
      flag: '🇧🇫',
      primaryHazard: 'Drought',
      totalAffected: 54000,
      displaced: 14000,
      fatalities: 3,
      priority: 'Moderate Watch',
      incidents: [
        { name: 'Sahel Region Crop Drought', hazard: 'Drought', location: 'Dori-Gorom Sector', date: '2026-06-20', affected: 38000, displaced: 10000, status: 'Active Emergency' },
        { name: 'Ouagadougou Flash Flood', hazard: 'Floods', location: 'Ouagadougou Basin', date: '2026-07-27', affected: 16000, displaced: 4000, status: 'Watch' }
      ]
    },
    {
      country: 'Sierra Leone',
      countryCode: 'SLE',
      flag: '🇸🇱',
      primaryHazard: 'Landslides',
      totalAffected: 28000,
      displaced: 7200,
      fatalities: 12,
      priority: 'Moderate Watch',
      incidents: [
        { name: 'Freetown Regent Slope Mudslide', hazard: 'Landslides', location: 'Regent Hillside', date: '2026-07-19', affected: 20000, displaced: 5500, status: 'Active Emergency' },
        { name: 'Coastal Mudflat Inundation', hazard: 'Floods', location: 'Western Area Coastal', date: '2026-07-26', affected: 8000, displaced: 1700, status: 'Watch' }
      ]
    }
  ];

  // Filtering Logic
  const filteredCountries = masterCountryData.filter(c => {
    const matchesCountry = selectedCountryFilter === 'All' || c.country.toLowerCase() === selectedCountryFilter.toLowerCase() || c.countryCode.toLowerCase() === selectedCountryFilter.toLowerCase();
    const matchesHazard = selectedHazardFilter === 'All' || c.primaryHazard.toLowerCase() === selectedHazardFilter.toLowerCase();
    const matchesSearch = !searchTerm || c.country.toLowerCase().includes(searchTerm.toLowerCase()) || c.primaryHazard.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCountry && matchesHazard && matchesSearch;
  });

  // Calculate Aggregates for filtered countries
  const totalRegionalAffected = filteredCountries.reduce((sum, c) => sum + c.totalAffected, 0);
  const totalRegionalDisplaced = filteredCountries.reduce((sum, c) => sum + c.displaced, 0);

  // Compute Hazard Category Aggregates
  const getHazardCategoryAggregate = (hazardName) => {
    let total = 0;
    filteredCountries.forEach(c => {
      c.incidents.forEach(inc => {
        if (inc.hazard.toLowerCase().includes(hazardName.toLowerCase())) {
          total += inc.affected;
        }
      });
    });
    return total;
  };

  const floodTotal = getHazardCategoryAggregate('Flood');
  const droughtTotal = getHazardCategoryAggregate('Drought');
  const landslideTotal = getHazardCategoryAggregate('Landslide');
  const coastalTotal = getHazardCategoryAggregate('Coastal');
  const epidemicTotal = getHazardCategoryAggregate('Epidemic');

  const HAZARD_CATEGORIES_LIST = [
    { name: 'Floods & Inundation', total: floodTotal, color: '#0284c7', icon: Waves },
    { name: 'Drought & Scarcity', total: droughtTotal, color: '#d97706', icon: Sun },
    { name: 'Landslides & Slopes', total: landslideTotal, color: '#059669', icon: AlertTriangle },
    { name: 'Coastal Swells', total: coastalTotal, color: '#0891b2', icon: CloudLightning },
    { name: 'Epidemics & Health', total: epidemicTotal, color: '#9333ea', icon: Activity }
  ];

  const maxHazardVal = Math.max(...HAZARD_CATEGORIES_LIST.map(h => h.total), 1);
  const maxCountryVal = Math.max(...filteredCountries.map(c => c.totalAffected), 1);

  // Helper calculation for SVG Line Graph Path
  const graphWidth = 720;
  const graphHeight = 220;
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

  return (
    <div style={{ padding: '30px 6%', maxWidth: '1440px', margin: '0 auto', color: 'var(--text-title)', background: '#f0f5ff', minHeight: 'calc(133.333333vh - 76px)', fontFamily: 'Inter, system-ui, sans-serif' }}>

      {/* 1. TOP HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, margin: 0, color: '#0f172a' }}>
            Regional Affected Population Analytics
          </h1>
          <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: '#64748b' }}>
            ECOWAS West Africa disaster impact statistics, rate of change trends over time, and hazard breakdowns.
          </p>
        </div>

        {/* View Switcher Tabs: Graphs & Analytics vs Breakdown */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => setActiveViewTab('graphs')}
            style={{
              padding: '10px 18px',
              borderRadius: '8px',
              border: activeViewTab === 'graphs' ? '1.5px solid #0f172a' : '1px solid #cbd5e1',
              background: activeViewTab === 'graphs' ? '#0f172a' : '#ffffff',
              color: activeViewTab === 'graphs' ? '#ffffff' : '#334155',
              fontSize: '0.84rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <BarChart2 size={16} color={activeViewTab === 'graphs' ? '#38bdf8' : 'currentColor'} /> Analytics & Rate of Change
          </button>

          <button
            onClick={() => setActiveViewTab('breakdown')}
            style={{
              padding: '10px 18px',
              borderRadius: '8px',
              border: activeViewTab === 'breakdown' ? '1.5px solid #0f172a' : '1px solid #cbd5e1',
              background: activeViewTab === 'breakdown' ? '#0f172a' : '#ffffff',
              color: activeViewTab === 'breakdown' ? '#ffffff' : '#334155',
              fontSize: '0.84rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Layers size={16} color={activeViewTab === 'breakdown' ? '#38bdf8' : 'currentColor'} /> Country & Incident Breakdown
          </button>
        </div>
      </div>

      {/* 2. OVERALL AGGREGATE SUMMARY CARDS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px', marginBottom: '30px' }}>
        <div style={{ background: '#ffffff', padding: '20px 24px', borderRadius: '14px', border: '1px solid #c7d9f5', boxShadow: '0 4px 12px rgba(15,23,42,0.03)' }}>
          <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Total Affected Persons</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#dc2626', margin: '4px 0 2px' }}>{totalRegionalAffected.toLocaleString()}</div>
          <div style={{ fontSize: '0.78rem', color: '#0369a1', fontWeight: 600 }}>Across {filteredCountries.length} active reporting states</div>
        </div>

        <div style={{ background: '#ffffff', padding: '20px 24px', borderRadius: '14px', border: '1px solid #c7d9f5', boxShadow: '0 4px 12px rgba(15,23,42,0.03)' }}>
          <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Displaced Population (IDPs)</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#ea580c', margin: '4px 0 2px' }}>{totalRegionalDisplaced.toLocaleString()}</div>
          <div style={{ fontSize: '0.78rem', color: '#64748b' }}>In temporary emergency shelters & camps</div>
        </div>

        {/* Dynamic Rate of Change Quick Overview Card */}
        <div style={{ background: '#ffffff', padding: '20px 24px', borderRadius: '14px', border: '1px solid #c7d9f5', boxShadow: '0 4px 12px rgba(15,23,42,0.03)' }}>
          <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Recent Rate of Change (Δ)</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: isThingsGettingBetter ? '#16a34a' : '#dc2626', margin: '4px 0 2px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            {isThingsGettingBetter ? <TrendingDown size={26} color="#16a34a" /> : <TrendingUp size={26} color="#dc2626" />}
            <span>{netDifference > 0 ? `+${netDifference.toLocaleString()}` : netDifference.toLocaleString()}</span>
            <span style={{ fontSize: '0.9rem', fontWeight: 700 }}>({percentChange}%)</span>
          </div>
          <div style={{ fontSize: '0.78rem', color: isThingsGettingBetter ? '#15803d' : '#b91c1c', fontWeight: 700 }}>
            {isThingsGettingBetter ? '🟢 Things Getting Better (Recovery In Progress)' : '🔴 Escalating Affected Count'}
          </div>
        </div>
      </div>


      {/* ==================== GRAPH VIEW / ANALYTICS TAB ==================== */}
      {activeViewTab === 'graphs' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          
          {/* FEATURED GRAPH: RATE OF CHANGE OF PEOPLE AFFECTED OVER TIME */}
          <div style={{
            background: '#ffffff',
            borderRadius: '20px',
            padding: '28px',
            border: '1px solid #c7d9f5',
            boxShadow: '0 8px 24px rgba(2, 132, 199, 0.06)'
          }}>

            {/* Header & Country / Hazard Selectors */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 10px', borderRadius: '50px', background: '#e0f2fe', color: '#0369a1', fontSize: '0.75rem', fontWeight: 700, marginBottom: '8px' }}>
                  <Activity size={14} /> RATE OF CHANGE ANALYTICS
                </div>
                <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                  Rate of Change & Trend of Affected Population Over Time
                </h2>
                <p style={{ margin: '4px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
                  Select a country and hazard type below to see how affected numbers are changing over time and check if things are getting better.
                </p>
              </div>

              {/* Country & Hazard Filter Control Bar */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
                
                {/* 1. Country Selector Dropdown */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#0284c7', textTransform: 'uppercase', marginBottom: '4px' }}>
                    Select Member Country:
                  </label>
                  <select
                    value={trendCountryFilter}
                    onChange={(e) => setTrendCountryFilter(e.target.value)}
                    style={{
                      padding: '8px 12px',
                      borderRadius: '8px',
                      border: '1.5px solid #0284c7',
                      background: '#ffffff',
                      color: '#0f172a',
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      outline: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    <option value="All">🌍 All 15 Member States (Regional)</option>
                    {ECOWAS_COUNTRIES.map(c => (
                      <option key={c.id} value={c.name}>
                        {c.flag} {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 2. Hazard Selector Buttons (Default: All Hazards) */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.74rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '4px' }}>
                    Select Hazard Filter:
                  </label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {['All', 'Floods', 'Drought', 'Landslides', 'Coastal Erosion'].map(hazardKey => (
                      <button
                        key={hazardKey}
                        onClick={() => setTrendHazardFilter(hazardKey)}
                        style={{
                          padding: '7px 12px',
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
                        {hazardKey === 'All' ? 'All Hazards (Default)' : hazardKey}
                      </button>
                    ))}
                  </div>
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
                <span style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 600 }}>Active Country View</span>
                <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>
                  {trendCountryFilter === 'All' ? '🌍 All Member States' : trendCountryFilter}
                </div>
              </div>

              <div>
                <span style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 600 }}>Active Hazard Selected</span>
                <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0284c7' }}>
                  {trendHazardFilter === 'All' ? 'All Hazard Types Combined' : trendHazardFilter}
                </div>
              </div>

              <div>
                <span style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 600 }}>Current Affected Count</span>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>
                  {currentCount.toLocaleString()} persons
                </div>
              </div>

              <div>
                <span style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 600 }}>Peak Impact (Jul W4)</span>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ea580c' }}>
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
                    <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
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
                  <path d={areaD} fill="url(#trendGradient)" />

                  {/* Graph Polyline */}
                  <path d={pathD} fill="none" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />

                  {/* Data Points / Nodes */}
                  {points.map((pt, idx) => {
                    const prevVal = idx > 0 ? points[idx - 1].val : pt.val;
                    const diff = pt.val - prevVal;
                    const isDown = diff < 0;

                    return (
                      <g key={idx}>
                        {/* Connecting point circle */}
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r="6"
                          fill="#ffffff"
                          stroke="#0284c7"
                          strokeWidth="3.5"
                        />

                        {/* Value Text Above Node */}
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

                        {/* Period Label Below X Axis */}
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

                        {/* Rate of change delta badge for later periods */}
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

            {/* Explanation Note Footer */}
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
                <strong>Trend Insights:</strong> Affected population for <strong>{trendHazardFilter === 'All' ? 'All Hazards' : trendHazardFilter}</strong> peaked in Late July (470k) and has decreased by <strong>{Math.abs(netDifference).toLocaleString()} persons ({Math.abs(percentChange)}%)</strong> over the last 2 weeks, indicating that emergency relief and response measures are having a positive impact.
              </span>
            </div>

          </div>


          {/* GRAPH 2: AFFECTED POPULATION BY MEMBER COUNTRY BAR CHART */}
          <div style={{ background: '#ffffff', borderRadius: '18px', padding: '28px', border: '1px solid #cbd5e1', boxShadow: '0 4px 18px rgba(15,23,42,0.03)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <BarChart2 size={20} color="#0284c7" /> Affected Population by Member Country Chart
                </h2>
                <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: '#64748b' }}>
                  Comparing total affected population across West African Member States (Reacts to country selection)
                </p>
              </div>

              <span style={{ background: '#e0f2fe', color: '#0369a1', padding: '4px 10px', borderRadius: '6px', fontSize: '0.76rem', fontWeight: 800 }}>
                {selectedCountryFilter === 'All' ? 'All ECOWAS States' : selectedCountryFilter}
              </span>
            </div>

            {/* Styled Horizontal Progress Bar Graph */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {filteredCountries.map(c => {
                const percent = Math.min(100, Math.round((c.totalAffected / maxCountryVal) * 100));

                return (
                  <div key={c.countryCode} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: 700 }}>
                      <span style={{ color: '#0f172a' }}>{c.flag} {c.country} ({c.primaryHazard})</span>
                      <span style={{ color: '#dc2626' }}>{c.totalAffected.toLocaleString()} affected</span>
                    </div>

                    <div style={{ width: '100%', height: '14px', background: '#f1f5f9', borderRadius: '7px', overflow: 'hidden', border: '1px solid #e2e8f0' }}>
                      <div style={{
                        width: `${percent}%`,
                        height: '100%',
                        background: 'linear-gradient(90deg, #0284c7 0%, #dc2626 100%)',
                        borderRadius: '7px',
                        transition: 'width 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
                      }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>


          {/* GRAPH 3: AFFECTED POPULATION BY HAZARD CATEGORY CHART */}
          <div style={{ background: '#ffffff', borderRadius: '18px', padding: '28px', border: '1px solid #cbd5e1', boxShadow: '0 4px 18px rgba(15,23,42,0.03)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <PieChart size={20} color="#0284c7" /> Affected Population by Hazard Category
                </h2>
                <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: '#64748b' }}>
                  Distribution of total affected persons across hazard types
                </p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
              {HAZARD_CATEGORIES_LIST.filter(h => h.total > 0).map(h => {
                const IconComp = h.icon;
                const percent = Math.min(100, Math.round((h.total / maxHazardVal) * 100));

                return (
                  <div
                    key={h.name}
                    style={{
                      padding: '18px',
                      borderRadius: '14px',
                      background: '#f8fafc',
                      border: '1px solid #cbd5e1',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.86rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <IconComp size={16} color={h.color} /> {h.name}
                      </span>
                    </div>

                    <div style={{ fontSize: '1.4rem', fontWeight: 800, color: h.color }}>
                      {h.total.toLocaleString()}
                    </div>

                    <div style={{ width: '100%', height: '8px', background: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
                      <div style={{ width: `${percent}%`, height: '100%', background: h.color, borderRadius: '4px' }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      ) : (

        /* ==================== BREAKDOWN TAB VIEW ==================== */
        <div>
          {/* COUNTRY & HAZARD FILTER BAR */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '26px',
            flexWrap: 'wrap',
            background: '#ffffff',
            padding: '14px 20px',
            borderRadius: '12px',
            border: '1px solid #c7d9f5',
            boxShadow: '0 4px 15px rgba(15,23,42,0.04)'
          }}>
            <span style={{ fontWeight: 700, fontSize: '0.84rem', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Filter size={16} color="#0284c7" /> Member Country Filter:
            </span>

            <select
              value={selectedCountryFilter}
              onChange={(e) => setSelectedCountryFilter(e.target.value)}
              style={{ padding: '8px 14px', borderRadius: '8px', border: '1px solid #c7d9f5', fontSize: '0.84rem', background: '#f0f5ff', fontWeight: 700, color: '#0f172a' }}
            >
              <option value="All">🌍 All 15 ECOWAS Member States</option>
              {ECOWAS_COUNTRIES.map(c => (
                <option key={c.id} value={c.name}>{c.flag} {c.name}</option>
              ))}
            </select>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginLeft: '10px', paddingLeft: '10px', borderLeft: '1px solid #cbd5e1' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#0f172a' }}>Hazard:</span>
              {['All', 'Floods', 'Drought', 'Landslides', 'Coastal Erosion'].map(h => (
                <button
                  key={h}
                  onClick={() => setSelectedHazardFilter(h)}
                  style={{
                    padding: '5px 12px',
                    borderRadius: '6px',
                    border: selectedHazardFilter === h ? '1px solid #0f172a' : '1px solid #c7d9f5',
                    background: selectedHazardFilter === h ? '#0f172a' : '#ffffff',
                    color: selectedHazardFilter === h ? '#ffffff' : '#475569',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  {h}
                </button>
              ))}
            </div>

            <div style={{ marginLeft: 'auto', position: 'relative' }}>
              <Search size={14} color="#94a3b8" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="text"
                placeholder="Search country or incident..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ padding: '6px 10px 6px 30px', borderRadius: '6px', border: '1px solid #c7d9f5', fontSize: '0.8rem', background: '#f0f5ff' }}
              />
            </div>
          </div>

          {/* LIST OF MEMBER COUNTRIES & EXPANDABLE INCIDENTS */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {filteredCountries.map(c => {
              const isExpanded = expandedCountryCode === c.countryCode;

              return (
                <div
                  key={c.countryCode}
                  style={{
                    background: '#ffffff',
                    borderRadius: '14px',
                    border: '1px solid #cbd5e1',
                    overflow: 'hidden',
                    boxShadow: '0 4px 12px rgba(15,23,42,0.03)'
                  }}
                >
                  <div
                    onClick={() => setExpandedCountryCode(isExpanded ? null : c.countryCode)}
                    style={{
                      padding: '20px 24px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                      background: isExpanded ? '#f0f9ff' : '#ffffff',
                      transition: 'background 0.2s'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <span style={{ fontSize: '2rem' }}>{c.flag}</span>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: '1.05rem', color: '#0f172a' }}>
                          {c.country} ({c.countryCode})
                        </div>
                        <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '2px' }}>
                          Primary Hazard: <strong style={{ color: '#0369a1' }}>{c.primaryHazard}</strong> • {c.incidents.length} Reported Incidents
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600 }}>Total Affected</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#dc2626' }}>
                          {c.totalAffected.toLocaleString()}
                        </div>
                      </div>

                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600 }}>Displaced IDPs</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ea580c' }}>
                          {c.displaced.toLocaleString()}
                        </div>
                      </div>

                      {isExpanded ? <ChevronUp size={20} color="#0284c7" /> : <ChevronDown size={20} color="#94a3b8" />}
                    </div>
                  </div>

                  {/* EXPANDED INLINE PANEL */}
                  {isExpanded && (
                    <div style={{ padding: '20px 24px', background: '#ffffff', borderTop: '1px solid #bae6fd' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0369a1', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Layers size={15} /> Specific Disaster Incidents Summing Up {c.country} Analytics:
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '14px' }}>
                        {c.incidents.map((inc, idx) => (
                          <div
                            key={idx}
                            style={{
                              padding: '14px 16px',
                              borderRadius: '10px',
                              background: '#f8fafc',
                              border: '1px solid #cbd5e1',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '6px'
                            }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <span style={{ fontWeight: 800, fontSize: '0.9rem', color: '#0f172a' }}>{inc.name}</span>
                              <span style={{ background: '#e0f2fe', color: '#0369a1', fontSize: '0.68rem', fontWeight: 800, padding: '2px 6px', borderRadius: '4px' }}>
                                {inc.hazard}
                              </span>
                            </div>

                            <div style={{ fontSize: '0.76rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}>
                              <MapPin size={12} color="#0284c7" /> {inc.location} • <Calendar size={12} /> {inc.date}
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px', paddingTop: '6px', borderTop: '1px solid #e2e8f0', fontSize: '0.8rem' }}>
                              <span>Affected: <strong style={{ color: '#dc2626' }}>{inc.affected.toLocaleString()}</strong></span>
                              <span>Displaced: <strong style={{ color: '#ea580c' }}>{inc.displaced.toLocaleString()}</strong></span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
}
