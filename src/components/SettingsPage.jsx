import React, { useState } from 'react';
import {
  Settings,
  Bell,
  CheckCircle2,
  XCircle,
  Clock,
  Globe,
  Lock,
  Filter,
  ShieldAlert,
  Building2,
  KeyRound,
  Ban,
  Search,
  Check,
  Send,
  UserCheck,
  Sliders,
  RefreshCw,
  Mail,
  Phone,
  MapPin,
  X,
  Radio,
  Shield,
  Pencil,
  LogOut
} from 'lucide-react';
import { ECOWAS_COUNTRIES, FOCAL_PERSONS } from '../services/ecowasData';

export default function SettingsPage({ userSession, pendingNotifications = [], onApproveNotification, onRejectNotification, onlogout }) {
  const [activeSettingsTab, setActiveSettingsTab] = useState('notifications'); 
  const [adminNotice, setAdminNotice] = useState(null);

  const isHeadquarters = !userSession?.role || userSession?.role === 'regional' || userSession?.role === 'headquarters' || userSession?.primaryAgencyAcronym === 'ECOWAS HQ';

  // Self Password Reset State
  const [selfCurrentPass, setSelfCurrentPass] = useState('');
  const [selfNewPass, setSelfNewPass] = useState('');
  const [selfConfirmPass, setSelfConfirmPass] = useState('');
  const [selfPassNotice, setSelfPassNotice] = useState(null);

  const handleSelfPasswordResetSubmit = (e) => {
    e.preventDefault();
    if (!selfNewPass) return;
    if (selfNewPass.length < 4) {
      alert('Password must be at least 4 characters long.');
      return;
    }
    if (selfNewPass !== selfConfirmPass) {
      alert('Password mismatch! New password and confirmation must match.');
      return;
    }
    setSelfPassNotice('Your password has been successfully updated!');
    setSelfCurrentPass('');
    setSelfNewPass('');
    setSelfConfirmPass('');
    setTimeout(() => setSelfPassNotice(null), 4000);
  };


  // Modal State for Modifying Warning Before Validation (Regional Admin)
  const [editingPendingNotif, setEditingPendingNotif] = useState(null);
  const [validationEditForm, setValidationEditForm] = useState({
    title: '',
    details: '',
    severity: 'Red Alert',
    hazard: 'Floods',
    actionRequired: '',
    affectedEstimate: 0
  });

  const handleOpenModifyValidationModal = (item) => {
    setEditingPendingNotif(item);
    setValidationEditForm({
      title: item.title || '',
      details: item.details || item.description || '',
      severity: item.severity || 'Red Alert',
      hazard: item.hazard || 'Floods',
      actionRequired: item.actionRequired || '',
      affectedEstimate: item.affectedEstimate || 0
    });
  };

  const handleSaveAndApproveNotification = (e) => {
    e.preventDefault();
    if (!editingPendingNotif) return;
    if (onApproveNotification) {
      onApproveNotification(editingPendingNotif.id, validationEditForm);
      setAdminNotice(`Modified & Published: "${validationEditForm.title}"`);
      setTimeout(() => setAdminNotice(null), 4000);
    }
    setEditingPendingNotif(null);
  };

  // INITIAL PARTNER AGENCIES LIST SORTED BY COUNTRY
  const [partnerAgencies, setPartnerAgencies] = useState([
    { id: 'pa-1', acronym: 'NEMA', name: 'National Emergency Management Agency', country: 'Nigeria', countryFlag: '🇳🇬', status: 'Active', category: 'Disaster Management', email: 'eoc@nema.gov.ng', lastLogin: '10 mins ago' },
    { id: 'pa-2', acronym: 'NIHSA', name: 'Nigeria Hydrological Services Agency', country: 'Nigeria', countryFlag: '🇳🇬', status: 'Active', category: 'River Hydrometry', email: 'info@nihsa.gov.ng', lastLogin: '1 hour ago' },
    { id: 'pa-3', acronym: 'NiMET', name: 'Nigerian Meteorological Agency', country: 'Nigeria', countryFlag: '🇳🇬', status: 'Active', category: 'Meteorology', email: 'forecast@nimet.gov.ng', lastLogin: '25 mins ago' },
    
    { id: 'pa-4', acronym: 'NADMO', name: 'National Disaster Management Organisation', country: 'Ghana', countryFlag: '🇬🇭', status: 'Active', category: 'Disaster Management', email: 'eoc@nadmo.gov.gh', lastLogin: '2 hours ago' },
    { id: 'pa-5', acronym: 'GMet', name: 'Ghana Meteorological Agency', country: 'Ghana', countryFlag: '🇬🇭', status: 'Active', category: 'Meteorology', email: 'data@meteo.gov.gh', lastLogin: '4 hours ago' },
    
    { id: 'pa-6', acronym: 'DGPC Senegal', name: 'Direction Générale de la Protection Civile', country: 'Senegal', countryFlag: '🇸🇳', status: 'Active', category: 'Civil Protection', email: 'eoc@protectioncivile.sn', lastLogin: '35 mins ago' },
    { id: 'pa-7', acronym: 'ANACIM', name: 'Agence Nationale de l’Aviation Civile et de la Météorologie', country: 'Senegal', countryFlag: '🇸🇳', status: 'Active', category: 'Meteorology', email: 'meteo@anacim.sn', lastLogin: '3 hours ago' },
    
    { id: 'pa-8', acronym: 'DGPC Mali', name: 'Direction Générale de la Protection Civile du Mali', country: 'Mali', countryFlag: '🇲🇱', status: 'Active', category: 'Civil Protection', email: 'eoc@protectioncivile.gouv.ml', lastLogin: '5 hours ago' },
    { id: 'pa-9', acronym: 'Mali Météo', name: 'Agence Nationale de la Météorologie du Mali', country: 'Mali', countryFlag: '🇲🇱', status: 'Active', category: 'Meteorology', email: 'data@malimeteo.ml', lastLogin: '1 day ago' },

    { id: 'pa-10', acronym: 'DNPGCA', name: 'Dispositif National de Prévention des Crises Alimentaires', country: 'Niger', countryFlag: '🇳🇪', status: 'Active', category: 'Food Security', email: 'coordonnateur@dnpgca.ne', lastLogin: '6 hours ago' },
    { id: 'pa-11', acronym: 'CONASUR', name: 'Conseil National de Secours d’Urgence et de Réhabilitation', country: 'Burkina Faso', countryFlag: '🇧🇫', status: 'Active', category: 'Disaster Management', email: 'sp@conasur.gov.bf', lastLogin: '2 hours ago' },
    { id: 'pa-12', acronym: 'ANPC Guinée', name: 'Agence Nationale de la Protection Civile', country: 'Guinea', countryFlag: '🇬🇳', status: 'Active', category: 'Civil Protection', email: 'eoc@anpc.gov.gn', lastLogin: '4 hours ago' },
    { id: 'pa-13', acronym: 'NDMA SL', name: 'National Disaster Management Agency Sierra Leone', country: 'Sierra Leone', countryFlag: '🇸🇱', status: 'Active', category: 'Disaster Management', email: 'eoc@ndma.gov.sl', lastLogin: '3 hours ago' },
    { id: 'pa-14', acronym: 'NDMA Liberia', name: 'National Disaster Management Agency Liberia', country: 'Liberia', countryFlag: '🇱🇷', status: 'Active', category: 'Disaster Management', email: 'eoc@ndma.gov.lr', lastLogin: '8 hours ago' },
    { id: 'pa-15', acronym: 'ANPC Togo', name: 'Agence Nationale de la Protection Civile du Togo', country: 'Togo', countryFlag: '🇹🇬', status: 'Active', category: 'Civil Protection', email: 'eoc@anpc.gouv.tg', lastLogin: '7 hours ago' },
    { id: 'pa-16', acronym: 'ANPC Bénin', name: 'Agence Nationale de la Protection Civile du Bénin', country: 'Benin', countryFlag: '🇧🇯', status: 'Active', category: 'Civil Protection', email: 'eoc@anpc.bj', lastLogin: '5 hours ago' },
    { id: 'pa-17', acronym: 'NDMA Gambia', name: 'National Disaster Management Agency', country: 'The Gambia', countryFlag: '🇬🇲', status: 'Active', category: 'Disaster Management', email: 'eoc@ndma.gm', lastLogin: '12 hours ago' },
    { id: 'pa-18', acronym: 'SNPCB GNB', name: 'Serviço Nacional de Proteção Civil e Bombeiros', country: 'Guinea-Bissau', countryFlag: '🇬🇼', status: 'Active', category: 'Civil Protection', email: 'snpcb@gov.gw', lastLogin: '1 day ago' },
    { id: 'pa-19', acronym: 'SNPC CPV', name: 'Serviço Nacional de Proteção Civil', country: 'Cabo Verde', countryFlag: '🇨🇻', status: 'Active', category: 'Civil Protection', email: 'snpc@gov.cv', lastLogin: '2 days ago' }
  ]);

  // FOCAL PERSONS FILTERS & STATE
  const [focalSearchTerm, setFocalSearchTerm] = useState('');
  const [focalCountryFilter, setFocalCountryFilter] = useState('All');
  const [focalStatusFilter, setFocalStatusFilter] = useState('All');
  const [activeMessagePerson, setActiveMessagePerson] = useState(null);
  const [focalDispatchMessage, setFocalDispatchMessage] = useState('');
  const [messageSentNotice, setMessageSentNotice] = useState(null);

  const [partnerSearchTerm, setPartnerSearchTerm] = useState('');
  const [partnerCountryFilter, setPartnerCountryFilter] = useState('All');

  // Pending Count
  const pendingCount = pendingNotifications.length;

  // Handlers for Notifications
  const handleApprove = (id, title) => {
    if (onApproveNotification) {
      onApproveNotification(id);
      setAdminNotice(`Approved & Published to Active Warnings Page: "${title}"`);
      setTimeout(() => setAdminNotice(null), 4000);
    }
  };

  

  const handleReject = (id) => {
    if (onRejectNotification) {
      onRejectNotification(id);
    }
  };

  // Handlers for Partner Administration
  const handleTogglePartnerSuspension = (agencyId, currentStatus, agencyName) => {
    if (!isHeadquarters) {
      alert('ACCESS DENIED:\nPermission Denied: The only people allowed to suspend an account are Headquarters.');
      return;
    }

    const actionText = currentStatus === 'Active' ? 'SUSPEND' : 'REACTIVATE';
    const confirmMessage = `CONFIRMATION REQUIRED:\nAre you sure you want to ${actionText} the access privileges for "${agencyName}"?\n\n${currentStatus === 'Active' ? 'This will block the agency from broadcasting alerts and syncing sensor feeds.' : 'This will restore full technical system access.'}`;

    if (window.confirm(confirmMessage)) {
      setPartnerAgencies(prev =>
        prev.map(ag => ag.id === agencyId ? { ...ag, status: ag.status === 'Active' ? 'Suspended' : 'Active' } : ag)
      );
    }
  };

  const handleResetPassword = (agencyName, agencyEmail) => {
    alert(`SECURITY POLICY ENFORCED:\nYou can only reset your own password. You cannot reset passwords for other accounts (${agencyName}).`);
  };

  // Handler for Focal Person Dispatch Signal
  const handleSendFocalDispatch = (e) => {
    e.preventDefault();
    if (!focalDispatchMessage || !activeMessagePerson) return;

    setMessageSentNotice(`Priority dispatch signal transmitted successfully to ${activeMessagePerson.name} (${activeMessagePerson.email}).`);
    setActiveMessagePerson(null);
    setFocalDispatchMessage('');

    setTimeout(() => {
      setMessageSentNotice(null);
    }, 5000);
  };

  // Sorted & Filtered Partners List
  const filteredPartners = partnerAgencies.filter(p => {
    const matchesSearch = !partnerSearchTerm || p.name.toLowerCase().includes(partnerSearchTerm.toLowerCase()) || p.acronym.toLowerCase().includes(partnerSearchTerm.toLowerCase()) || p.country.toLowerCase().includes(partnerSearchTerm.toLowerCase());
    const matchesCountry = partnerCountryFilter === 'All' || p.country === partnerCountryFilter;
    return matchesSearch && matchesCountry;
  });

  // Filtered Focal Persons List
  const filteredFocalPersons = FOCAL_PERSONS.filter(person => {
    const matchesSearch = person.name.toLowerCase().includes(focalSearchTerm.toLowerCase()) ||
                          person.role.toLowerCase().includes(focalSearchTerm.toLowerCase()) ||
                          person.institution.toLowerCase().includes(focalSearchTerm.toLowerCase());
    const matchesCountry = focalCountryFilter === 'All' || person.country === focalCountryFilter;
    const matchesStatus = focalStatusFilter === 'All' || person.status.toLowerCase().includes(focalStatusFilter.toLowerCase());

    return matchesSearch && matchesCountry && matchesStatus;
  });

  return (
    <div style={{ padding: '30px 6%', maxWidth: '1440px', margin: '0 auto', color: 'var(--text-title)', background: '#f0f5ff', minHeight: 'calc(133.333333vh - 76px)' }}>
      
      {/* 1. HERO TITLE BANNER */}
      <div style={{
        background: '#0f172a',
        border: '1px solid #c7d9f5',
        borderRadius: '0px',
        padding: '24px 30px',
        marginBottom: '24px',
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
            <Settings size={28} />
          </div>
          <div>
            <h1 style={{ margin: '2px 0 0 0', fontSize: '1.6rem', color: '#ffffff', fontWeight: 600 }}>
              Admin Panel 
            </h1>
            {/*exit button*/}
            {onlogout && (
              <button
                onClick={onlogout}
                title="Sign Out / Exit"
                style={{
                  background: '#fee2e2',
                  border: '1px solid #fca5a5',
                  color: '#dc2626',
                  padding: '7px 14px',
                  borderRadius: '8px',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.2s ease-in-out'
                }}
              >
                <LogOut size={15} />
                <span>Log Out</span>
              </button>
            )}
          
          </div>
        </div>

        {/* Tab Selector Buttons */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            onClick={() => setActiveSettingsTab('notifications')}
            style={{
              background: activeSettingsTab === 'notifications' ? '#38bdf8' : 'rgba(255,255,255,0.1)',
              color: activeSettingsTab === 'notifications' ? '#0f172a' : '#ffffff',
              border: 'none',
              padding: '10px 18px',
              borderRadius: '0px',
              fontWeight: 700,
              fontSize: '0.84rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <Bell size={16} /> Notification Approvals ({pendingCount} Pending)
          </button>

          <button
            onClick={() => setActiveSettingsTab('partners')}
            style={{
              background: activeSettingsTab === 'partners' ? '#38bdf8' : 'rgba(255,255,255,0.1)',
              color: activeSettingsTab === 'partners' ? '#0f172a' : '#ffffff',
              border: 'none',
              padding: '10px 18px',
              borderRadius: '0px',
              fontWeight: 700,
              fontSize: '0.84rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <Building2 size={16} /> Technical Partners Administration ({partnerAgencies.length})
          </button>

          <button
            onClick={() => setActiveSettingsTab('focal')}
            style={{
              background: activeSettingsTab === 'focal' ? '#38bdf8' : 'rgba(255,255,255,0.1)',
              color: activeSettingsTab === 'focal' ? '#0f172a' : '#ffffff',
              border: 'none',
              padding: '10px 18px',
              borderRadius: '0px',
              fontWeight: 700,
              fontSize: '0.84rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <UserCheck size={16} /> Focal Persons Directory ({FOCAL_PERSONS.length})
          </button>

          <button
            onClick={() => setActiveSettingsTab('resetpass')}
            style={{
              background: activeSettingsTab === 'resetpass' ? '#38bdf8' : 'rgba(255,255,255,0.1)',
              color: activeSettingsTab === 'resetpass' ? '#0f172a' : '#ffffff',
              border: 'none',
              padding: '10px 18px',
              borderRadius: '0px',
              fontWeight: 700,
              fontSize: '0.84rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <KeyRound size={16} /> Reset My Password
          </button>
        </div>
      </div>

      {/* Admin Broadcast Notice */}
      {adminNotice && (
        <div style={{ background: '#dcfce7', border: '1px solid #16a34a', color: '#15803d', padding: '12px 18px', marginBottom: '20px', fontWeight: 600, fontSize: '0.86rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CheckCircle2 size={18} /> {adminNotice}
        </div>
      )}

      {/* 2. TAB 1: NOTIFICATIONS APPROVALS CONSOLE (PENDING REQUESTS ONLY) */}
      {activeSettingsTab === 'notifications' && (
        <div>
          {/* Summary Card */}
          <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '18px 24px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
            <div>
              <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                PENDING NOTIFICATION APPROVALS
              </div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: pendingCount > 0 ? '#ea580c' : '#16a34a', margin: '2px 0' }}>
                {pendingCount} Pending Requests
              </div>
              <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                Once approved, warnings publish directly to the Active Warnings page.
              </div>
            </div>

            {pendingCount > 0 && (
              <button
                onClick={() => {
                  pendingNotifications.forEach(n => handleApprove(n.id, n.title));
                }}
                style={{ background: '#38bdf8', color: '#0f172a', border: 'none', padding: '10px 18px', fontSize: '0.84rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <CheckCircle2 size={16} /> Approve &amp; Broadcast All ({pendingCount})
              </button>
            )}
          </div>

          {/* Notifications List Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {pendingNotifications.length === 0 ? (
              <div style={{ background: '#ffffff', padding: '48px', textAlign: 'center', color: '#64748b', border: '1px solid #c7d9f5' }}>
                <CheckCircle2 size={36} color="#16a34a" style={{ marginBottom: '10px' }} />
                <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a' }}>All notification approval requests cleared!</div>
                <div style={{ fontSize: '0.82rem', color: '#64748b', marginTop: '4px' }}>Approved warnings have been published directly to the Active Warnings &amp; Feeds page.</div>
              </div>
            ) : (
              pendingNotifications.map(item => (
                <div
                  key={item.id}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #ea580c',
                    borderLeft: '6px solid #ea580c',
                    overflow: 'hidden',
                    boxShadow: '0 4px 15px rgba(15,23,42,0.03)'
                  }}
                >
                  {/* Notification Header */}
                  <div style={{ background: '#0f172a', padding: '10px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: '#ffffff', fontWeight: 700, fontSize: '0.9rem' }}>
                        {item.agencyName} ({item.country})
                      </span>
                      <span style={{ background: 'rgba(255,255,255,0.15)', color: '#38bdf8', fontSize: '0.7rem', padding: '2px 6px' }}>
                        {item.type}
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ background: '#ea580c', color: '#ffffff', fontSize: '0.72rem', fontWeight: 700, padding: '3px 10px' }}>
                        PENDING APPROVAL
                      </span>
                      <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>Code: {item.code}</span>
                    </div>
                  </div>

                  {/* Notification Body */}
                  <div style={{ padding: '18px 20px' }}>
                    <h3 style={{ margin: '0 0 6px 0', fontSize: '1.05rem', color: '#0f172a', fontWeight: 600 }}>
                      {item.title}
                    </h3>

                    <p style={{ margin: '0 0 14px 0', fontSize: '0.85rem', color: '#475569', lineHeight: 1.5 }}>
                      {item.details}
                    </p>

                    <div style={{ fontSize: '0.78rem', color: '#64748b', display: 'flex', gap: '18px', marginBottom: '14px' }}>
                      <span>Submitted by: <strong>{item.submittedBy}</strong></span>
                      <span>Received: <strong>{item.timestamp}</strong></span>
                      <span>Affected Estimate: <strong style={{ color: '#ea580c' }}>~{item.affectedEstimate ? item.affectedEstimate.toLocaleString() : 'N/A'}</strong></span>
                    </div>

                    {/* Actions Bar */}
                    <div style={{ background: '#f0f5ff', border: '1px solid #c7d9f5', padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                      <div style={{ fontSize: '0.78rem', fontWeight: 600, color: '#0f172a' }}>
                        Action Directive: <span style={{ color: '#dc2626' }}>{item.actionRequired}</span>
                      </div>

                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button
                          onClick={() => handleReject(item.id)}
                          style={{ background: '#ffffff', color: '#dc2626', border: '1px solid #dc2626', padding: '7px 14px', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer' }}
                        >
                          Reject Request
                        </button>
                        <button
                          onClick={() => handleOpenModifyValidationModal(item)}
                          style={{ background: '#e0f2fe', color: '#0369a1', border: '1px solid #0284c7', padding: '7px 14px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                        >
                          <Pencil size={14} /> Modify &amp; Validate
                        </button>
                        <button
                          onClick={() => handleApprove(item.id, item.title)}
                          style={{ background: '#16a34a', color: '#ffffff', border: 'none', padding: '7px 18px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}
                        >
                          Approve &amp; Broadcast to Warnings Page
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* 3. TAB 2: TECHNICAL PARTNERS & ACCOUNT ADMINISTRATION */}
      {activeSettingsTab === 'partners' && (
        <div>
          {/* Filter & Search Bar */}
          <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '16px 20px', marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Search size={16} color="#64748b" />
              <input
                type="text"
                placeholder="Search partner agency by name or acronym..."
                value={partnerSearchTerm}
                onChange={(e) => setPartnerSearchTerm(e.target.value)}
                style={{ padding: '8px 14px', border: '1px solid #c7d9f5', fontSize: '0.85rem', background: '#f0f5ff', minWidth: '260px' }}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#0f172a' }}>Filter Country:</span>
              <select
                value={partnerCountryFilter}
                onChange={(e) => setPartnerCountryFilter(e.target.value)}
                style={{ padding: '7px 12px', border: '1px solid #c7d9f5', fontSize: '0.85rem', background: '#f0f5ff' }}
              >
                <option value="All">All 15 ECOWAS Countries</option>
                {ECOWAS_COUNTRIES.map(c => (
                  <option key={c.id} value={c.name}>{c.flag} {c.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Clean Rows List Sorted by Countries */}
          <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', overflow: 'hidden' }}>
            <div style={{ background: '#0f172a', padding: '14px 20px', display: 'grid', gridTemplateColumns: '1.2fr 2fr 1fr 1fr 1.8fr', gap: '14px', color: '#ffffff', fontSize: '0.82rem', fontWeight: 700 }}>
              <div>COUNTRY &amp; ACRONYM</div>
              <div>TECHNICAL PARTNER AGENCY NAME</div>
              <div>CATEGORY</div>
              <div>ACCOUNT STATUS</div>
              <div>ADMINISTRATION ACTIONS</div>
            </div>

            {filteredPartners.length === 0 ? (
              <div style={{ padding: '40px', textAlign: 'center', color: '#94a3b8' }}>
                No partner agencies match your search criteria.
              </div>
            ) : (
              filteredPartners.map(partner => {
                const isSuspended = partner.status === 'Suspended';

                return (
                  <div
                    key={partner.id}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1.2fr 2fr 1fr 1fr 1.8fr',
                      gap: '14px',
                      padding: '14px 20px',
                      alignItems: 'center',
                      borderBottom: '1px solid #e2e8f0',
                      background: isSuspended ? '#fef2f2' : '#ffffff',
                      transition: 'all 0.15s'
                    }}
                  >
                    {/* Country & Acronym */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '1.2rem' }}>{partner.countryFlag}</span>
                      <div>
                        <strong style={{ fontSize: '0.9rem', color: '#0f172a' }}>{partner.acronym}</strong>
                        <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{partner.country}</div>
                      </div>
                    </div>

                    {/* Agency Full Name */}
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.88rem', color: '#0f172a' }}>{partner.name}</div>
                      <div style={{ fontSize: '0.74rem', color: '#64748b' }}>Desk Email: {partner.email}</div>
                    </div>

                    {/* Category */}
                    <div style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 500 }}>
                      {partner.category}
                    </div>

                    {/* Account Status Badge */}
                    <div>
                      <span style={{
                        background: isSuspended ? '#dc2626' : '#16a34a',
                        color: '#ffffff',
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        padding: '3px 10px',
                        borderRadius: '0px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}>
                        {isSuspended ? <Ban size={12} /> : <CheckCircle2 size={12} />}
                        {partner.status.toUpperCase()}
                      </span>
                    </div>

                    {/* Actions: Security & Suspension */}
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <Lock size={12} color="#0284c7" /> Own Pass Only
                      </span>

                      {isHeadquarters ? (
                        <button
                          onClick={() => handleTogglePartnerSuspension(partner.id, partner.status, partner.acronym)}
                          style={{
                            background: isSuspended ? '#16a34a' : '#dc2626',
                            color: '#ffffff',
                            border: 'none',
                            padding: '5px 12px',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px'
                          }}
                        >
                          {isSuspended ? (
                            <>
                              <CheckCircle2 size={13} /> Reactivate
                            </>
                          ) : (
                            <>
                              <Ban size={13} /> Suspend
                            </>
                          )}
                        </button>
                      ) : (
                        <span style={{ fontSize: '0.72rem', color: '#dc2626', background: '#fee2e2', padding: '3px 8px', borderRadius: '4px', fontWeight: 700 }}>
                          🔒 HQ Only
                        </span>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* 4. TAB 3: FOCAL PERSONS DIRECTORY */}
      {activeSettingsTab === 'focal' && (
        <div>
          {/* Dispatch Notice Alert */}
          {messageSentNotice && (
            <div style={{ background: 'rgba(22, 163, 74, 0.1)', border: '1px solid #16a34a', color: '#15803d', padding: '12px 18px', borderRadius: '0px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', fontWeight: 600 }}>
              <CheckCircle2 size={18} /> {messageSentNotice}
            </div>
          )}

          {/* Search & Filter Bar for Focal Persons */}
          <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '16px 20px', marginBottom: '24px', display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ flex: '1 1 280px', position: 'relative' }}>
              <Search size={16} color="#94a3b8" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="text"
                placeholder="Search by Officer Name, Role, or Institution..."
                value={focalSearchTerm}
                onChange={(e) => setFocalSearchTerm(e.target.value)}
                style={{ width: '100%', padding: '8px 12px 8px 36px', border: '1px solid #c7d9f5', fontSize: '0.85rem', background: '#f0f5ff' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#0f172a' }}>Country:</span>
              <select
                value={focalCountryFilter}
                onChange={(e) => setFocalCountryFilter(e.target.value)}
                style={{ padding: '7px 12px', border: '1px solid #c7d9f5', fontSize: '0.85rem', background: '#f0f5ff' }}
              >
                <option value="All">All Countries / Regional</option>
                <option value="Regional (ECOWAS HQ)">Regional (ECOWAS HQ)</option>
                {ECOWAS_COUNTRIES.map(c => (
                  <option key={c.id} value={c.name}>{c.flag} {c.name}</option>
                ))}
              </select>

              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#0f172a' }}>Status:</span>
              <select
                value={focalStatusFilter}
                onChange={(e) => setFocalStatusFilter(e.target.value)}
                style={{ padding: '7px 12px', border: '1px solid #c7d9f5', fontSize: '0.85rem', background: '#f0f5ff' }}
              >
                <option value="All">All Duty Statuses</option>
                <option value="Duty">On Duty</option>
                <option value="Standby">On Standby</option>
              </select>
            </div>
          </div>

          {/* Directory Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
            {filteredFocalPersons.length === 0 ? (
              <div style={{ gridColumn: '1 / -1', padding: '40px', textAlign: 'center', color: '#64748b', background: '#fff', border: '1px solid #c7d9f5' }}>
                No focal officers match your search criteria.
              </div>
            ) : (
              filteredFocalPersons.map(person => (
                <div
                  key={person.id}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #c7d9f5',
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    justify: 'space-between',
                    boxShadow: '0 4px 15px rgba(15,23,42,0.03)'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', gap: '14px', alignItems: 'center', marginBottom: '14px' }}>
                      <img
                        src={person.avatar}
                        alt={person.name}
                        style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #38bdf8' }}
                      />
                      <div>
                        <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 600, color: '#0f172a' }}>
                          {person.name}
                        </h3>
                        <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 500 }}>
                          {person.role}
                        </div>
                        <span style={{
                          display: 'inline-block',
                          marginTop: '4px',
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          padding: '2px 8px',
                          background: person.status.includes('Duty') ? 'rgba(22, 163, 74, 0.1)' : 'rgba(217, 119, 6, 0.1)',
                          color: person.status.includes('Duty') ? '#16a34a' : '#d97706'
                        }}>
                          ● {person.status}
                        </span>
                      </div>
                    </div>

                    <div style={{ background: '#f0f5ff', border: '1px solid #c7d9f5', padding: '10px 12px', marginBottom: '14px', fontSize: '0.8rem' }}>
                      <div style={{ fontWeight: 700, color: '#0f172a', marginBottom: '2px' }}>
                        {person.institution}
                      </div>
                      <div style={{ color: '#475569', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem' }}>
                        <MapPin size={13} color="#64748b" /> {person.location}
                      </div>
                    </div>

                    <div style={{ marginBottom: '14px', fontSize: '0.78rem' }}>
                      <span style={{ color: '#64748b', fontWeight: 500 }}>Specialty: </span>
                      <span style={{ color: '#0f172a', fontWeight: 600 }}>{person.hazardSpecialty}</span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.78rem', color: '#475569', marginBottom: '16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Phone size={13} color="#0284c7" /> <span>{person.phone}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Mail size={13} color="#0284c7" /> <span>{person.email}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveMessagePerson(person)}
                    style={{
                      width: '100%',
                      background: '#0f172a',
                      color: '#ffffff',
                      border: 'none',
                      padding: '9px',
                      fontWeight: 700,
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justify: 'center',
                      gap: '6px'
                    }}
                  >
                    <Send size={14} /> Direct Emergency Dispatch Signal
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* 5. TAB 4: RESET MY PASSWORD */}
      {activeSettingsTab === 'resetpass' && (
        <div style={{ maxWidth: '600px', margin: '0 auto', background: '#ffffff', border: '1px solid #c7d9f5', padding: '32px', boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{ background: '#f0f9ff', padding: '12px', borderRadius: '10px', color: '#0284c7' }}>
              <KeyRound size={28} />
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.3rem', fontWeight: 800, color: '#0f172a' }}>
                Reset My Password
              </h2>
              <p style={{ margin: '2px 0 0', fontSize: '0.82rem', color: '#64748b' }}>
                Update security credentials for your personal account ({userSession?.userName || userSession?.email || 'Current User'}).
              </p>
            </div>
          </div>

          <div style={{ background: '#f1f5f9', borderLeft: '4px solid #0284c7', padding: '12px 16px', marginBottom: '20px', fontSize: '0.8rem', color: '#334155', fontWeight: 600 }}>
            🔒 Security Policy Enforced: You can only reset your own account password. Password changes for other accounts or partner agencies are restricted.
          </div>

          {selfPassNotice && (
            <div style={{ background: '#dcfce7', border: '1px solid #16a34a', color: '#15803d', padding: '12px 16px', marginBottom: '20px', borderRadius: '6px', fontSize: '0.86rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle2 size={18} /> {selfPassNotice}
            </div>
          )}

          <form onSubmit={handleSelfPasswordResetSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                Current Password *
              </label>
              <input
                type="password"
                placeholder="Enter current password..."
                value={selfCurrentPass}
                onChange={(e) => setSelfCurrentPass(e.target.value)}
                style={{ width: '100%', padding: '11px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                New Password *
              </label>
              <input
                type="password"
                placeholder="Enter new strong password..."
                value={selfNewPass}
                onChange={(e) => setSelfNewPass(e.target.value)}
                style={{ width: '100%', padding: '11px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                Confirm New Password *
              </label>
              <input
                type="password"
                placeholder="Re-type new password to confirm..."
                value={selfConfirmPass}
                onChange={(e) => setSelfConfirmPass(e.target.value)}
                style={{ width: '100%', padding: '11px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}
                required
              />
            </div>

            <button
              type="submit"
              style={{ marginTop: '8px', padding: '12px', borderRadius: '8px', border: 'none', background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)', color: '#fff', fontSize: '0.9rem', fontWeight: 800, cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}
            >
              <KeyRound size={16} /> Update My Password
            </button>
          </form>
        </div>
      )}

      {/* DIRECT DISPATCH MODAL FOR FOCAL PERSONS */}
      {activeMessagePerson && (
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
            maxWidth: '500px',
            width: '100%',
            padding: '28px',
            border: '1px solid #c7d9f5',
            position: 'relative'
          }}>
            <button
              onClick={() => setActiveMessagePerson(null)}
              style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}
            >
              <X size={20} />
            </button>

            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#38bdf8', fontWeight: 700, marginBottom: '4px' }}>
              DIRECT EMERGENCY DISPATCH SIGNAL
            </div>
            <h3 style={{ margin: '0 0 4px 0', fontSize: '1.2rem', color: '#0f172a', fontWeight: 600 }}>
              Transmit Signal to Focal Officer
            </h3>
            <p style={{ margin: '0 0 16px 0', fontSize: '0.85rem', color: '#64748b' }}>
              Recipient: <strong>{activeMessagePerson.name}</strong> ({activeMessagePerson.role})
            </p>

            <form onSubmit={handleSendFocalDispatch} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '4px' }}>
                  Dispatch Priority Level
                </label>
                <select style={{ width: '100%', padding: '9px 12px', borderRadius: '0px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}>
                  <option>Flash Alert (Immediate Response Required)</option>
                  <option>Situational Briefing Update</option>
                  <option>Resource Allocation Request</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '4px' }}>
                  Message Content / Direct Directive
                </label>
                <textarea
                  rows={4}
                  placeholder="Type official instruction or request for regional synchronization..."
                  value={focalDispatchMessage}
                  onChange={(e) => setFocalDispatchMessage(e.target.value)}
                  required
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '0px', border: '1px solid #cbd5e1', fontSize: '0.9rem', resize: 'vertical' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setActiveMessagePerson(null)}
                  style={{ background: '#f0f5ff', color: '#475569', border: '1px solid #c7d9f5', padding: '10px 18px', borderRadius: '0px', fontWeight: 600, cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ background: '#0f172a', color: '#ffffff', border: 'none', padding: '10px 20px', borderRadius: '0px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <Send size={16} /> Transmit Dispatch Signal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: MODIFY WARNING BEFORE VALIDATION (REGIONAL ADMIN) */}
      {editingPendingNotif && (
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
                  <Pencil size={20} color="#0284c7" /> Modify Warning Before Validation
                </h3>
                <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: '#059669', fontWeight: 600 }}>
                  ⚡ Pending Request: {editingPendingNotif.agencyName} ({editingPendingNotif.country})
                </p>
              </div>
              <button onClick={() => setEditingPendingNotif(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}>
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSaveAndApproveNotification} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                  Warning Headline / Title *
                </label>
                <input
                  type="text"
                  value={validationEditForm.title}
                  onChange={(e) => setValidationEditForm({ ...validationEditForm, title: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.88rem', fontWeight: 700 }}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                    Severity Level *
                  </label>
                  <select
                    value={validationEditForm.severity}
                    onChange={(e) => setValidationEditForm({ ...validationEditForm, severity: e.target.value })}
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
                    value={validationEditForm.hazard}
                    onChange={(e) => setValidationEditForm({ ...validationEditForm, hazard: e.target.value })}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem' }}
                    required
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                  Details & Operational Overview *
                </label>
                <textarea
                  rows={4}
                  value={validationEditForm.details}
                  onChange={(e) => setValidationEditForm({ ...validationEditForm, details: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem', fontFamily: 'inherit', lineHeight: 1.4 }}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                  Action Required / Action to Take *
                </label>
                <input
                  type="text"
                  value={validationEditForm.actionRequired}
                  onChange={(e) => setValidationEditForm({ ...validationEditForm, actionRequired: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem' }}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                  Affected Population Estimate
                </label>
                <input
                  type="number"
                  value={validationEditForm.affectedEstimate}
                  onChange={(e) => setValidationEditForm({ ...validationEditForm, affectedEstimate: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem' }}
                />
              </div>

              <div style={{ marginTop: '12px', display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => setEditingPendingNotif(null)}
                  style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#fff', color: '#334155', fontWeight: 600, cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ padding: '10px 22px', borderRadius: '8px', border: 'none', background: 'linear-gradient(135deg, #059669 0%, #047857 100%)', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
                >
                  Save Modifications & Validate Warning
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
