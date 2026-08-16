import React, { useState } from 'react';
import {
  REPORTED_ALERTS,
  ECOWAS_COUNTRIES,
  AGENCY_FORECASTS
} from '../services/ecowasData';
import {
  ShieldAlert,
  Radio,
  Activity,
  Users,
  AlertTriangle,
  Filter,
  PlusCircle,
  Clock,
  MapPin,
  Flame,
  CloudRain,
  Sun,
  Bug,
  Waves,
  Stethoscope,
  X,
  Search,
  CheckCircle2,
  CloudLightning,
  Sparkles,
  Lock,
  Building2,
  Pencil,
  Sliders,
  Settings
} from 'lucide-react';

export default function WarningsPage({
  userSession,
  warnings = [],
  forecasts: forecastsProp,
  onToggleStandby,
  onUnpublish,
  onVisibilityChange,
  onUpdateWarning,
  onPublishWarning,
  onPublishForecast,
  onUpdateForecast,
  onForecastVisibilityChange,
  defaultFilterCountry,
  defaultFilterHazard
}) {
  const userCountryName = userSession?.countryName || defaultFilterCountry || 'Nigeria';
  const userAgencyName = userSession?.agencyName || `${userCountryName} Emergency Authority`;
  const agencyAcronym = userSession?.primaryAgencyAcronym || '';
  const isAgency = userSession?.role === 'agency';
  const isPartner = userSession?.role === 'partner';
  const isRegional = userSession?.role === 'regional';

  const [selectedCountryFilter, setSelectedCountryFilter] = useState(defaultFilterCountry || 'All');
  const [selectedHazardFilter, setSelectedHazardFilter] = useState(defaultFilterHazard || 'All');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState('All'); // 'All', 'Active', 'Standby'
  const [agencyScopeFilter, setAgencyScopeFilter] = useState(isAgency ? 'my_agency' : 'country_all'); // 'my_agency' | 'country_all'
  const [searchTerm, setSearchTerm] = useState('');
  
  // Single Unified Report Modal State
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  // Edit Warning Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingWarningId, setEditingWarningId] = useState(null);
  const [editForm, setEditForm] = useState({
    headline: '',
    description: '',
    severity: 'Red Alert',
    actionRequired: '',
    affectedEstimate: 0,
    hazard: ''
  });

  // --- FORECAST MANAGEMENT STATES & PROPS ---
  const [internalForecasts, setInternalForecasts] = useState(() =>
    AGENCY_FORECASTS.map(f => ({
      ...f,
      visibility: f.visibility || 'Country Only',
      status: f.status || 'Active'
    }))
  );

  const forecastsList = forecastsProp || internalForecasts;

  // Add Forecast Modal State
  const [isAddForecastModalOpen, setIsAddForecastModalOpen] = useState(false);
  const [addForecastForm, setAddForecastForm] = useState({
    forecastType: '',
    category: 'Weather Forecast',
    validityWindow: 'Next 72 Hours',
    summary: '',
    visibility: 'Country Only',
    affectedEstimate: 35000
  });

  // Edit Forecast Modal State
  const [isEditForecastModalOpen, setIsEditForecastModalOpen] = useState(false);
  const [editingForecastId, setEditingForecastId] = useState(null);
  const [editForecastForm, setEditForecastForm] = useState({
    forecastType: '',
    category: 'Weather Forecast',
    validityWindow: '',
    summary: '',
    visibility: 'Country Only',
    affectedEstimate: 0
  });

  const [activeTabSection, setActiveTabSection] = useState('warnings'); // 'warnings' | 'forecasts'

  // Permission Check for Editing Forecast: You can ONLY modify a forecast you put in (just like the warning)
  const canEditForecast = (fc) => {
    if (isRegional) return true;

    if (isPartner) {
      const isSameCountry = fc.country && userCountryName && fc.country.toLowerCase() === userCountryName.toLowerCase();
      return isSameCountry;
    }

    if (isAgency) {
      const fcAgency = (fc.agency || fc.agencyFull || '').toLowerCase();
      const agencyNameLower = (userAgencyName || '').toLowerCase();
      const acronymLower = (agencyAcronym || '').toLowerCase();
      if (agencyNameLower && fcAgency.includes(agencyNameLower)) return true;
      if (acronymLower && fcAgency.includes(acronymLower)) return true;
      return false;
    }

    return false;
  };

  const handleCreateForecastSubmit = (e) => {
    e.preventDefault();
    if (!addForecastForm.forecastType || !addForecastForm.summary) return;

    const newForecastObj = {
      id: `fc-pub-${Date.now()}`,
      agency: agencyAcronym || userAgencyName,
      agencyFull: userAgencyName,
      country: userCountryName,
      countryCode: (userSession?.countryCode || 'ECOWAS'),
      forecastType: addForecastForm.forecastType,
      summary: addForecastForm.summary,
      validityWindow: addForecastForm.validityWindow,
      timePushed: 'Just published',
      category: addForecastForm.category,
      visibility: addForecastForm.visibility || 'Country Only',
      affectedEstimate: parseInt(addForecastForm.affectedEstimate, 10) || 0,
      status: 'Active'
    };

    if (onPublishForecast) {
      onPublishForecast(newForecastObj);
    } else {
      setInternalForecasts(prev => [newForecastObj, ...prev]);
    }

    setIsAddForecastModalOpen(false);
    setAddForecastForm({
      forecastType: '',
      category: 'Weather Forecast',
      validityWindow: 'Next 72 Hours',
      summary: '',
      visibility: 'Country Only',
      affectedEstimate: 35000
    });
  };

  const handleOpenEditForecastModal = (fc) => {
    setEditingForecastId(fc.id);
    setEditForecastForm({
      forecastType: fc.forecastType || '',
      category: fc.category || 'Weather Forecast',
      validityWindow: fc.validityWindow || '',
      summary: fc.summary || '',
      visibility: fc.visibility || 'Country Only',
      affectedEstimate: fc.affectedEstimate || 0
    });
    setIsEditForecastModalOpen(true);
  };

  const handleSaveEditForecast = (e) => {
    e.preventDefault();
    if (!editingForecastId || !editForecastForm.forecastType) return;

    const updatedFields = {
      forecastType: editForecastForm.forecastType,
      category: editForecastForm.category,
      validityWindow: editForecastForm.validityWindow,
      summary: editForecastForm.summary,
      visibility: editForecastForm.visibility,
      affectedEstimate: parseInt(editForecastForm.affectedEstimate, 10) || 0
    };

    if (onUpdateForecast) {
      onUpdateForecast(editingForecastId, updatedFields);
    } else {
      setInternalForecasts(prev =>
        prev.map(f => f.id === editingForecastId ? { ...f, ...updatedFields } : f)
      );
    }

    setIsEditForecastModalOpen(false);
    setEditingForecastId(null);
  };

  const handleToggleForecastVisibility = (fcId, newVisibility) => {
    if (onForecastVisibilityChange) {
      onForecastVisibilityChange(fcId, newVisibility);
    } else {
      setInternalForecasts(prev =>
        prev.map(f => f.id === fcId ? { ...f, visibility: newVisibility } : f)
      );
    }
  };


  // Permission Check Function for Editing a Warning:
  // - Regional Platform can modify anything.
  // - Partner can modify what they posted or an agency under their country.
  // - Agency can ONLY modify what they posted.
  const canEditWarning = (alert) => {
    if (isRegional) return true;

    if (isPartner) {
      const isSameCountry = alert.country && userCountryName && alert.country.toLowerCase() === userCountryName.toLowerCase();
      const isPostedByPartnerCountry = alert.postedByCountry && alert.postedByCountry.toLowerCase() === userCountryName.toLowerCase();
      return isSameCountry || isPostedByPartnerCountry;
    }

    if (isAgency) {
      if (alert.postedByAgency) {
        return alert.postedByAgency.toLowerCase() === userAgencyName.toLowerCase();
      }
      const issuedByLower = (alert.issuedBy || '').toLowerCase();
      const agencyNameLower = (userAgencyName || '').toLowerCase();
      const acronymLower = (agencyAcronym || '').toLowerCase();
      if (agencyNameLower && issuedByLower.includes(agencyNameLower)) return true;
      if (acronymLower && issuedByLower.includes(acronymLower)) return true;
      return false;
    }

    return false;
  };

  // Open Edit Modal pre-populated with warning details
  const handleOpenEditModal = (alert) => {
    setEditingWarningId(alert.id);
    setEditForm({
      headline: alert.headline || '',
      description: alert.description || '',
      severity: alert.severity || 'Red Alert',
      actionRequired: alert.actionRequired || '',
      affectedEstimate: alert.affectedEstimate || 0,
      hazard: alert.hazard || 'Floods'
    });
    setIsEditModalOpen(true);
  };

  // Save Edit Modifications
  const handleSaveEditWarning = (e) => {
    e.preventDefault();
    if (!editingWarningId || !editForm.headline || !editForm.description) return;

    const updatedFields = {
      headline: editForm.headline,
      description: editForm.description,
      severity: editForm.severity,
      actionRequired: editForm.actionRequired,
      affectedEstimate: parseInt(editForm.affectedEstimate, 10) || 0,
      hazard: editForm.hazard
    };

    if (onUpdateWarning) {
      onUpdateWarning(editingWarningId, updatedFields);
    } else {
      const index = warnings.findIndex(w => w.id === editingWarningId);
      if (index !== -1) {
        Object.assign(warnings[index], updatedFields);
      }
    }

    setIsEditModalOpen(false);
    setEditingWarningId(null);
  };

  // Unified Form State for Warning / Incident / Custom Hazard Report
  const [reportForm, setReportForm] = useState({
    country: userCountryName, // Locked to country of registration!
    hazardCategory: 'Floods', // 'Floods' | 'Drought' | 'Landslides' | 'Epidemics' | 'Coastal Erosion' | 'Tropical Storms' | 'Other'
    customHazardName: '',
    customParameters: 'Water Level: 13.8m peak | Rain: 160mm/24h',
    location: '',
    headline: '',
    summary: '',
    severity: 'Red Alert',
    affectedEstimate: 25000,
    actionRequired: 'Immediate Evacuation & Emergency Shelter Activation',
    issuedBy: userAgencyName // Attached automatically!
  });

  // Keep country and agency synced with userSession
  React.useEffect(() => {
    setReportForm(prev => ({
      ...prev,
      country: userCountryName,
      issuedBy: userAgencyName
    }));
  }, [userCountryName, userAgencyName]);

  // Filtered Official Alerts
  const filteredOfficialAlerts = warnings.filter(a => {
    // Visibility constraint: If warning visibility is 'Country Only', only show if Regional HQ or same Country!
    const isSameCountry = userCountryName && a.country.toLowerCase() === userCountryName.toLowerCase();
    const isVisibleToUser = isRegional || isSameCountry || a.visibility === 'All Regional Partners' || a.visibility === 'All Countries';
    if (!isVisibleToUser) return false;

    // Agency scope filter for Regular Agency users
    if (isAgency && agencyScopeFilter === 'my_agency') {
      const matchName = agencyAcronym ? a.issuedBy.toLowerCase().includes(agencyAcronym.toLowerCase()) : a.issuedBy.toLowerCase().includes(userAgencyName.toLowerCase());
      if (!matchName) return false;
    }

    const matchesCountry = selectedCountryFilter === 'All' || a.country.toLowerCase().includes(selectedCountryFilter.toLowerCase());
    const matchesHazard = selectedHazardFilter === 'All' || a.hazard.toLowerCase().includes(selectedHazardFilter.toLowerCase());
    const matchesStatus = selectedStatusFilter === 'All' || (selectedStatusFilter === 'Active' ? a.status !== 'Standby' : a.status === 'Standby');
    const matchesSearch = !searchTerm || a.headline.toLowerCase().includes(searchTerm.toLowerCase()) || a.description.toLowerCase().includes(searchTerm.toLowerCase()) || a.country.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCountry && matchesHazard && matchesStatus && matchesSearch;
  });

  // Handle Form Submission for Unified Warning & Custom Hazard Report
  const handlePublishWarningReport = (e) => {
    e.preventDefault();
    if (!reportForm.headline || !reportForm.summary) return;

    const countryObj = ECOWAS_COUNTRIES.find(c => c.name.toLowerCase() === userCountryName.toLowerCase()) || ECOWAS_COUNTRIES[0];
    
    // Determine Hazard Title & Category
    const isCustom = reportForm.hazardCategory === 'Other';
    const hazardType = isCustom ? (reportForm.customHazardName || 'Custom Hazard') : reportForm.hazardCategory;

    const publishedWarning = {
      id: `alt-pub-${Date.now()}`,
      code: `WARN-2026-${countryObj.code}-${isCustom ? 'CUST' : 'REP'}`,
      country: countryObj.name,
      countryCode: countryObj.code,
      hazard: hazardType,
      severity: reportForm.severity,
      headline: `${hazardType}: ${reportForm.headline}`,
      description: `${reportForm.summary} ${isCustom ? `[Technical Parameters: ${reportForm.customParameters}]` : ''} ${reportForm.location ? `(Location: ${reportForm.location})` : ''}`,
      issuedBy: userAgencyName, // Attached automatically to user agency!
      postedByAgency: userAgencyName,
      postedByCountry: userCountryName,
      postedByRole: userSession?.role || 'agency',
      validUntil: '2026-08-15T00:00:00Z',
      timestamp: 'Just published',
      affectedEstimate: parseInt(reportForm.affectedEstimate, 10) || 15000,
      actionRequired: reportForm.actionRequired,
      status: 'Active',
      visibility: 'Country Only' // DEFAULT VISIBILITY IS COUNTRY ONLY!
    };

    if (onPublishWarning) {
      onPublishWarning(publishedWarning);
    } else {
      warnings.unshift(publishedWarning);
    }

    setIsReportModalOpen(false);
    setReportForm({
      country: userCountryName,
      hazardCategory: 'Floods',
      customHazardName: '',
      customParameters: 'Water Level: 13.8m peak | Rain: 160mm/24h',
      location: '',
      headline: '',
      summary: '',
      severity: 'Red Alert',
      affectedEstimate: 25000,
      actionRequired: 'Immediate Evacuation & Emergency Shelter Activation',
      issuedBy: userAgencyName
    });
  };

  const HAZARD_FILTERS = ['All', 'Floods', 'Drought', 'Outbreak', 'Coastal Erosion', 'Tropical Storms', 'Epidemics'];

  return (
    <div style={{ padding: '30px 6%', maxWidth: '1440px', margin: '0 auto', color: 'var(--text-title)', background: '#f0f5ff', minHeight: 'calc(133.333333vh - 76px)', fontFamily: 'Inter, system-ui, sans-serif' }}>

      {/* 1. TOP HEADER & UNIFIED WARNING REPORTING ACTION BAR */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, margin: 0, color: '#0f172a' }}>
            Warnings, Forecasts & Custom Hazard Portal
          </h1>
          <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: '#64748b' }}>
            Official West African early warning issuance system and hydrometeorological forecasts.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            onClick={() => setIsReportModalOpen(true)}
            style={{
              background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
              color: '#ffffff',
              border: 'none',
              padding: '12px 18px',
              borderRadius: '10px',
              fontWeight: 800,
              fontSize: '0.88rem',
              cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(15, 23, 42, 0.25)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <PlusCircle size={18} color="#38bdf8" /> + Report Warning / Alert
          </button>

          <button
            onClick={() => setIsAddForecastModalOpen(true)}
            style={{
              background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
              color: '#ffffff',
              border: 'none',
              padding: '12px 18px',
              borderRadius: '10px',
              fontWeight: 800,
              fontSize: '0.88rem',
              cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(2, 132, 199, 0.25)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <CloudLightning size={18} color="#ffffff" /> + Add Forecast
          </button>
        </div>
      </div>

      {/* 2. HAZARD & STATUS FILTER BAR */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginBottom: '24px',
        flexWrap: 'wrap',
        background: '#ffffff',
        padding: '14px 20px',
        borderRadius: '12px',
        border: '1px solid #c7d9f5',
        boxShadow: '0 4px 15px rgba(15,23,42,0.04)'
      }}>
        <span style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-title)', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Filter size={16} /> Hazard:
        </span>
        {HAZARD_FILTERS.map(h => (
          <button
            key={h}
            onClick={() => setSelectedHazardFilter(h)}
            style={{
              padding: '6px 14px',
              borderRadius: '6px',
              border: selectedHazardFilter === h ? '1px solid #0f172a' : '1px solid #c7d9f5',
              background: selectedHazardFilter === h ? '#0f172a' : '#f0f5ff',
              color: selectedHazardFilter === h ? '#ffffff' : '#475569',
              fontSize: '0.8rem',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            {h}
          </button>
        ))}

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginLeft: '12px', paddingLeft: '12px', borderLeft: '1px solid #cbd5e1' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#0f172a' }}>Status:</span>
          {['All', 'Active', 'Standby'].map(s => (
            <button
              key={s}
              onClick={() => setSelectedStatusFilter(s)}
              style={{
                padding: '4px 10px',
                borderRadius: '4px',
                border: selectedStatusFilter === s ? '1px solid #0284c7' : '1px solid #c7d9f5',
                background: selectedStatusFilter === s ? '#0284c7' : '#ffffff',
                color: selectedStatusFilter === s ? '#ffffff' : '#475569',
                fontSize: '0.78rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Regular Agency Scope Filter */}
        {isAgency && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginLeft: '12px', paddingLeft: '12px', borderLeft: '1px solid #cbd5e1' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#0284c7' }}>Scope:</span>
            <button
              onClick={() => setAgencyScopeFilter('my_agency')}
              style={{
                padding: '4px 10px',
                borderRadius: '4px',
                border: agencyScopeFilter === 'my_agency' ? '1px solid #0284c7' : '1px solid #c7d9f5',
                background: agencyScopeFilter === 'my_agency' ? '#e0f2fe' : '#ffffff',
                color: agencyScopeFilter === 'my_agency' ? '#0369a1' : '#475569',
                fontSize: '0.78rem',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              My Agency ({userSession?.primaryAgencyAcronym || 'Agency'})
            </button>
            <button
              onClick={() => setAgencyScopeFilter('country_all')}
              style={{
                padding: '4px 10px',
                borderRadius: '4px',
                border: agencyScopeFilter === 'country_all' ? '1px solid #0284c7' : '1px solid #c7d9f5',
                background: agencyScopeFilter === 'country_all' ? '#e0f2fe' : '#ffffff',
                color: agencyScopeFilter === 'country_all' ? '#0369a1' : '#475569',
                fontSize: '0.78rem',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              All {userCountryName} Agencies
            </button>
          </div>
        )}

        <div style={{ marginLeft: 'auto', display: 'flex', gap: '10px', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Search size={14} color="#94a3b8" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder="Search warnings..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ padding: '6px 10px 6px 30px', borderRadius: '6px', border: '1px solid #c7d9f5', fontSize: '0.8rem', background: '#f0f5ff' }}
            />
          </div>

          <select
            value={selectedCountryFilter}
            onChange={(e) => setSelectedCountryFilter(e.target.value)}
            style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid #c7d9f5', fontSize: '0.8rem', background: '#f0f5ff', fontWeight: 600 }}
          >
            <option value="All">All 15 Countries</option>
            {ECOWAS_COUNTRIES.map(c => (
              <option key={c.id} value={c.name}>{c.flag} {c.name}</option>
            ))}
          </select>
        </div>
      </div>


      {/* 3. SECTION SELECTOR TABS: ALERTS vs FORECASTS */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
        <button
          onClick={() => setActiveTabSection('warnings')}
          style={{
            padding: '10px 20px',
            borderRadius: '8px',
            border: activeTabSection === 'warnings' ? '1.5px solid #0f172a' : '1px solid #cbd5e1',
            background: activeTabSection === 'warnings' ? '#0f172a' : '#ffffff',
            color: activeTabSection === 'warnings' ? '#ffffff' : '#334155',
            fontSize: '0.88rem',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <Radio size={16} color={activeTabSection === 'warnings' ? '#38bdf8' : 'currentColor'} />
          Alerts ({filteredOfficialAlerts.length})
        </button>

        <button
          onClick={() => setActiveTabSection('forecasts')}
          style={{
            padding: '10px 20px',
            borderRadius: '8px',
            border: activeTabSection === 'forecasts' ? '1.5px solid #0f172a' : '1px solid #cbd5e1',
            background: activeTabSection === 'forecasts' ? '#0f172a' : '#ffffff',
            color: activeTabSection === 'forecasts' ? '#ffffff' : '#334155',
            fontSize: '0.88rem',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <CloudLightning size={16} color={activeTabSection === 'forecasts' ? '#38bdf8' : 'currentColor'} />
          Forecasts ({forecastsList.length})
        </button>
      </div>


      {/* 4. MAIN CONTENT VIEW: WARNINGS vs FORECASTS */}
      {activeTabSection === 'warnings' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {filteredOfficialAlerts.map(alert => (
            <div
              key={alert.id}
              style={{
                background: '#ffffff',
                borderRadius: '16px',
                padding: '24px',
                border: '1px solid #cbd5e1',
                boxShadow: '0 4px 15px rgba(0,0,0,0.03)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{
                    background: alert.severity === 'Red Alert' ? '#dc2626' : '#ea580c',
                    color: '#ffffff',
                    fontSize: '0.74rem',
                    fontWeight: 800,
                    padding: '3px 10px',
                    borderRadius: '4px'
                  }}>
                    {alert.severity}
                  </span>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0f172a' }}>
                    {alert.country} ({alert.countryCode}) • {alert.code}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  {/* Warning Visibility Selector / Indicator */}
                  {isPartner || isRegional ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b' }}>
                        Visibility:
                      </span>
                      <select
                        value={alert.visibility || 'Country Only'}
                        onChange={(e) => onVisibilityChange && onVisibilityChange(alert.id, e.target.value)}
                        style={{
                          padding: '3px 8px',
                          borderRadius: '6px',
                          border: alert.visibility === 'All Regional Partners' || alert.visibility === 'All Countries' ? '1px solid #0284c7' : '1px solid #cbd5e1',
                          background: alert.visibility === 'All Regional Partners' || alert.visibility === 'All Countries' ? '#e0f2fe' : '#f8fafc',
                          color: alert.visibility === 'All Regional Partners' || alert.visibility === 'All Countries' ? '#0369a1' : '#475569',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          cursor: 'pointer'
                        }}
                      >
                        <option value="Country Only">Country Only</option>
                        <option value="All Regional Partners">All Regional Partners</option>
                      </select>
                    </div>
                  ) : (
                    <span style={{
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      padding: '3px 8px',
                      borderRadius: '4px',
                      background: alert.visibility === 'All Regional Partners' || alert.visibility === 'All Countries' ? '#e0f2fe' : '#f1f5f9',
                      color: alert.visibility === 'All Regional Partners' || alert.visibility === 'All Countries' ? '#0369a1' : '#64748b',
                      border: '1px solid #cbd5e1'
                    }}>
                      🔒 {alert.visibility || 'Country Only'} (Managed by Country Lead Partner)
                    </span>
                  )}

                  <span style={{ fontSize: '0.78rem', color: '#64748b' }}>
                    Valid until: {new Date(alert.validUntil).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <h2 style={{ fontSize: '1.18rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                {alert.headline}
              </h2>

              <p style={{ fontSize: '0.9rem', color: '#475569', margin: 0, lineHeight: 1.5 }}>
                {alert.description}
              </p>

              <div style={{
                padding: '12px 16px',
                borderRadius: '8px',
                background: '#fff5f5',
                border: '1px solid #fecdd3',
                fontSize: '0.82rem',
                color: '#991b1b',
                fontWeight: 700,
                display: 'flex',
                justify: 'space-between',
                alignItems: 'center'
              }}>
                <span>Action Required: {alert.actionRequired}</span>
                <span>Affected Est: {(alert.affectedEstimate || 0).toLocaleString()}</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '10px', borderTop: '1px solid #f1f5f9', fontSize: '0.78rem', color: '#64748b' }}>
                <span>Issued by: <strong>{alert.issuedBy}</strong></span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  {canEditWarning(alert) && (
                    <button
                      onClick={() => handleOpenEditModal(alert)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '6px 14px',
                        borderRadius: '8px',
                        border: '1px solid #0284c7',
                        background: '#f0f9ff',
                        color: '#0369a1',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        boxShadow: '0 2px 6px rgba(2, 132, 199, 0.12)',
                        transition: 'all 0.2s'
                      }}
                    >
                      <Pencil size={14} /> Modify Warning
                    </button>
                  )}
                  <span style={{ color: '#059669', fontWeight: 700 }}>✓ Verified Official Warning Feed</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* FORECASTS SECTION */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {forecastsList.map(fc => (
            <div
              key={fc.id}
              style={{
                background: '#ffffff',
                borderRadius: '16px',
                padding: '24px',
                border: '1px solid #cbd5e1',
                boxShadow: '0 4px 15px rgba(0,0,0,0.03)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ background: '#0284c7', color: '#ffffff', fontSize: '0.74rem', fontWeight: 800, padding: '3px 10px', borderRadius: '4px' }}>
                    {fc.category || 'Forecast'}
                  </span>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0f172a' }}>
                    {fc.country} ({fc.agency})
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  {/* Forecast Visibility Selector / Badge */}
                  {isPartner || isRegional || isAgency ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b' }}>
                        Visibility:
                      </span>
                      <select
                        value={fc.visibility || 'Country Only'}
                        onChange={(e) => handleToggleForecastVisibility(fc.id, e.target.value)}
                        style={{
                          padding: '3px 8px',
                          borderRadius: '6px',
                          border: fc.visibility === 'All Regional Partners' || fc.visibility === 'All Countries' ? '1px solid #0284c7' : '1px solid #cbd5e1',
                          background: fc.visibility === 'All Regional Partners' || fc.visibility === 'All Countries' ? '#e0f2fe' : '#f8fafc',
                          color: fc.visibility === 'All Regional Partners' || fc.visibility === 'All Countries' ? '#0369a1' : '#475569',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          cursor: 'pointer'
                        }}
                      >
                        <option value="Country Only">Country Only</option>
                        <option value="All Regional Partners">All Regional Partners</option>
                        <option value="All Countries">All Countries (Public)</option>
                      </select>
                    </div>
                  ) : (
                    <span style={{
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      padding: '3px 8px',
                      borderRadius: '4px',
                      background: '#f1f5f9',
                      color: '#64748b',
                      border: '1px solid #cbd5e1'
                    }}>
                      🔒 {fc.visibility || 'Country Only'}
                    </span>
                  )}

                  <span style={{ fontSize: '0.78rem', color: '#64748b' }}>
                    Validity Window: {fc.validityWindow}
                  </span>
                </div>
              </div>

              <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                {fc.forecastType} — {fc.country} ({fc.agency})
              </h2>

              <p style={{ fontSize: '0.9rem', color: '#475569', margin: 0, lineHeight: 1.5 }}>
                {fc.summary}
              </p>

              {/* Projected Affected Population Estimate Banner */}
              <div style={{
                padding: '10px 16px',
                borderRadius: '8px',
                background: '#e0f2fe',
                border: '1px solid #bae6fd',
                fontSize: '0.84rem',
                color: '#0369a1',
                fontWeight: 700,
                display: 'flex',
                justify: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Users size={16} color="#0284c7" /> Projected Affected Population:
                </span>
                <span style={{ background: '#0284c7', color: '#ffffff', padding: '3px 12px', borderRadius: '4px', fontSize: '0.82rem', fontWeight: 800 }}>
                  ~{(fc.affectedEstimate || 35000).toLocaleString()} People
                </span>
              </div>

              <div style={{ paddingTop: '10px', borderTop: '1px solid #f1f5f9', fontSize: '0.78rem', color: '#64748b', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>Provider: <strong>{fc.agencyFull || fc.agency}</strong> • Pushed: {fc.timePushed}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  {canEditForecast(fc) && (
                    <button
                      onClick={() => handleOpenEditForecastModal(fc)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '6px 14px',
                        borderRadius: '8px',
                        border: '1px solid #0284c7',
                        background: '#f0f9ff',
                        color: '#0369a1',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        boxShadow: '0 2px 6px rgba(2, 132, 199, 0.12)',
                        transition: 'all 0.2s'
                      }}
                    >
                      <Pencil size={14} /> Modify Forecast
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}


      {/* 5. MODAL: UNIFIED WARNING & CUSTOM HAZARD REPORT FORM */}
      {isReportModalOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          background: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px'
        }}>
          <div style={{
            background: '#ffffff',
            borderRadius: '20px',
            maxWidth: '620px',
            width: '100%',
            padding: '28px 32px',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.3)',
            border: '1px solid var(--border)',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                  Report Warning / Issue Emergency Alert
                </h3>
                <p style={{ margin: 0, fontSize: '0.82rem', color: '#059669', fontWeight: 600 }}>
                  ⚡ Lead Agency Submission: Instant Auto-Approval & Regional Broadcast
                </p>
              </div>
              <button onClick={() => setIsReportModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}>
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handlePublishWarningReport} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              
              {/* COUNTRY & AGENCY AUTO-LOCKED READ-ONLY FIELDS */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                    <Lock size={13} color="#0284c7" /> Country of Registration (Locked)
                  </label>
                  <div style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    background: '#f1f5f9',
                    color: '#0f172a',
                    fontSize: '0.88rem',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    <span>🔒 {userCountryName}</span>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                    <Building2 size={13} color="#0284c7" /> Attached Reporting Agency
                  </label>
                  <div style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    background: '#f1f5f9',
                    color: '#0f172a',
                    fontSize: '0.88rem',
                    fontWeight: 700,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}>
                    <span>🏢 {userAgencyName}</span>
                  </div>
                </div>
              </div>

              {/* HAZARD CATEGORY SELECTOR - IF "OTHER" IS SELECTED, MORPHS INTO CUSTOM HAZARD FORM! */}
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                  Hazard Type Category *
                </label>
                <select
                  value={reportForm.hazardCategory}
                  onChange={(e) => setReportForm({ ...reportForm, hazardCategory: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem', fontWeight: 700 }}
                >
                  <option value="Floods">Floods & Inundation</option>
                  <option value="Drought">Drought & Scarcity</option>
                  <option value="Landslides">Landslides & Slope Failures</option>
                  <option value="Epidemics">Epidemics & Outbreaks</option>
                  <option value="Coastal Erosion">Coastal Erosion & Swells</option>
                  <option value="Tropical Storms">Tropical Storms & Windstorms</option>
                  <option value="Other">✨ Other (Custom Hazard)</option>
                </select>
              </div>

              {/* DYNAMIC CUSTOM HAZARD FORM FIELDS (SHOWN WHEN "OTHER" IS SELECTED!) */}
              {reportForm.hazardCategory === 'Other' && (
                <div style={{ padding: '14px', borderRadius: '10px', background: '#f0f9ff', border: '1px solid #bae6fd', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ fontSize: '0.78rem', color: '#0369a1', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Sparkles size={14} /> Custom Hazard Configuration
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                      Custom Hazard Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Coastal Surge Dike Failure, Locust Swarm Incursion"
                      value={reportForm.customHazardName}
                      onChange={(e) => setReportForm({ ...reportForm, customHazardName: e.target.value })}
                      style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem', fontWeight: 700 }}
                      required={reportForm.hazardCategory === 'Other'}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                      Technical Parameters (Water Gauge, Wind Velocity, Rainfall Rate) *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Water Level: 13.8m peak | Rain: 160mm/24h | Wind: 75km/h"
                      value={reportForm.customParameters}
                      onChange={(e) => setReportForm({ ...reportForm, customParameters: e.target.value })}
                      style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem' }}
                      required={reportForm.hazardCategory === 'Other'}
                    />
                  </div>
                </div>
              )}

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                  Specific Community / Location Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Lokoja River Confluence, Benue North Axis"
                  value={reportForm.location}
                  onChange={(e) => setReportForm({ ...reportForm, location: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                  Warning Headline *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Level-4 Severe Flood Warning along Niger River Bank"
                  value={reportForm.headline}
                  onChange={(e) => setReportForm({ ...reportForm, headline: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem' }}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Severity Level *</label>
                  <select
                    value={reportForm.severity}
                    onChange={(e) => setReportForm({ ...reportForm, severity: e.target.value })}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem', fontWeight: 700 }}
                  >
                    <option value="Red Alert">Red Alert (Critical)</option>
                    <option value="Orange Warning">Orange Warning (Severe)</option>
                    <option value="Watch">Amber Watch</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Affected Population Count *</label>
                  <input
                    type="number"
                    placeholder="e.g. 25000"
                    value={reportForm.affectedEstimate}
                    onChange={(e) => setReportForm({ ...reportForm, affectedEstimate: e.target.value })}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem' }}
                    required
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Operational Overview & Observations *</label>
                <textarea
                  rows={3}
                  placeholder="Describe field observation, water level rise, and infrastructure impact..."
                  value={reportForm.summary}
                  onChange={(e) => setReportForm({ ...reportForm, summary: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem', fontFamily: 'inherit' }}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Immediate Action Required *</label>
                <input
                  type="text"
                  placeholder="e.g. Evacuation to High Ground & Emergency Shelter Pre-positioning"
                  value={reportForm.actionRequired}
                  onChange={(e) => setReportForm({ ...reportForm, actionRequired: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem' }}
                  required
                />
              </div>

              <div style={{ marginTop: '12px', display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => setIsReportModalOpen(false)}
                  style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#fff', color: '#334155', fontWeight: 600, cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ padding: '10px 22px', borderRadius: '8px', border: 'none', background: 'linear-gradient(135deg, #059669 0%, #047857 100%)', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
                >
                  Publish & Auto-Approve Alert
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 6. MODAL: MODIFY WARNING / UPDATE ALERT FORM */}
      {isEditModalOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          background: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px'
        }}>
          <div style={{
            background: '#ffffff',
            borderRadius: '20px',
            maxWidth: '620px',
            width: '100%',
            padding: '28px 32px',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.3)',
            border: '1px solid var(--border)',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Pencil size={20} color="#0284c7" /> Modify Early Warning Alert
                </h3>
                <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: isRegional ? '#0369a1' : isPartner ? '#047857' : '#d97706', fontWeight: 600 }}>
                  {isRegional
                    ? '⚡ Regional Command Platform Access: Full Modification Authority'
                    : isPartner
                      ? `🏢 Partner Access: Modifying Warning for ${userCountryName}`
                      : `🔒 Agency Access: Modifying Warning Issued by ${userAgencyName}`}
                </p>
              </div>
              <button onClick={() => setIsEditModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}>
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSaveEditWarning} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              
              {/* Warning Headline */}
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                  Warning Headline *
                </label>
                <input
                  type="text"
                  value={editForm.headline}
                  onChange={(e) => setEditForm({ ...editForm, headline: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem', fontWeight: 700 }}
                  required
                />
              </div>

              {/* Severity Level & Hazard Type */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                    Severity Level *
                  </label>
                  <select
                    value={editForm.severity}
                    onChange={(e) => setEditForm({ ...editForm, severity: e.target.value })}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem', fontWeight: 700 }}
                  >
                    <option value="Red Alert">Red Alert (Critical)</option>
                    <option value="Orange Warning">Orange Warning (Severe)</option>
                    <option value="Watch">Amber Watch</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                    Hazard Type *
                  </label>
                  <input
                    type="text"
                    value={editForm.hazard}
                    onChange={(e) => setEditForm({ ...editForm, hazard: e.target.value })}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem' }}
                    required
                  />
                </div>
              </div>

              {/* Description / Summary */}
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                  Operational Overview & Description *
                </label>
                <textarea
                  rows={4}
                  value={editForm.description}
                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem', fontFamily: 'inherit', lineHeight: 1.4 }}
                  required
                />
              </div>

              {/* Action Required / Action to Take */}
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                  Action to Take / Immediate Action Required *
                </label>
                <input
                  type="text"
                  value={editForm.actionRequired}
                  onChange={(e) => setEditForm({ ...editForm, actionRequired: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem' }}
                  required
                />
              </div>

              {/* Affected Population Estimate */}
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                  Affected Population Estimate
                </label>
                <input
                  type="number"
                  value={editForm.affectedEstimate}
                  onChange={(e) => setEditForm({ ...editForm, affectedEstimate: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem' }}
                />
              </div>

              {/* Action Buttons */}
              <div style={{ marginTop: '12px', display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#fff', color: '#334155', fontWeight: 600, cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ padding: '10px 22px', borderRadius: '8px', border: 'none', background: 'linear-gradient(135deg, #0284c7 0%, #1d4ed8 100%)', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
                >
                  Save & Apply Modifications
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* 7. MODAL: ADD / ISSUE NEW FORECAST */}
      {isAddForecastModalOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          background: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px'
        }}>
          <div style={{
            background: '#ffffff',
            borderRadius: '20px',
            maxWidth: '620px',
            width: '100%',
            padding: '28px 32px',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.3)',
            border: '1px solid var(--border)',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CloudLightning size={22} color="#0284c7" /> Issue Hydrometeorological Forecast
                </h3>
                <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: '#0369a1', fontWeight: 600 }}>
                  ⚡ Technical Agency Feed: {userAgencyName} ({userCountryName})
                </p>
              </div>
              <button onClick={() => setIsAddForecastModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}>
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleCreateForecastSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                  Forecast Type &amp; Title *
                </label>
                <input
                  type="text"
                  placeholder="e.g. 72-Hour Heavy Rainfall & Inundation Risk Outlook"
                  value={addForecastForm.forecastType}
                  onChange={(e) => setAddForecastForm({ ...addForecastForm, forecastType: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem', fontWeight: 700 }}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                    Category *
                  </label>
                  <select
                    value={addForecastForm.category}
                    onChange={(e) => setAddForecastForm({ ...addForecastForm, category: e.target.value })}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem', fontWeight: 700 }}
                  >
                    <option value="Weather Forecast">Weather Forecast</option>
                    <option value="River Hydrometry">River Hydrometry</option>
                    <option value="Agrometeorology">Agrometeorology</option>
                    <option value="Coastal & Swell">Coastal & Swell</option>
                    <option value="Outbreak & Epidemic">Outbreak & Epidemic</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                    Forecast Visibility *
                  </label>
                  <select
                    value={addForecastForm.visibility}
                    onChange={(e) => setAddForecastForm({ ...addForecastForm, visibility: e.target.value })}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem', fontWeight: 700 }}
                  >
                    <option value="Country Only">Country Only</option>
                    <option value="All Regional Partners">All Regional Partners</option>
                    <option value="All Countries">All Countries (Public)</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                  Validity Window *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Next 72 Hours (Aug 5 - Aug 8)"
                  value={addForecastForm.validityWindow}
                  onChange={(e) => setAddForecastForm({ ...addForecastForm, validityWindow: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem' }}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                  Estimated Affected Population (People) *
                </label>
                <input
                  type="number"
                  placeholder="e.g. 35000"
                  value={addForecastForm.affectedEstimate}
                  onChange={(e) => setAddForecastForm({ ...addForecastForm, affectedEstimate: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem' }}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                  Model Overview &amp; Technical Summary *
                </label>
                <textarea
                  rows={4}
                  placeholder="Enter hydrometeorological analysis, precipitation projections, and river basin gauge thresholds..."
                  value={addForecastForm.summary}
                  onChange={(e) => setAddForecastForm({ ...addForecastForm, summary: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem', fontFamily: 'inherit' }}
                  required
                />
              </div>

              <div style={{ marginTop: '12px', display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => setIsAddForecastModalOpen(false)}
                  style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#fff', color: '#334155', fontWeight: 600, cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ padding: '10px 22px', borderRadius: '8px', border: 'none', background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
                >
                  Publish &amp; Broadcast Forecast
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 8. MODAL: MODIFY FORECAST */}
      {isEditForecastModalOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          background: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px'
        }}>
          <div style={{
            background: '#ffffff',
            borderRadius: '20px',
            maxWidth: '620px',
            width: '100%',
            padding: '28px 32px',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.3)',
            border: '1px solid var(--border)',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Pencil size={20} color="#0284c7" /> Modify Hydrometeorological Forecast
                </h3>
              </div>
              <button onClick={() => setIsEditForecastModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}>
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSaveEditForecast} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                  Forecast Title *
                </label>
                <input
                  type="text"
                  value={editForecastForm.forecastType}
                  onChange={(e) => setEditForecastForm({ ...editForecastForm, forecastType: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem', fontWeight: 700 }}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                    Category *
                  </label>
                  <select
                    value={editForecastForm.category}
                    onChange={(e) => setEditForecastForm({ ...editForecastForm, category: e.target.value })}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem', fontWeight: 700 }}
                  >
                    <option value="Weather Forecast">Weather Forecast</option>
                    <option value="River Hydrometry">River Hydrometry</option>
                    <option value="Agrometeorology">Agrometeorology</option>
                    <option value="Coastal & Swell">Coastal & Swell</option>
                    <option value="Outbreak & Epidemic">Outbreak & Epidemic</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                    Forecast Visibility *
                  </label>
                  <select
                    value={editForecastForm.visibility}
                    onChange={(e) => setEditForecastForm({ ...editForecastForm, visibility: e.target.value })}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem', fontWeight: 700 }}
                  >
                    <option value="Country Only">Country Only</option>
                    <option value="All Regional Partners">All Regional Partners</option>
                    <option value="All Countries">All Countries (Public)</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                  Validity Window *
                </label>
                <input
                  type="text"
                  value={editForecastForm.validityWindow}
                  onChange={(e) => setEditForecastForm({ ...editForecastForm, validityWindow: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem' }}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                  Estimated Affected Population (People) *
                </label>
                <input
                  type="number"
                  placeholder="e.g. 35000"
                  value={editForecastForm.affectedEstimate}
                  onChange={(e) => setEditForecastForm({ ...editForecastForm, affectedEstimate: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem' }}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                  Summary &amp; Technical Details *
                </label>
                <textarea
                  rows={4}
                  value={editForecastForm.summary}
                  onChange={(e) => setEditForecastForm({ ...editForecastForm, summary: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem', fontFamily: 'inherit' }}
                  required
                />
              </div>

              <div style={{ marginTop: '12px', display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => setIsEditForecastModalOpen(false)}
                  style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#fff', color: '#334155', fontWeight: 600, cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ padding: '10px 22px', borderRadius: '8px', border: 'none', background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
                >
                  Save Modifications
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
