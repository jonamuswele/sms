import React, { useState } from 'react';
import {
  ShieldCheck,
  Crown,
  Server,
  Building2,
  Layers,
  Table as TableIcon,
  Home,
  FileText,
  Upload,
  Bell,
  Users,
  Settings,
  AlertTriangle,
  ChevronDown,
  X,
  Radio,
  Eye,
  Menu,
  Globe,
  Activity,
  CheckCircle2,
  Sparkles,
  Search,
  LayoutGrid,
  UserPlus
} from 'lucide-react';

import {
  INITIAL_USER_ACCOUNTS,
  INITIAL_REPORTS_AND_DATA,
  INITIAL_MESSAGES_AND_REQUESTS,
  INITIAL_REPORT_FORMATS
} from './services/nihsaData';

import NihsaOrgDiagram from './components/NihsaOrgDiagram';
import NihsaDashboard from './components/NihsaDashboard';
import NihsaDepartmentDirectoryPage from './components/NihsaDepartmentDirectoryPage';
import NihsaSubmissionsPage from './components/NihsaSubmissionsPage';
import NihsaNotificationsHub from './components/NihsaNotificationsHub';
import NihsaDataReportsHub from './components/NihsaDataReportsHub';
import NihsaStaffManagementPage from './components/NihsaStaffManagementPage';
import NihsaSettingsPage from './components/NihsaSettingsPage';
import NihsaFormatBuilderPage from './components/NihsaFormatBuilderPage';

