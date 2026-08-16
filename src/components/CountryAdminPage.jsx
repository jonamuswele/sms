import React, { useState } from 'react';
import {
  PARTNERS_AGENCIES,
  ECOWAS_COUNTRIES,
  FOCAL_PERSONS,
  SYSTEM_NOTIFICATIONS,
  OFFICIAL_ALERTS
} from '../services/ecowasData';
import {
  Settings,
  ShieldCheck,
  Building2,
  Users,
  KeyRound,
  Ban,
  CheckCircle2,
  AlertTriangle,
  X,
  Lock,
  RefreshCw,
  Plus,
  Mail,
  Phone,
  UserCheck,
  Search,
  Check,
  Clock,
  ShieldAlert,
  FileText,
  Copy,
  Pencil,
  LogOut
} from 'lucide-react';

export default function CountryAdminPage({
  userSession,
  pendingNotifications = [],
  onApproveNotification,
  onRejectNotification,
  onlogout
}) {
  // Active Admin Sub-Tab
  const [activeAdminTab, setActiveAdminTab] = useState('validation'); // 'validation' | 'agencies' | 'focal' | 'settings'

  const isHeadquarters = userSession?.role === 'regional' || userSession?.role === 'headquarters' || userSession?.primaryAgencyAcronym === 'ECOWAS HQ';

  // Modal State for Modifying Warning Before Validation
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
    }
    setEditingPendingNotif(null);
  };

  const countryId = userSession?.countryId || 'nigeria';

  const currentPartner = PARTNERS_AGENCIES.find(
    p => p.id === countryId || p.country.toLowerCase() === countryId.toLowerCase()
  ) || PARTNERS_AGENCIES[0];

  const currentCountry = ECOWAS_COUNTRIES.find(
    c => c.id === countryId || c.code.toLowerCase() === currentPartner.countryCode.toLowerCase()
  ) || ECOWAS_COUNTRIES[0];

  // 1. SUB-AGENCIES STATE WITH PASSWORDS & SUSPENSION STATUS
  const initialAgencies = [
    {
      id: currentPartner.primaryAgency?.id || 'lead-agency',
      name: currentPartner.primaryAgency?.name || `${currentPartner.country} Emergency Authority`,
      acronym: currentPartner.primaryAgency?.acronym || 'NDMA',
      type: 'Lead National Emergency Authority',
      leadOfficer: 'Director General',
      email: userSession?.email || `eoc@${currentPartner.countryCode.toLowerCase()}.ecowas.int`,
      status: 'Active', // 'Active' | 'Suspended'
      lastPasswordReset: '12 days ago',
      isPrimary: true
    },
    ...(currentPartner.subPartners || []).map(sp => ({
      id: sp.id,
      name: sp.name,
      acronym: sp.acronym,
      type: sp.type || 'Sub-Agency / Telemetry Provider',
      leadOfficer: sp.leadOfficer || 'Director',
      email: sp.contact || `info@${sp.acronym.toLowerCase()}.${currentPartner.countryCode.toLowerCase()}.gov`,
      status: 'Active',
      lastPasswordReset: '45 days ago',
      isPrimary: false
    }))
  ];

  const [agenciesList, setAgenciesList] = useState(initialAgencies);

  // Password Reset Modal State
  const [selectedAgencyForPassword, setSelectedAgencyForPassword] = useState(null);
  const [newPassword, setNewPassword] = useState('');
  const [passwordCopied, setPasswordCopied] = useState(false);
  const [resetSuccessMsg, setResetSuccessMsg] = useState('');

  // Suspend / Unsuspend Modal State
  const [selectedAgencyForSuspend, setSelectedAgencyForSuspend] = useState(null);
  const [suspendReason, setSuspendReason] = useState('');

  // 2. FOCAL PERSONS STATE FOR THIS COUNTRY
  const countryFocalPersons = FOCAL_PERSONS.filter(fp =>
    fp.country.toLowerCase().includes(currentPartner.country.toLowerCase()) ||
    currentPartner.country.toLowerCase().includes(fp.country.toLowerCase())
  );
  const [focalPersonsList, setFocalPersonsList] = useState(
    countryFocalPersons.length > 0 ? countryFocalPersons : FOCAL_PERSONS.slice(0, 3)
  );

  // New Focal Person Modal
  const [isAddFocalModalOpen, setIsAddFocalModalOpen] = useState(false);
  const [newFocalPerson, setNewFocalPerson] = useState({
    name: '',
    role: '',
    institution: currentPartner.primaryAgency?.name || 'Emergency Agency',
    email: '',
    phone: '',
    hazardSpecialty: 'Flood & Severe Weather Coordination',
    dutyRoster: '24/7 EOC Shift'
  });

  // Password Generator Helper
  const generateRandomPassword = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
    let pwd = '';
    for (let i = 0; i < 14; i++) {
      pwd += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setNewPassword(pwd);
  };

  // Handler: Confirm Password Reset for Agency
  const handleConfirmPasswordReset = (e) => {
    e.preventDefault();
    if (!newPassword || !selectedAgencyForPassword) return;

    setAgenciesList(prev =>
      prev.map(a => a.id === selectedAgencyForPassword.id ? { ...a, lastPasswordReset: 'Just now' } : a)
    );

    setResetSuccessMsg(`Password for ${selectedAgencyForPassword.acronym} successfully updated!`);
    setTimeout(() => {
      setSelectedAgencyForPassword(null);
      setNewPassword('');
      setResetSuccessMsg('');
    }, 2000);
  };

  // Handler: Confirm Suspend / Unsuspend Agency
  const handleToggleAgencySuspension = () => {
    if (!selectedAgencyForSuspend) return;

    const newStatus = selectedAgencyForSuspend.status === 'Suspended' ? 'Active' : 'Suspended';
    setAgenciesList(prev =>
      prev.map(a => a.id === selectedAgencyForSuspend.id ? { ...a, status: newStatus } : a)
    );

    setSelectedAgencyForSuspend(null);
    setSuspendReason('');
  };

  // Handler: Add New Focal Person
  const handleAddFocalPerson = (e) => {
    e.preventDefault();
    if (!newFocalPerson.name || !newFocalPerson.email) return;

    const createdFp = {
      id: `fp-new-${Date.now()}`,
      name: newFocalPerson.name,
      role: newFocalPerson.role || 'Field Officer',
      institution: newFocalPerson.institution,
      country: currentPartner.country,
      countryCode: currentPartner.countryCode,
      email: newFocalPerson.email,
      phone: newFocalPerson.phone || '+234 9 000 0000',
      hazardSpecialty: newFocalPerson.hazardSpecialty,
      status: 'On Duty (Active)',
      location: `${currentPartner.country} EOC`,
      dutyRoster: newFocalPerson.dutyRoster,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
    };

    setFocalPersonsList(prev => [createdFp, ...prev]);
    setIsAddFocalModalOpen(false);
    setNewFocalPerson({
      name: '',
      role: '',
      institution: currentPartner.primaryAgency?.name || 'Emergency Agency',
      email: '',
      phone: '',
      hazardSpecialty: 'Flood & Severe Weather Coordination',
      dutyRoster: '24/7 EOC Shift'
    });
  };

  // Country-specific pending notifications (or all if none specifically matching)
  const countryPendingNotifications = pendingNotifications.filter(
    n => !n.country || n.country.toLowerCase() === currentPartner.country.toLowerCase()
  );

  return (
    <div style={{ padding: '28px 6%', maxWidth: '1440px', margin: '0 auto', fontFamily: 'Inter, system-ui, sans-serif', minHeight: 'calc(133.333333vh - 76px)' }}>
      
      {/* 1. ADMIN PANEL TOP HEADER */}
      <div style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        borderRadius: '20px',
        padding: '28px 32px',
        color: '#ffffff',
        boxShadow: '0 12px 30px rgba(15, 23, 42, 0.15)',
        marginBottom: '24px',
        display: 'flex',
        justify: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            background: 'rgba(56, 189, 248, 0.15)',
            border: '2px solid #38bdf8',
            width: '50px',
            height: '50px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Settings size={28} color="#38bdf8" />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#38bdf8', fontWeight: 700 }}>
              {currentPartner.flag} {currentPartner.country} Country Partner Control Panel
            </div>
            <h1 style={{ fontSize: '1.7rem', fontWeight: 800, margin: 0, color: '#ffffff' }}>
              Admin panel
            </h1>
            {/*Exit button*/}
            {onlogout && (
              <button
                onClick={onlogout}
                title="Sign Out / Switch Authority Role"
                style={{
                  background: '#fee2e2',
                  border: '1px solid #fca5a5',
                  color: '#dc2626',
                  padding: '8px 14px',
                  borderRadius: '8px',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <LogOut size={15} />
                <span>Log Out</span>
              </button>
            )}
          </div>
        </div>

        {/* Tab Navigation Pill Bar */}
        <div style={{
          display: 'flex',
          background: 'rgba(30, 41, 59, 0.8)',
          padding: '20px',
          borderRadius: '12px',
          border: '1px solid rgba(255,255,255,0.1)'
        }}>
          <button
            onClick={() => setActiveAdminTab('validation')}
            style={{
              padding: '9px 16px',
              borderRadius: '8px',
              border: 'none',
              background: activeAdminTab === 'validation' ? '#0f172a' : 'transparent',
              color: activeAdminTab === 'validation' ? '#38bdf8' : '#94a3b8',
              fontWeight: activeAdminTab === 'validation' ? 700 : 500,
              fontSize: '0.82rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <ShieldCheck size={16} /> Emergency Validation
            {countryPendingNotifications.length > 0 && (
              <span style={{ background: '#ea580c', color: '#fff', fontSize: '0.68rem', padding: '1px 6px', borderRadius: '50px' }}>
                {countryPendingNotifications.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveAdminTab('agencies')}
            style={{
              padding: '9px 16px',
              borderRadius: '8px',
              border: 'none',
              background: activeAdminTab === 'agencies' ? '#0f172a' : 'transparent',
              color: activeAdminTab === 'agencies' ? '#38bdf8' : '#94a3b8',
              fontWeight: activeAdminTab === 'agencies' ? 700 : 500,
              fontSize: '0.82rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Building2 size={16} /> Agency Passwords & Access
          </button>

          <button
            onClick={() => setActiveAdminTab('focal')}
            style={{
              padding: '9px 16px',
              borderRadius: '8px',
              border: 'none',
              background: activeAdminTab === 'focal' ? '#0f172a' : 'transparent',
              color: activeAdminTab === 'focal' ? '#38bdf8' : '#94a3b8',
              fontWeight: activeAdminTab === 'focal' ? 700 : 500,
              fontSize: '0.82rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Users size={16} /> Focal Persons ({focalPersonsList.length})
          </button>
        </div>
      </div>


      {/* 2. SUB-TAB 1: EMERGENCY VALIDATION HUB */}
      {activeAdminTab === 'validation' && (
        <div>
          <div style={{
            background: '#ffffff',
            borderRadius: '16px',
            padding: '24px 28px',
            marginBottom: '20px',
            border: '1px solid var(--border)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
          }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-title)', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
              <ShieldCheck size={22} color="#0284c7" />
              Sub-Agency Emergency Validation Queue
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: '#64748b' }}>
              As the lead partner agency in <strong>{currentPartner.country}</strong>, review and validate emergency warning requests and telemetry feeds submitted by sub-agencies before publishing to the warning system.
            </p>
          </div>

          {countryPendingNotifications.length === 0 ? (
            <div style={{
              background: '#ffffff',
              borderRadius: '16px',
              padding: '48px 32px',
              textAlign: 'center',
              color: '#64748b',
              border: '1px solid var(--border)'
            }}>
              <CheckCircle2 size={48} color="#10b981" style={{ marginBottom: '12px' }} />
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                Validation Queue Clear!
              </h3>
              <p style={{ fontSize: '0.86rem', marginTop: '6px' }}>
                All sub-agency emergency requests for {currentPartner.country} have been validated.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {countryPendingNotifications.map(item => (
                <div
                  key={item.id}
                  style={{
                    background: '#ffffff',
                    borderRadius: '16px',
                    padding: '24px 28px',
                    border: '1px solid var(--border)',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{
                        background: '#0f172a',
                        color: '#38bdf8',
                        fontSize: '0.74rem',
                        fontWeight: 800,
                        padding: '4px 10px',
                        borderRadius: '6px'
                      }}>
                        {item.agencyName || 'Sub-Agency'}
                      </span>
                      <span style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 500 }}>
                        Submitted {item.timestamp}
                      </span>
                    </div>

                    <span style={{
                      background: '#fee2e2',
                      color: '#dc2626',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      padding: '3px 10px',
                      borderRadius: '50px'
                    }}>
                      {item.priority || 'Critical'}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.12rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                    {item.title}
                  </h3>

                  <p style={{ fontSize: '0.9rem', color: '#475569', margin: 0, lineHeight: 1.5 }}>
                    {item.details}
                  </p>

                  <div style={{
                    padding: '12px 16px',
                    borderRadius: '8px',
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    fontSize: '0.8rem',
                    color: '#334155',
                    display: 'flex',
                    justify: 'space-between'
                  }}>
                    <span>Submitted by: <strong>{item.submittedBy}</strong></span>
                    <span>Action Required: <strong>{item.actionRequired}</strong></span>
                  </div>

                  {/* Approve / Reject / Modify Actions */}
                  <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', paddingTop: '8px', borderTop: '1px solid #f1f5f9' }}>
                    <button
                      onClick={() => onRejectNotification && onRejectNotification(item.id)}
                      style={{
                        padding: '9px 18px',
                        borderRadius: '8px',
                        border: '1px solid #cbd5e1',
                        background: '#ffffff',
                        color: '#ef4444',
                        fontWeight: 700,
                        fontSize: '0.84rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      <X size={16} /> Reject Request
                    </button>

                    <button
                      onClick={() => handleOpenModifyValidationModal(item)}
                      style={{
                        padding: '9px 18px',
                        borderRadius: '8px',
                        border: '1px solid #0284c7',
                        background: '#e0f2fe',
                        color: '#0369a1',
                        fontWeight: 700,
                        fontSize: '0.84rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      <Pencil size={16} /> Modify & Validate
                    </button>

                    <button
                      onClick={() => onApproveNotification && onApproveNotification(item.id)}
                      style={{
                        padding: '9px 22px',
                        borderRadius: '8px',
                        border: 'none',
                        background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
                        color: '#ffffff',
                        fontWeight: 700,
                        fontSize: '0.84rem',
                        cursor: 'pointer',
                        boxShadow: '0 4px 14px rgba(5, 150, 105, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      <CheckCircle2 size={16} /> Validate & Publish Warning
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}


      {/* 3. SUB-TAB 2: AGENCY SECURITY MANAGEMENT (RESET PASSWORD & SUSPEND/UNSUSPEND) */}
      {activeAdminTab === 'agencies' && (
        <div>
          <div style={{
            background: '#ffffff',
            borderRadius: '16px',
            padding: '24px 28px',
            marginBottom: '20px',
            border: '1px solid var(--border)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
          }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-title)', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Building2 size={22} color="#0284c7" />
              Sub-Agency Credentials & Suspension Control ({currentPartner.country})
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: '#64748b' }}>
              Manage access passwords for agencies operating under <strong>{currentPartner.primaryAgency?.acronym}</strong> and toggle active/suspended operational status.
            </p>
          </div>

          {/* Agencies Security Table */}
          <div style={{
            background: '#ffffff',
            borderRadius: '16px',
            overflow: 'hidden',
            border: '1px solid var(--border)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.03)'
          }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.86rem' }}>
              <thead>
                <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#64748b', fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  <th style={{ padding: '16px 20px' }}>Agency Name & Acronym</th>
                  <th style={{ padding: '16px 20px' }}>Lead Officer</th>
                  <th style={{ padding: '16px 20px' }}>Status</th>
                  <th style={{ padding: '16px 20px' }}>Last Password Reset</th>
                  <th style={{ padding: '16px 20px', textTransform: 'right' }}>Security Actions</th>
                </tr>
              </thead>
              <tbody>
                {agenciesList.map(agency => (
                  <tr key={agency.id} style={{ borderBottom: '1px solid #f1f5f9', background: agency.status === 'Suspended' ? '#fff1f2' : 'transparent' }}>
                    <td style={{ padding: '16px 20px' }}>
                      <div style={{ fontWeight: 800, color: '#0f172a' }}>
                        {agency.name} ({agency.acronym})
                        {agency.isPrimary && (
                          <span style={{ marginLeft: '8px', background: '#0f172a', color: '#38bdf8', fontSize: '0.68rem', padding: '2px 6px', borderRadius: '4px' }}>
                            LEAD AUTHORITY
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#64748b' }}>{agency.email}</div>
                    </td>

                    <td style={{ padding: '16px 20px', color: '#334155', fontWeight: 600 }}>
                      {agency.leadOfficer}
                    </td>

                    <td style={{ padding: '16px 20px' }}>
                      {agency.status === 'Suspended' ? (
                        <span style={{ background: '#fee2e2', color: '#dc2626', fontSize: '0.72rem', fontWeight: 800, padding: '4px 10px', borderRadius: '50px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <Ban size={12} /> SUSPENDED
                        </span>
                      ) : (
                        <span style={{ background: '#dcfce7', color: '#15803d', fontSize: '0.72rem', fontWeight: 800, padding: '4px 10px', borderRadius: '50px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <CheckCircle2 size={12} /> ACTIVE
                        </span>
                      )}
                    </td>

                    <td style={{ padding: '16px 20px', color: '#64748b' }}>
                      {agency.lastPasswordReset}
                    </td>

                    <td style={{ padding: '16px 20px', textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', alignItems: 'center' }}>
                        {/* Reset Password Security Badge */}
                        <button
                          onClick={() => alert(`SECURITY POLICY ENFORCED:\nYou can only reset your own password. Password changes for other accounts (${agency.acronym}) are restricted.`)}
                          style={{
                            padding: '6px 12px',
                            borderRadius: '6px',
                            border: '1px solid #cbd5e1',
                            background: '#f8fafc',
                            color: '#64748b',
                            fontWeight: 700,
                            fontSize: '0.78rem',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px'
                          }}
                        >
                          <Lock size={13} color="#0284c7" /> Own Pass Only
                        </button>

                        {/* Suspend / Unsuspend Control */}
                        {isHeadquarters ? (
                          <button
                            onClick={() => setSelectedAgencyForSuspend(agency)}
                            style={{
                              padding: '6px 12px',
                              borderRadius: '6px',
                              border: agency.status === 'Suspended' ? '1px solid #16a34a' : '1px solid #dc2626',
                              background: agency.status === 'Suspended' ? '#f0fdf4' : '#fff5f5',
                              color: agency.status === 'Suspended' ? '#16a34a' : '#dc2626',
                              fontWeight: 700,
                              fontSize: '0.78rem',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px'
                            }}
                          >
                            {agency.status === 'Suspended' ? <CheckCircle2 size={13} /> : <Ban size={13} />}
                            {agency.status === 'Suspended' ? 'Reactivate' : 'Suspend'}
                          </button>
                        ) : (
                          <span
                            onClick={() => alert('ACCESS DENIED:\nPermission Denied: The only people allowed to suspend an account are Headquarters.')}
                            style={{
                              padding: '6px 10px',
                              borderRadius: '6px',
                              background: '#fee2e2',
                              color: '#dc2626',
                              fontSize: '0.74rem',
                              fontWeight: 800,
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px'
                            }}
                          >
                            🔒 HQ Only
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}


      {/* 4. SUB-TAB 3: COUNTRY FOCAL PERSONS DIRECTORY */}
      {activeAdminTab === 'focal' && (
        <div>
          <div style={{
            background: '#ffffff',
            borderRadius: '16px',
            padding: '24px 28px',
            marginBottom: '20px',
            border: '1px solid var(--border)',
            boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
            display: 'flex',
            justify: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px'
          }}>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-title)', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Users size={22} color="#0284c7" />
                Emergency Focal Persons ({currentPartner.country})
              </h2>
              <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: '#64748b' }}>
                Authorized emergency contacts, shift leads, and operational commanders for <strong>{currentPartner.country}</strong>.
              </p>
            </div>

            <button
              onClick={() => setIsAddFocalModalOpen(true)}
              style={{
                background: '#0f172a',
                color: '#ffffff',
                border: 'none',
                padding: '10px 18px',
                borderRadius: '10px',
                fontWeight: 700,
                fontSize: '0.84rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <Plus size={16} color="#38bdf8" /> Add Focal Person
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
            {focalPersonsList.map(fp => (
              <div
                key={fp.id}
                style={{
                  background: '#ffffff',
                  borderRadius: '16px',
                  padding: '22px 24px',
                  border: '1px solid var(--border)',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.02)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <img
                    src={fp.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}
                    alt={fp.name}
                    style={{ width: '54px', height: '54px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #0284c7' }}
                  />
                  <div>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>{fp.name}</h3>
                    <div style={{ fontSize: '0.8rem', color: '#0284c7', fontWeight: 600 }}>{fp.role}</div>
                    <div style={{ fontSize: '0.74rem', color: '#64748b' }}>{fp.institution}</div>
                  </div>
                </div>

                <div style={{ padding: '10px 12px', borderRadius: '8px', background: '#f8fafc', border: '1px solid #e2e8f0', fontSize: '0.78rem', color: '#334155' }}>
                  <strong>Specialty:</strong> {fp.hazardSpecialty}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.8rem', color: '#475569' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Mail size={14} color="#0284c7" /> {fp.email}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Phone size={14} color="#0284c7" /> {fp.phone}
                  </div>
                </div>

                <div style={{ paddingTop: '8px', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.74rem' }}>
                  <span style={{ color: '#15803d', fontWeight: 700 }}>● {fp.status}</span>
                  <span style={{ color: '#64748b' }}>{fp.dutyRoster}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}


      {/* 5. MODAL: RESET AGENCY PASSWORD */}
      {selectedAgencyForPassword && (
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
            maxWidth: '480px',
            width: '100%',
            padding: '28px 32px',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.3)',
            border: '1px solid var(--border)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                  Reset Agency Password
                </h3>
                <p style={{ margin: 0, fontSize: '0.82rem', color: '#64748b' }}>
                  Update credentials for <strong>{selectedAgencyForPassword.name}</strong>
                </p>
              </div>
              <button onClick={() => setSelectedAgencyForPassword(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}>
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleConfirmPasswordReset} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                  New Secure Agency Password *
                </label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="text"
                    placeholder="Enter or generate new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    style={{ flex: 1, padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem', fontWeight: 600 }}
                    required
                  />
                  <button
                    type="button"
                    onClick={generateRandomPassword}
                    style={{ padding: '10px 14px', borderRadius: '8px', border: 'none', background: '#0f172a', color: '#38bdf8', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                  >
                    <RefreshCw size={14} /> Generate
                  </button>
                </div>
              </div>

              {resetSuccessMsg ? (
                <div style={{ padding: '12px', borderRadius: '8px', background: '#dcfce7', color: '#15803d', fontSize: '0.84rem', fontWeight: 700, textAlign: 'center' }}>
                  {resetSuccessMsg}
                </div>
              ) : (
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '8px' }}>
                  <button
                    type="button"
                    onClick={() => setSelectedAgencyForPassword(null)}
                    style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#fff', color: '#334155', fontWeight: 600, cursor: 'pointer' }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    style={{ padding: '10px 22px', borderRadius: '8px', border: 'none', background: '#0284c7', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
                  >
                    Update Password
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      )}


      {/* 6. MODAL: SUSPEND / UNSUSPEND AGENCY */}
      {selectedAgencyForSuspend && (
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
            maxWidth: '480px',
            width: '100%',
            padding: '28px 32px',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.3)',
            border: '1px solid var(--border)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Ban size={22} color={selectedAgencyForSuspend.status === 'Suspended' ? '#16a34a' : '#dc2626'} />
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                  {selectedAgencyForSuspend.status === 'Suspended' ? 'Unsuspend Agency' : 'Suspend Agency'}
                </h3>
              </div>
              <button onClick={() => setSelectedAgencyForSuspend(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}>
                <X size={22} />
              </button>
            </div>

            <p style={{ fontSize: '0.88rem', color: '#475569', lineHeight: 1.5, margin: '0 0 16px' }}>
              Are you sure you want to <strong>{selectedAgencyForSuspend.status === 'Suspended' ? 'unsuspend' : 'suspend'}</strong> access for <strong>{selectedAgencyForSuspend.name} ({selectedAgencyForSuspend.acronym})</strong>?
              {selectedAgencyForSuspend.status !== 'Suspended' && ' Suspended agencies will not be able to submit field reports or request warning elevation until unsuspended.'}
            </p>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                Operational Log Reason (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="Enter justification or audit note..."
                value={suspendReason}
                onChange={(e) => setSuspendReason(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem', fontFamily: 'inherit' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button
                type="button"
                onClick={() => setSelectedAgencyForSuspend(null)}
                style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#fff', color: '#334155', fontWeight: 600, cursor: 'pointer' }}
              >
                Cancel
              </button>

              <button
                onClick={handleToggleAgencySuspension}
                style={{
                  padding: '10px 22px',
                  borderRadius: '8px',
                  border: 'none',
                  background: selectedAgencyForSuspend.status === 'Suspended' ? '#16a34a' : '#dc2626',
                  color: '#fff',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Confirm {selectedAgencyForSuspend.status === 'Suspended' ? 'Unsuspend' : 'Suspend'}
              </button>
            </div>
          </div>
        </div>
      )}


      {/* 7. MODAL: ADD FOCAL PERSON */}
      {isAddFocalModalOpen && (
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
            maxWidth: '520px',
            width: '100%',
            padding: '28px 32px',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.3)',
            border: '1px solid var(--border)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                  Add Country Focal Person ({currentPartner.country})
                </h3>
                <p style={{ margin: 0, fontSize: '0.82rem', color: '#64748b' }}>
                  Register a new designated emergency officer for {currentPartner.country}.
                </p>
              </div>
              <button onClick={() => setIsAddFocalModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}>
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleAddFocalPerson} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Full Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Dr. Emmanuel Okafor"
                  value={newFocalPerson.name}
                  onChange={(e) => setNewFocalPerson({ ...newFocalPerson, name: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem' }}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Role / Designation *</label>
                <input
                  type="text"
                  placeholder="e.g. Lead Hydrological Analyst"
                  value={newFocalPerson.role}
                  onChange={(e) => setNewFocalPerson({ ...newFocalPerson, role: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.86rem' }}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Email *</label>
                  <input
                    type="email"
                    placeholder="officer@agency.gov"
                    value={newFocalPerson.email}
                    onChange={(e) => setNewFocalPerson({ ...newFocalPerson, email: e.target.value })}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}
                    required
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Phone Number</label>
                  <input
                    type="text"
                    placeholder="+234 9 123 4567"
                    value={newFocalPerson.phone}
                    onChange={(e) => setNewFocalPerson({ ...newFocalPerson, phone: e.target.value })}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.84rem' }}
                  />
                </div>
              </div>

              <div style={{ marginTop: '12px', display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => setIsAddFocalModalOpen(false)}
                  style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#fff', color: '#334155', fontWeight: 600, cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ padding: '10px 22px', borderRadius: '8px', border: 'none', background: '#0284c7', color: '#fff', fontWeight: 700, cursor: 'pointer' }}
                >
                  Save Focal Person
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: MODIFY WARNING BEFORE VALIDATION */}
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
                  ⚡ Sub-Agency Request: {editingPendingNotif.agencyName} ({editingPendingNotif.country})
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
