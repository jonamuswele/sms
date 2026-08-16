import React, { useState } from 'react';
import {
  Bell,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  Lock,
  Globe,
  Filter,
  ShieldAlert,
  Building2,
  FileCheck,
  Send,
  SlidersHorizontal,
  Info,
  Check,
  Radio
} from 'lucide-react';
import { ECOWAS_COUNTRIES } from '../services/ecowasData';

export default function NotificationsPage() {
  // Initial rich state for agency approval requests & warnings visibility
  const [notifications, setNotifications] = useState([
    {
      id: 'notif-101',
      agencyName: 'NEMA Nigeria',
      country: 'Nigeria',
      countryFlag: '🇳🇬',
      type: 'Warning Approval Request',
      category: 'warning',
      title: 'Flash Flood Red Alert — Benue & Niger River Confluence Overflow',
      details: 'NEMA EOC is requesting regional approval to publish a Level-4 Red Alert across the Niger-Benue basin.',
      timestamp: '12 mins ago',
      status: 'Pending Approval',
      visibility: 'All Countries', // 'All Countries' or 'Reporting Country Only'
      priority: 'Critical',
      submittedBy: 'Engr. Mustapha Ahmed (NEMA Director General)',
      code: 'WARN-2026-BNE-09'
    },
    {
      id: 'notif-102',
      agencyName: 'DGPC Senegal',
      country: 'Senegal',
      countryFlag: '🇸🇳',
      type: 'Field Incident Report',
      category: 'report',
      title: 'Saint-Louis Coastal Surge & Urban Inundation Assessment',
      details: 'DGPC Senegal has submitted an urgent situational report regarding storm surges along the Saint-Louis coast.',
      timestamp: '35 mins ago',
      status: 'Pending Approval',
      visibility: 'Reporting Country Only',
      priority: 'High',
      submittedBy: 'Col. Abdoulaye Ndiaye (DGPC Operations Command)',
      code: 'REP-2026-SEN-04'
    },
    {
      id: 'notif-103',
      agencyName: 'NIHSA (Nigeria Hydrological Services Agency)',
      country: 'Nigeria',
      countryFlag: '🇳🇬',
      type: 'Telemetry Stream Approval',
      category: 'telemetry',
      title: 'Lokoja River Gauge Automated Telemetry Stream Ingest',
      details: 'NIHSA has calibrated 4 automated river level sensors and requests ECOWAS EOC clearance to connect stream feed.',
      timestamp: '1 hour ago',
      status: 'Pending Approval',
      visibility: 'All Countries',
      priority: 'Medium',
      submittedBy: 'Dr. Umar Magashi (Head of Hydrology NIHSA)',
      code: 'TEL-2026-LKJ-12'
    },
    {
      id: 'notif-104',
      agencyName: 'NADMO Ghana',
      country: 'Ghana',
      countryFlag: '🇬🇭',
      type: 'Warning Approval Request',
      category: 'warning',
      title: 'White Volta Basin Bagré Dam Spillway Release Advisory',
      details: 'NADMO requests publication of Yellow Advisory for communities downstream of the Bagré Dam discharge spillway.',
      timestamp: '2 hours ago',
      status: 'Approved',
      visibility: 'All Countries',
      priority: 'High',
      submittedBy: 'Eric Nana Agyemang-Prempeh (NADMO Director)',
      code: 'WARN-2026-GHA-02',
      approvedAt: 'Today at 13:15 UTC',
      approvedBy: 'ECOWAS Regional Duty Officer'
    },
    {
      id: 'notif-105',
      agencyName: 'ANACIM (Senegal Meteorology)',
      country: 'Senegal',
      countryFlag: '🇸🇳',
      type: 'Forecast Model Release',
      category: 'forecast',
      title: '72-Hour Sahel Transhumance Drought Anomaly Projection',
      details: 'ANACIM model output indicates high probability dry-spell anomalies across northern pastoral corridors.',
      timestamp: '3 hours ago',
      status: 'Approved',
      visibility: 'Reporting Country Only',
      priority: 'Medium',
      submittedBy: 'Dr. Ousmane Ndiaye (ANACIM Chief Scientist)',
      code: 'FOR-2026-SAH-08',
      approvedAt: 'Today at 11:40 UTC',
      approvedBy: 'ECOWAS DRR Desk'
    },
    {
      id: 'notif-106',
      agencyName: 'CONASUR Burkina Faso',
      country: 'Burkina Faso',
      countryFlag: '🇧🇫',
      type: 'Field Incident Report',
      category: 'report',
      title: 'Mouhoun River Inundation & Displaced Population Metrics',
      details: 'Field report verifying 12,400 IDPs in need of emergency shelter kits following torrential rains.',
      timestamp: '5 hours ago',
      status: 'Pending Approval',
      visibility: 'All Countries',
      priority: 'Critical',
      submittedBy: 'M. Harouna Traoré (CONASUR Focal Officer)',
      code: 'REP-2026-BKF-15'
    }
  ]);

  const [activeFilter, setActiveFilter] = useState('All'); // 'All', 'Pending Approval', 'Approved', 'warning', 'report'
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountryFilter, setSelectedCountryFilter] = useState('All');

  // Handle Approval Action
  const handleApprove = (id) => {
    setNotifications(prev =>
      prev.map(item => {
        if (item.id === id) {
          return {
            ...item,
            status: 'Approved',
            approvedAt: 'Just now',
            approvedBy: 'ECOWAS Regional Command Officer'
          };
        }
        return item;
      })
    );
  };

  // Handle Reject Action
  const handleReject = (id) => {
    setNotifications(prev =>
      prev.map(item => {
        if (item.id === id) {
          return {
            ...item,
            status: 'Rejected',
            approvedAt: 'Just now',
            approvedBy: 'ECOWAS Regional Command Officer'
          };
        }
        return item;
      })
    );
  };

  // Handle Visibility Change
  const handleVisibilityChange = (id, newVisibility) => {
    setNotifications(prev =>
      prev.map(item => {
        if (item.id === id) {
          return {
            ...item,
            visibility: newVisibility
          };
        }
        return item;
      })
    );
  };

  // Filtered Notifications
  const filteredNotifications = notifications.filter(item => {
    const matchesFilter =
      activeFilter === 'All'
        ? true
        : activeFilter === 'Pending Approval'
        ? item.status === 'Pending Approval'
        : activeFilter === 'Approved'
        ? item.status === 'Approved'
        : item.category === activeFilter;

    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.agencyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.code.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCountry =
      selectedCountryFilter === 'All' || item.country === selectedCountryFilter;

    return matchesFilter && matchesSearch && matchesCountry;
  });

  const pendingCount = notifications.filter(n => n.status === 'Pending Approval').length;
  const approvedCount = notifications.filter(n => n.status === 'Approved').length;
  const regionalPublicCount = notifications.filter(n => n.visibility === 'All Countries').length;

  return (
    <div style={{ padding: '30px 6%', maxWidth: '1440px', margin: '0 auto', color: 'var(--text-title)', background: '#f0f5ff', minHeight: 'calc(100vh - 76px)' }}>
      
      {/* 1. HERO TITLE BANNER */}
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
            <Bell size={28} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#38bdf8', fontWeight: 700 }}>
              ECOWAS E-MHEWS Command & Control
            </div>
            <h1 style={{ margin: '2px 0 0 0', fontSize: '1.6rem', color: '#ffffff', fontWeight: 600 }}>
              Agency Approvals & Notification Clearance Portal
            </h1>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button
            onClick={() => {
              setNotifications(prev =>
                prev.map(n => ({ ...n, status: 'Approved', approvedAt: 'Just now', approvedBy: 'ECOWAS Command Officer' }))
              );
            }}
            style={{
              background: '#38bdf8',
              color: '#0f172a',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '0px',
              fontWeight: 700,
              fontSize: '0.85rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <CheckCircle2 size={16} /> Approve All Pending ({pendingCount})
          </button>
        </div>
      </div>

      {/* 2. STATS KPI BAR */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '28px' }}>
        
        <div style={{ background: '#ffffff', borderRadius: '0px', border: '1px solid #c7d9f5', overflow: 'hidden', boxShadow: '0 4px 15px rgba(15,23,42,0.04)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0f172a', padding: '12px 16px' }}>
            <span style={{ fontSize: '0.85rem', color: '#ffffff', fontWeight: 600 }}>Pending Approvals</span>
            <div style={{ background: 'rgba(234, 88, 12, 0.35)', color: '#fb923c', padding: '6px 10px', fontSize: '0.75rem', fontWeight: 700 }}>
              ACTION NEEDED
            </div>
          </div>
          <div style={{ padding: '16px 16px 14px' }}>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: '#ea580c', marginBottom: '4px' }}>
              {pendingCount}
            </div>
            <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
              Agencies awaiting regional publication clearance
            </div>
          </div>
        </div>

        <div style={{ background: '#ffffff', borderRadius: '0px', border: '1px solid #c7d9f5', overflow: 'hidden', boxShadow: '0 4px 15px rgba(15,23,42,0.04)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0f172a', padding: '12px 16px' }}>
            <span style={{ fontSize: '0.85rem', color: '#ffffff', fontWeight: 600 }}>Approved & Active</span>
            <div style={{ background: 'rgba(22, 163, 74, 0.35)', color: '#4ade80', padding: '6px 10px', fontSize: '0.75rem', fontWeight: 700 }}>
              VERIFIED
            </div>
          </div>
          <div style={{ padding: '16px 16px 14px' }}>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: '#16a34a', marginBottom: '4px' }}>
              {approvedCount}
            </div>
            <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
              Live alerts broadcast across West Africa
            </div>
          </div>
        </div>

        <div style={{ background: '#ffffff', borderRadius: '0px', border: '1px solid #c7d9f5', overflow: 'hidden', boxShadow: '0 4px 15px rgba(15,23,42,0.04)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0f172a', padding: '12px 16px' }}>
            <span style={{ fontSize: '0.85rem', color: '#ffffff', fontWeight: 600 }}>Regional Public Visibility</span>
            <div style={{ background: 'rgba(56, 189, 248, 0.25)', color: '#38bdf8', padding: '6px 10px', fontSize: '0.75rem', fontWeight: 700 }}>
              GLOBAL 15 STATES
            </div>
          </div>
          <div style={{ padding: '16px 16px 14px' }}>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: '#0f172a', marginBottom: '4px' }}>
              {regionalPublicCount}
            </div>
            <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
              Reports visible to all 15 Member State EOCs
            </div>
          </div>
        </div>

      </div>

      {/* 3. FILTER & SEARCH BAR */}
      <div style={{
        background: '#ffffff',
        borderRadius: '0px',
        padding: '16px 20px',
        marginBottom: '28px',
        border: '1px solid #c7d9f5',
        boxShadow: '0 4px 15px rgba(15,23,42,0.04)',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '14px',
        alignItems: 'center',
        justify: 'space-between'
      }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-title)', display: 'flex', alignItems: 'center', gap: '6px', marginRight: '6px' }}>
            <Filter size={16} /> Status Filter:
          </span>
          {['All', 'Pending Approval', 'Approved', 'warning', 'report'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              style={{
                padding: '6px 14px',
                borderRadius: '0px',
                border: activeFilter === tab ? '1px solid #0f172a' : '1px solid #c7d9f5',
                background: activeFilter === tab ? '#0f172a' : '#f0f5ff',
                color: activeFilter === tab ? '#ffffff' : '#475569',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
                textTransform: tab === 'warning' ? 'capitalize' : tab === 'report' ? 'capitalize' : 'none'
              }}
            >
              {tab === 'warning' ? 'Warnings Only' : tab === 'report' ? 'Field Reports Only' : tab}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <input
            type="text"
            placeholder="Search notification or code..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ padding: '7px 12px', borderRadius: '0px', border: '1px solid #c7d9f5', fontSize: '0.85rem', background: '#f0f5ff', minWidth: '200px' }}
          />

          <select
            value={selectedCountryFilter}
            onChange={(e) => setSelectedCountryFilter(e.target.value)}
            style={{ padding: '7px 12px', borderRadius: '0px', border: '1px solid #c7d9f5', fontSize: '0.85rem', background: '#f0f5ff' }}
          >
            <option value="All">All 15 Countries</option>
            {ECOWAS_COUNTRIES.map(c => (
              <option key={c.id} value={c.name}>{c.flag} {c.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* 4. NOTIFICATION CARDS LIST */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {filteredNotifications.length === 0 ? (
          <div style={{ background: '#ffffff', padding: '50px', textAlign: 'center', color: '#94a3b8', border: '1px solid #c7d9f5' }}>
            No notifications match your current filter settings.
          </div>
        ) : (
          filteredNotifications.map(item => {
            const isPending = item.status === 'Pending Approval';
            const isApproved = item.status === 'Approved';
            const isRejected = item.status === 'Rejected';
            const isPublic = item.visibility === 'All Countries';

            return (
              <div
                key={item.id}
                style={{
                  background: '#ffffff',
                  borderRadius: '0px',
                  border: `1px solid ${isPending ? '#ea580c' : '#c7d9f5'}`,
                  borderLeft: `6px solid ${isPending ? '#ea580c' : isApproved ? '#16a34a' : '#dc2626'}`,
                  boxShadow: '0 4px 15px rgba(15,23,42,0.04)',
                  overflow: 'hidden'
                }}
              >
                {/* Header Bar */}
                <div style={{
                  background: '#0f172a',
                  padding: '12px 20px',
                  display: 'flex',
                  justify: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '12px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '1.2rem' }}>{item.countryFlag}</span>
                    <span style={{ color: '#ffffff', fontWeight: 700, fontSize: '0.92rem' }}>
                      {item.agencyName} ({item.country})
                    </span>
                    <span style={{
                      background: 'rgba(255,255,255,0.15)',
                      color: '#38bdf8',
                      fontSize: '0.72rem',
                      padding: '2px 8px',
                      borderRadius: '0px',
                      fontWeight: 600
                    }}>
                      {item.type}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {/* Status Badge */}
                    <span style={{
                      background: isPending ? '#ea580c' : isApproved ? '#16a34a' : '#dc2626',
                      color: '#ffffff',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      padding: '4px 12px',
                      borderRadius: '0px',
                      textTransform: 'uppercase',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      {isPending && <Clock size={13} />}
                      {isApproved && <Check size={13} />}
                      {isRejected && <XCircle size={13} />}
                      {item.status}
                    </span>

                    <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                      Code: <strong>{item.code}</strong>
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div style={{ padding: '20px' }}>
                  <h3 style={{ margin: '0 0 8px 0', fontSize: '1.15rem', color: 'var(--text-title)', fontWeight: 600 }}>
                    {item.title}
                  </h3>

                  <p style={{ margin: '0 0 16px 0', fontSize: '0.88rem', color: 'var(--text-body)', lineHeight: 1.5 }}>
                    {item.details}
                  </p>

                  <div style={{ fontSize: '0.8rem', color: '#64748b', display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '18px' }}>
                    <span>Submitted by: <strong style={{ color: '#0f172a' }}>{item.submittedBy}</strong></span>
                    <span>Received: <strong>{item.timestamp}</strong></span>
                    {item.approvedAt && (
                      <span style={{ color: '#16a34a', fontWeight: 600 }}>
                        Approved: {item.approvedAt} ({item.approvedBy})
                      </span>
                    )}
                  </div>

                  {/* VISIBILITY CONTROL & APPROVAL ACTIONS ROW */}
                  <div style={{
                    background: '#f0f5ff',
                    border: '1px solid #c7d9f5',
                    padding: '14px 18px',
                    display: 'flex',
                    justify: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '16px'
                  }}>
                    {/* Visibility Setting Control */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        {isPublic ? <Globe size={16} color="#0284c7" /> : <Lock size={16} color="#ea580c" />}
                        Report Visibility:
                      </span>

                      <select
                        value={item.visibility}
                        onChange={(e) => handleVisibilityChange(item.id, e.target.value)}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '0px',
                          border: isPublic ? '1px solid #0284c7' : '1px solid #ea580c',
                          background: '#ffffff',
                          fontSize: '0.82rem',
                          fontWeight: 600,
                          color: isPublic ? '#0284c7' : '#ea580c',
                          cursor: 'pointer'
                        }}
                      >
                        <option value="All Countries">🌐 All Countries (Regional Public - 15 Member States)</option>
                        <option value="Reporting Country Only">🔒 Reporting Country Only (Restricted to {item.country} EOC)</option>
                      </select>
                    </div>

                    {/* Action Buttons */}
                    <div style={{ display: 'flex', gap: '10px' }}>
                      {isPending ? (
                        <>
                          <button
                            onClick={() => handleReject(item.id)}
                            style={{
                              background: '#ffffff',
                              color: '#dc2626',
                              border: '1px solid #dc2626',
                              padding: '8px 16px',
                              borderRadius: '0px',
                              fontWeight: 600,
                              fontSize: '0.82rem',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px'
                            }}
                          >
                            <XCircle size={15} /> Reject Request
                          </button>

                          <button
                            onClick={() => handleApprove(item.id)}
                            style={{
                              background: '#16a34a',
                              color: '#ffffff',
                              border: 'none',
                              padding: '8px 18px',
                              borderRadius: '0px',
                              fontWeight: 700,
                              fontSize: '0.82rem',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px',
                              boxShadow: '0 4px 12px rgba(22, 163, 74, 0.25)'
                            }}
                          >
                            <CheckCircle2 size={16} /> Approve &amp; Publish Alert
                          </button>
                        </>
                      ) : (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', fontWeight: 600, color: isApproved ? '#16a34a' : '#dc2626' }}>
                          {isApproved ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                          <span>{isApproved ? 'Status: Approved & Published' : 'Status: Rejected'}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