export default function App() {
  // Master Synchronized State
  const [users, setUsers] = useState(INITIAL_USER_ACCOUNTS);
  const [reports, setReports] = useState(INITIAL_REPORTS_AND_DATA);
  const [messages, setMessages] = useState(INITIAL_MESSAGES_AND_REQUESTS);
  const [formats, setFormats] = useState(INITIAL_REPORT_FORMATS);

  // Active User Persona (Default: Director General for complete overview)
  const [currentUser, setCurrentUser] = useState(INITIAL_USER_ACCOUNTS[0]);
  const [activeTab, setActiveTab] = useState('home'); // home | summary | depts | reports | formats | submissions | notifications | staff | settings
  const [personaSelectorOpen, setPersonaSelectorOpen] = useState(false);
  const [selectedNodeForDeptPage, setSelectedNodeForDeptPage] = useState(null);

  // Live Toast Notifications
  const [toasts, setToasts] = useState([]);

  const addToast = (toastObj) => {
    const id = `toast-${Date.now()}`;
    setToasts(prev => [...prev, { id, ...toastObj }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 6000);
  };

  const handleAddReport = (newReport) => {
    setReports(prev => [newReport, ...prev]);

    if (newReport.visibility === 'AGENCY_WIDE' ||
       (newReport.visibility === 'DEPT_ONLY' && newReport.departmentId === currentUser.departmentId) ||
       (newReport.visibility === 'SELECTED_DEPTS' && newReport.allowedDepartments.includes(currentUser.departmentId)) ||
       currentUser.role === 'DG' || currentUser.role === 'ITC') {

      addToast({
        type: 'NEW_REPORT',
        title: '📢 New Visible Submission Shared',
        message: `"${newReport.title}" posted under ${newReport.departmentName}.`
      });
    }
  };

  const handleAddFormat = (newFormat) => {
    setFormats(prev => [newFormat, ...prev]);
    addToast({
      type: 'SUCCESS',
      title: 'Report Format Published',
      message: `Format "${newFormat.title}" is now available for all staff.`
    });
  };

  const handleUpdateFormat = (formatId, updatedFields) => {
    setFormats(prev => prev.map(f => f.id === formatId ? { ...f, ...updatedFields } : f));
    addToast({
      type: 'SUCCESS',
      title: 'Format Template Updated',
      message: 'Column changes saved and visible to all staff.'
    });
  };

  const handleUpdateReport = (reportId, updatedFields) => {
    setReports(prev => prev.map(r => r.id === reportId ? { ...r, ...updatedFields } : r));
    addToast({
      type: 'SUCCESS',
      title: 'Report Content Updated',
      message: 'Report changes saved to database.'
    });
  };

  const handleDeleteReport = (reportId) => {
    setReports(prev => prev.filter(r => r.id !== reportId));
    addToast({
      type: 'INFO',
      title: 'Submission Deleted',
      message: 'Submission removed from system registry.'
    });
  };

  const handleSendMessage = (newMsg) => {
    setMessages(prev => [newMsg, ...prev]);
    addToast({
      type: 'MESSAGE',
      title: `💬 New ${newMsg.type}`,
      message: `${newMsg.title} dispatched to ${newMsg.targetName}.`
    });
  };

  const handleSendEmergency = (newEmg) => {
    setMessages(prev => [newEmg, ...prev]);
    addToast({
      type: 'EMERGENCY',
      title: '🚨 EMERGENCY ALERT BROADCAST',
      message: `${newEmg.title} dispatched agency-wide!`
    });
  };

  const handleFulfillRequest = (requestId, reportId) => {
    setMessages(prev => prev.map(m => m.id === requestId ? { ...m, status: 'FULFILLED', fulfilledReportId: reportId } : m));
    addToast({
      type: 'SUCCESS',
      title: 'Data Request Fulfilled',
      message: 'Linked report attached to request.'
    });
  };

  const handleToggleUserStatus = (userId) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const nextStatus = u.status === 'Active' ? 'Suspended' : 'Active';
        addToast({
          type: nextStatus === 'Suspended' ? 'WARNING' : 'SUCCESS',
          title: `Account ${nextStatus}`,
          message: `${u.name} account is now ${nextStatus.toLowerCase()}.`
        });
        return { ...u, status: nextStatus };
      }
      return u;
    }));
  };

  const handleDeleteUser = (userId) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
    addToast({
      type: 'INFO',
      title: 'Account Removed',
      message: 'User account removed from database.'
    });
  };

  const handleAddUser = (newUser) => {
    setUsers(prev => [...prev, newUser]);
    addToast({
      type: 'SUCCESS',
      title: 'Account Registered',
      message: `User account for ${newUser.name} registered.`
    });
  };

  const handleUpdateUser = (userId, updatedFields) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, ...updatedFields } : u));
    addToast({
      type: 'SUCCESS',
      title: 'Credentials Updated',
      message: 'Officer name & password successfully updated.'
    });
  };

  const visibleReports = reports.filter(r => {
    if (currentUser.role === 'DG' || currentUser.role === 'ITC') return true;
    if (r.visibility === 'AGENCY_WIDE') return true;
    if (r.visibility === 'DEPT_ONLY') return r.departmentId === currentUser.departmentId;
    if (r.visibility === 'SELECTED_DEPTS') return r.allowedDepartments && r.allowedDepartments.includes(currentUser.departmentId);
    return false;
  });

  const emergencyAlerts = messages.filter(m => m.type === 'EMERGENCY');

  const handleNavigateToNode = (node) => {
    setSelectedNodeForDeptPage(node);
    setActiveTab('depts');
  };

  const handleNavigateToDeptById = (deptId) => {
    setSelectedNodeForDeptPage({ type: 'DEPT', id: deptId });
    setActiveTab('depts');
  };

  return (
    <div style={{ minHeight: '100vh', background: activeTab === 'home' ? '#ffffff' : '#f0f5ff', color: '#0f172a', fontFamily: 'var(--font-sans)', overflow: activeTab === 'home' ? 'hidden' : 'auto' }}>

      {/* 1. WHITE NON-SCROLLABLE TOP NAVIGATION HEADER */}
      <header style={{
        background: '#ffffff',
        borderBottom: '1px solid #c7d9f5',
        padding: '0 24px',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        boxShadow: '0 4px 15px rgba(15, 23, 42, 0.05)'
      }}>
        <div style={{ maxWidth: '1440px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '70px' }}>

          {/* BRAND LOGO & TITLE */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} onClick={() => setActiveTab('home')}>
            <div style={{
              width: '40px',
              height: '40px',
              background: '#0f172a',
              border: '2px solid #c7d9f5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff'
            }}>
              <ShieldCheck size={24} color="#38bdf8" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a', fontFamily: 'var(--font-serif)', letterSpacing: '0.02em' }}>
                  NIHSA Command System
                </span>
                <span style={{
                  background: '#f0f5ff',
                  color: '#0284c7',
                  border: '1px solid #c7d9f5',
                  padding: '2px 8px',
                  fontSize: '0.65rem',
                  fontWeight: 800
                }}>
                  NIGERIA
                </span>
              </div>
              <p style={{ fontSize: '0.72rem', color: '#64748b', margin: 0 }}>
                Nigeria Hydrological Services Agency • Staff & Report System
              </p>
            </div>
          </div>

          {/* PERSONA ROLE SWITCHER */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setPersonaSelectorOpen(!personaSelectorOpen)}
              style={{
                background: '#f0f5ff',
                border: '1px solid #c7d9f5',
                color: '#0f172a',
                padding: '8px 14px',
                fontSize: '0.78rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <Crown size={15} color="#d97706" />
              <span>Role: <strong style={{ color: '#0284c7' }}>{currentUser.name}</strong> ({currentUser.role})</span>
              <ChevronDown size={14} color="#64748b" />
            </button>

            {personaSelectorOpen && (
              <div style={{
                position: 'absolute',
                right: 0,
                marginTop: '8px',
                width: '320px',
                background: '#ffffff',
                border: '2px solid #0f172a',
                boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                padding: '8px',
                zIndex: 2000
              }}>
                <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#64748b', padding: '6px 10px', textTransform: 'uppercase', borderBottom: '1px solid #c7d9f5' }}>
                  Select Persona (Test Hierarchy Rules)
                </div>
                {users.map(u => (
                  <div
                    key={u.id}
                    onClick={() => {
                      setCurrentUser(u);
                      setPersonaSelectorOpen(false);
                      addToast({
                        type: 'INFO',
                        title: 'Persona Switched',
                        message: `Switched view to ${u.name} (${u.role})`
                      });
                    }}
                    style={{
                      padding: '8px 10px',
                      cursor: 'pointer',
                      background: currentUser.id === u.id ? '#f0f5ff' : 'transparent',
                      borderBottom: '1px solid #f0f5ff',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px'
                    }}
                  >
                    <img src={u.avatar} alt={u.name} style={{ width: '28px', height: '28px', objectFit: 'cover' }} />
                    <div>
                      <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0f172a' }}>
                        {u.name} <span style={{ fontSize: '0.68rem', color: '#0284c7' }}>[{u.role}]</span>
                      </div>
                      <div style={{ fontSize: '0.7rem', color: '#64748b' }}>{u.title}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 2. NON-SCROLLABLE WHITE MENU TABS STRIP */}
        <div style={{
          background: '#ffffff',
          borderTop: '1px solid #c7d9f5',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '4px',
          overflow: 'hidden',
          flexWrap: 'wrap',
          padding: '4px 0'
        }}>
          {[
            { id: 'home', label: 'Home (Hierarchy Diagram)', icon: Home },
            { id: 'summary', label: 'Summary', icon: LayoutGrid },
            { id: 'depts', label: 'Departments', icon: Building2 },
            { id: 'reports', label: 'Reports Hub', icon: FileText },
            { id: 'formats', label: 'Create Report Format', icon: TableIcon },
            { id: 'submissions', label: 'Submit / Append Data', icon: Upload },
            { id: 'notifications', label: 'Notifications', icon: Bell, badge: emergencyAlerts.length },
            ...(currentUser.role === 'DG' || currentUser.role === 'ITC' || currentUser.role === 'DIRECTOR'
              ? [{ id: 'staff', label: 'Staff Admin', icon: Users }]
              : []),
            { id: 'settings', label: 'Settings', icon: Settings }
          ].map(tab => {
            const IconComp = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  background: isActive ? '#f0f5ff' : 'transparent',
                  color: isActive ? '#0284c7' : '#334155',
                  border: 'none',
                  borderBottom: isActive ? '3px solid #0284c7' : '3px solid transparent',
                  padding: '10px 14px',
                  fontSize: '0.76rem',
                  fontWeight: isActive ? 800 : 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.15s ease',
                  textTransform: 'uppercase',
                  letterSpacing: '0.03em',
                  fontFamily: 'var(--font-sans)'
                }}
              >
                <IconComp size={14} color={isActive ? '#0284c7' : '#64748b'} />
                <span>{tab.label}</span>
                {tab.badge > 0 && (
                  <span style={{ background: '#dc2626', color: '#fff', fontSize: '0.62rem', padding: '1px 5px', fontWeight: 900 }}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </header>

      {/* 3. MAIN CONTENT AREA */}
      <main style={{
        width: '100%',
        maxWidth: activeTab === 'home' ? '100%' : '1440px',
        margin: '0 auto',
        padding: activeTab === 'home' ? '0' : '24px',
        background: activeTab === 'home' ? '#ffffff' : '#f0f5ff',
        height: activeTab === 'home' ? 'calc(100vh - 110px)' : 'auto',
        minHeight: activeTab === 'home' ? 'calc(100vh - 110px)' : 'calc(100vh - 140px)',
        overflow: activeTab === 'home' ? 'hidden' : 'visible',
        boxSizing: 'border-box'
      }}>
        {/* HOME TAB */}
        {activeTab === 'home' && (
          <div style={{ width: '100%', height: '100%', background: '#ffffff', overflow: 'hidden' }}>
            <NihsaOrgDiagram
              currentUser={currentUser}
              reports={visibleReports}
              messages={messages}
              onNavigateToNode={handleNavigateToNode}
              isFullCanvas={true}
            />
          </div>
        )}

        {/* SUMMARY TAB */}
        {activeTab === 'summary' && (
          <NihsaDashboard
            currentUser={currentUser}
            reports={reports}
            messages={messages}
            onNavigateToSubmissions={() => setActiveTab('submissions')}
            onNavigateToNotifications={() => setActiveTab('notifications')}
            onNavigateToDepartment={handleNavigateToDeptById}
            onFulfillRequest={handleFulfillRequest}
          />
        )}

        {/* DEPARTMENTS TAB */}
        {activeTab === 'depts' && (
          <NihsaDepartmentDirectoryPage
            currentUser={currentUser}
            reports={reports}
            users={users}
            onAddUser={handleAddUser}
            onSendMessage={handleSendMessage}
            onSendEmergency={handleSendEmergency}
            selectedNodeFromHome={selectedNodeForDeptPage}
          />
        )}

        {/* REPORTS HUB TAB */}
        {activeTab === 'reports' && (
          <NihsaDataReportsHub
            currentUser={currentUser}
            reports={reports}
            messages={messages}
            onUpdateReport={handleUpdateReport}
            onDeleteReport={handleDeleteReport}
            onAddReport={handleAddReport}
          />
        )}

        {/* CREATE REPORT FORMAT / TEMPLATE TAB */}
        {activeTab === 'formats' && (
          <NihsaFormatBuilderPage
            currentUser={currentUser}
            formats={formats}
            onAddFormat={handleAddFormat}
            onUpdateFormat={handleUpdateFormat}
          />
        )}

        {/* SUBMISSIONS TAB */}
        {activeTab === 'submissions' && (
          <NihsaSubmissionsPage
            currentUser={currentUser}
            reports={reports}
            formats={formats}
            onAddReport={handleAddReport}
            onUpdateReport={handleUpdateReport}
            pendingRequests={messages.filter(m => m.type === 'REQUEST' && m.status === 'PENDING')}
            onFulfillRequest={handleFulfillRequest}
          />
        )}

        {/* NOTIFICATIONS TAB */}
        {activeTab === 'notifications' && (
          <NihsaNotificationsHub
            currentUser={currentUser}
            messages={messages}
            reports={reports}
            formats={formats}
            onSendMessage={handleSendMessage}
            onSendEmergency={handleSendEmergency}
            onAddReport={handleAddReport}
            onNavigateToSubmissions={() => setActiveTab('submissions')}
          />
        )}

        {/* STAFF ADMIN TAB */}
        {activeTab === 'staff' && (
          <NihsaStaffManagementPage
            currentUser={currentUser}
            users={users}
            onToggleUserStatus={handleToggleUserStatus}
            onDeleteUser={handleDeleteUser}
            onAddUser={handleAddUser}
            onUpdateUser={handleUpdateUser}
          />
        )}

        {/* SETTINGS TAB */}
        {activeTab === 'settings' && (
          <NihsaSettingsPage currentUser={currentUser} />
        )}
      </main>

      {/* FLOATING TOAST FEED */}
      <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 9999, display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '360px', width: '100%' }}>
        {toasts.map(toast => (
          <div
            key={toast.id}
            style={{
              background: toast.type === 'EMERGENCY' ? '#dc2626' : '#0f172a',
              border: '1px solid #c7d9f5',
              padding: '12px 16px',
              color: '#ffffff',
              boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: '12px'
            }}
          >
            <div>
              <div style={{ fontSize: '0.8rem', fontWeight: 800 }}>{toast.title}</div>
              <div style={{ fontSize: '0.75rem', color: '#cbd5e1', marginTop: '2px' }}>{toast.message}</div>
            </div>
            <button
              onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
              style={{ background: 'none', border: 'none', color: '#ffffff', cursor: 'pointer' }}
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}
