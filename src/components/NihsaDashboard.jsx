import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  FileText,
  MessageSquare,
  Eye,
  ShieldCheck,
  Building2,
  Layers,
  ChevronRight,
  Bell,
  PlusCircle,
  FileQuestion,
  Sparkles,
  Inbox,
  X,
  Send,
  Paperclip,
  CheckSquare,
  Square,
  Upload,
  ArrowLeft
} from 'lucide-react';
import { NIHSA_DEPARTMENTS } from '../services/nihsaData';

export default function NihsaDashboard({
  currentUser,
  reports,
  messages,
  onNavigateToSubmissions,
  onNavigateToNotifications,
  onNavigateToDepartment,
  onFulfillRequest
}) {
  const [selectedFeedItem, setSelectedFeedItem] = useState(null);

  // Two-Stage Reply Flow: isReplying = false (Inspect) | true (Compose Reply)
  const [isReplying, setIsReplying] = useState(false);
  const [replyType, setReplyType] = useState('MESSAGE'); // MESSAGE | REPORT | DATA
  const [replyText, setReplyText] = useState('');
  const [replyTitle, setReplyTitle] = useState('');
  const [attachedFileName, setAttachedFileName] = useState('');
  const [replyVisibility, setReplyVisibility] = useState('AGENCY_WIDE'); // AGENCY_WIDE | DEPT_ONLY | SELECTED_DEPTS
  const [selectedAllowedDepts, setSelectedAllowedDepts] = useState(['HGIS', 'ENG']);

  const isReportVisible = (report) => {
    if (!currentUser) return true;
    if (currentUser.role === 'DG' || currentUser.role === 'ITC') return true;
    if (report.visibility === 'AGENCY_WIDE') return true;
    if (report.visibility === 'DEPT_ONLY') return report.departmentId === currentUser.departmentId;
    if (report.visibility === 'SELECTED_DEPTS') {
      return report.allowedDepartments && report.allowedDepartments.includes(currentUser.departmentId);
    }
    return false;
  };

  const unreadMessages = messages.filter(m => {
    if (m.status !== 'UNREAD') return false;
    if (currentUser.role === 'DG' || currentUser.role === 'ITC') return true;
    if (!m.allowedDepartments || m.allowedDepartments.length === 0) return true;
    return m.allowedDepartments.includes(currentUser.departmentId) || m.allowedDepartments.includes(currentUser.departmentCode);
  });

  const visibleReports = reports.filter(isReportVisible);
  const emergencyAlerts = messages.filter(m => m.type === 'EMERGENCY');
  const directMessages = messages.filter(m => m.type === 'MESSAGE');
  const dataRequests = messages.filter(m => m.type === 'REQUEST');

  const unreadFeed = [
    ...unreadMessages.map(m => ({ id: m.id, type: 'MESSAGE', title: m.title, category: m.type, source: m.senderDept, timestamp: m.timestamp, details: m.details, senderName: m.senderName, senderRole: m.senderRole })),
    ...visibleReports.slice(0, 5).map(r => ({ id: r.id, type: 'REPORT', title: r.title, category: r.category, source: r.departmentName, timestamp: r.timestamp, details: r.content, authorName: r.authorName, authorRole: r.authorRole }))
  ];

  const getDeptUnreadCounts = (deptCode) => {
    const deptMsgs = unreadMessages.filter(m => m.recipientDept === deptCode || m.senderDept.includes(deptCode));
    return {
      green: deptMsgs.filter(m => m.type === 'MESSAGE').length,
      amber: deptMsgs.filter(m => m.type === 'REQUEST').length,
      red: deptMsgs.filter(m => m.type === 'EMERGENCY').length
    };
  };

  const toggleAllowedDept = (code) => {
    if (selectedAllowedDepts.includes(code)) {
      setSelectedAllowedDepts(selectedAllowedDepts.filter(c => c !== code));
    } else {
      setSelectedAllowedDepts([...selectedAllowedDepts, code]);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) setAttachedFileName(file.name);
  };

  const handleSendInstantReply = (e) => {
    e.preventDefault();
    if (!replyText) return;

    alert(`Response (${replyType}) dispatched successfully! Visibility set to ${replyVisibility}.`);
    setSelectedFeedItem(null);
    setIsReplying(false);
    setReplyText('');
    setReplyTitle('');
    setAttachedFileName('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* 1. HERO HEADER STRIP */}
      <div style={{
        background: '#ffffff',
        border: '1px solid #c7d9f5',
        padding: '20px 24px',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span style={{ background: '#f0f5ff', color: '#0284c7', border: '1px solid #c7d9f5', padding: '2px 8px', fontSize: '0.65rem', fontWeight: 800 }}>
              SUMMARY DASHBOARD
            </span>
            <span style={{ background: '#f0f5ff', color: '#d97706', border: '1px solid #c7d9f5', padding: '2px 8px', fontSize: '0.65rem', fontWeight: 800 }}>
              Active Role: {currentUser.name} ({currentUser.role})
            </span>
          </div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', fontFamily: 'var(--font-serif)' }}>
            Nigeria Hydrological Services Agency Summary
          </h1>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={onNavigateToSubmissions}
            style={{ background: '#0f172a', color: '#fff', border: 'none', padding: '8px 16px', fontSize: '0.78rem', fontWeight: 800, cursor: 'pointer' }}
          >
            + Submit Data
          </button>
          <button
            onClick={onNavigateToNotifications}
            style={{ background: '#f0f5ff', color: '#0f172a', border: '1px solid #c7d9f5', padding: '8px 16px', fontSize: '0.78rem', fontWeight: 800, cursor: 'pointer' }}
          >
            Inbox ({unreadMessages.length} Unread)
          </button>
        </div>
      </div>

      {/* 2. SUMMARY AGENCY METRICS CARDS BAR */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
        <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>Visible Submissions</span>
            <FileText size={18} color="#0284c7" />
          </div>
          <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0f172a', marginTop: '6px', fontFamily: 'monospace' }}>{visibleReports.length}</div>
          <div style={{ fontSize: '0.68rem', color: '#0284c7', marginTop: '2px' }}>Role Scope: {currentUser.role}</div>
        </div>

        <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>Direct Messages</span>
            <MessageSquare size={18} color="#16a34a" />
          </div>
          <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0f172a', marginTop: '6px', fontFamily: 'monospace' }}>{directMessages.length}</div>
          <div style={{ fontSize: '0.68rem', color: '#16a34a', marginTop: '2px' }}>🟢 Green Notification Channel</div>
        </div>

        <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>Data Requests</span>
            <FileQuestion size={18} color="#d97706" />
          </div>
          <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0f172a', marginTop: '6px', fontFamily: 'monospace' }}>{dataRequests.length}</div>
          <div style={{ fontSize: '0.68rem', color: '#d97706', marginTop: '2px' }}>🟠 Amber Notification Channel</div>
        </div>

        <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>Emergency Dispatches</span>
            <AlertTriangle size={18} color="#dc2626" />
          </div>
          <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0f172a', marginTop: '6px', fontFamily: 'monospace' }}>{emergencyAlerts.length}</div>
          <div style={{ fontSize: '0.68rem', color: '#dc2626', marginTop: '2px' }}>🔴 Red Notification Channel</div>
        </div>
      </div>

      {/* 3. UNREAD MESSAGES & REPORTS SCROLLING BAR CARD */}
      <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Inbox size={18} color="#0284c7" /> Unread Messages & Submissions Feed (Click item to inspect)
          </h2>
          <span style={{ fontSize: '0.72rem', color: '#64748b' }}>Scroll horizontally to inspect recent items &gt;</span>
        </div>

        {/* HORIZONTAL SCROLLING BAR */}
        <div style={{
          display: 'flex',
          gap: '16px',
          overflowX: 'auto',
          paddingBottom: '12px',
          scrollbarWidth: 'thin'
        }}>
          {unreadFeed.length > 0 ? (
            unreadFeed.map(item => (
              <div
                key={item.id}
                onClick={() => { setSelectedFeedItem(item); setIsReplying(false); }}
                style={{
                  minWidth: '280px',
                  maxWidth: '320px',
                  background: item.type === 'MESSAGE' ? '#f0f9ff' : '#f8fafc',
                  border: item.type === 'MESSAGE' ? '1.5px solid #0284c7' : '1px solid #cbd5e1',
                  padding: '14px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  flexShrink: 0
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{
                    background: item.category === 'EMERGENCY' ? '#dc2626' : item.category === 'REQUEST' ? '#d97706' : '#16a34a',
                    color: '#ffffff',
                    padding: '2px 6px',
                    fontSize: '0.62rem',
                    fontWeight: 900
                  }}>
                    {item.category}
                  </span>
                  <span style={{ fontSize: '0.68rem', color: '#64748b', fontFamily: 'monospace' }}>{item.timestamp}</span>
                </div>

                <h4 style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0f172a', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {item.title}
                </h4>
                <p style={{ fontSize: '0.75rem', color: '#475569', margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {item.details}
                </p>

                <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '6px', fontSize: '0.68rem', color: '#64748b' }}>
                  Source: <strong>{item.source}</strong>
                </div>
              </div>
            ))
          ) : (
            <div style={{ fontSize: '0.8rem', color: '#94a3b8', padding: '12px' }}>All messages & reports have been read.</div>
          )}
        </div>
      </div>

      {/* TWO-STAGE MODAL DIALOG (STAGE 1: INSPECT MESSAGE | STAGE 2: FULL-SCREEN REPLY COMPOSER) */}
      {selectedFeedItem && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(15, 23, 42, 0.75)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          
          {/* STAGE 1: INSPECT MESSAGE DETAILS */}
          {!isReplying ? (
            <div style={{ background: '#ffffff', border: '2px solid #0f172a', maxWidth: '640px', width: '100%', padding: '24px', boxShadow: '0 20px 50px rgba(0,0,0,0.3)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ borderBottom: '1px solid #c7d9f5', paddingBottom: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ background: '#0284c7', color: '#fff', padding: '2px 8px', fontSize: '0.7rem', fontWeight: 900 }}>{selectedFeedItem.category}</span>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0f172a' }}>{selectedFeedItem.title}</h3>
                </div>
                <button onClick={() => setSelectedFeedItem(null)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}><X size={20} /></button>
              </div>

              <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                From: <strong>{selectedFeedItem.senderName || selectedFeedItem.authorName || selectedFeedItem.source}</strong> ({selectedFeedItem.senderRole || 'Staff'}) • {selectedFeedItem.timestamp}
              </div>

              <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', padding: '18px', fontSize: '0.88rem', color: '#0f172a', lineHeight: '1.6', borderRadius: '6px' }}>
                {selectedFeedItem.details}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', borderTop: '1px solid #c7d9f5', paddingTop: '14px' }}>
                <button onClick={() => setSelectedFeedItem(null)} style={{ background: '#f0f5ff', padding: '8px 16px', border: '1px solid #c7d9f5', cursor: 'pointer', fontSize: '0.8rem' }}>Close</button>
                <button onClick={() => setIsReplying(true)} style={{ background: '#0f172a', color: '#fff', padding: '8px 20px', border: 'none', fontWeight: 800, cursor: 'pointer', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Send size={15} color="#38bdf8" /> Reply to Message / Fulfill Request
                </button>
              </div>
            </div>
          ) : (

            /* STAGE 2: FULL-SCREEN REPLY COMPOSER */
            <form onSubmit={handleSendInstantReply} style={{ background: '#ffffff', border: '2px solid #0f172a', maxWidth: '720px', width: '100%', padding: '24px', boxShadow: '0 20px 50px rgba(0,0,0,0.3)', display: 'flex', flexDirection: 'column', gap: '14px', maxHeight: '92vh', overflowY: 'auto' }}>
              <div style={{ borderBottom: '1px solid #c7d9f5', paddingBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button type="button" onClick={() => setIsReplying(false)} style={{ background: '#f0f5ff', border: '1px solid #c7d9f5', color: '#0f172a', padding: '4px 10px', fontSize: '0.75rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <ArrowLeft size={14} /> Back to Message
                </button>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>Compose Reply & Data Dispatch</h3>
                <button type="button" onClick={() => setSelectedFeedItem(null)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}><X size={20} /></button>
              </div>

              {/* VISIBLE REFERENCE STRIP SHOWING TITLE AND DESCRIPTION */}
              <div style={{ background: '#f0f9ff', border: '1px solid #bae6fd', padding: '12px 14px', borderRadius: '6px', fontSize: '0.8rem' }}>
                <div style={{ fontWeight: 800, color: '#0284c7', marginBottom: '2px' }}>
                  Responding to: {selectedFeedItem.title}
                </div>
                <div style={{ color: '#475569', fontSize: '0.75rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  "{selectedFeedItem.details}"
                </div>
              </div>

              {/* CHOOSE RESPONSE TYPE */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0f172a' }}>Choose What to Send in Response:</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type="button"
                    onClick={() => setReplyType('MESSAGE')}
                    style={{ flex: 1, padding: '6px', fontSize: '0.72rem', fontWeight: 800, background: replyType === 'MESSAGE' ? '#0f172a' : '#f0f5ff', color: replyType === 'MESSAGE' ? '#fff' : '#334155', border: '1px solid #c7d9f5', cursor: 'pointer' }}
                  >
                    💬 Plain Message
                  </button>
                  <button
                    type="button"
                    onClick={() => setReplyType('REPORT')}
                    style={{ flex: 1, padding: '6px', fontSize: '0.72rem', fontWeight: 800, background: replyType === 'REPORT' ? '#0284c7' : '#f0f5ff', color: replyType === 'REPORT' ? '#fff' : '#334155', border: '1px solid #c7d9f5', cursor: 'pointer' }}
                  >
                    📄 Official Report
                  </button>
                  <button
                    type="button"
                    onClick={() => setReplyType('DATA')}
                    style={{ flex: 1, padding: '6px', fontSize: '0.72rem', fontWeight: 800, background: replyType === 'DATA' ? '#d97706' : '#f0f5ff', color: replyType === 'DATA' ? '#fff' : '#334155', border: '1px solid #c7d9f5', cursor: 'pointer' }}
                  >
                    📊 Hydrological Data
                  </button>
                </div>
              </div>

              {(replyType === 'REPORT' || replyType === 'DATA') && (
                <input
                  type="text"
                  placeholder={replyType === 'REPORT' ? 'Report Title' : 'Data Submission Title'}
                  value={replyTitle}
                  onChange={e => setReplyTitle(e.target.value)}
                  required
                  style={{ padding: '8px', fontSize: '0.8rem', border: '1px solid #c7d9f5' }}
                />
              )}

              {/* SPACIOUS REASONABLE TEXT AREA TAKING OVER DIALOG */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flexGrow: 1 }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0f172a' }}>Reply / Data Description:</label>
                <textarea
                  placeholder="Type your detailed response, analysis, or data findings here..."
                  value={replyText}
                  onChange={e => setReplyText(e.target.value)}
                  rows={6}
                  required
                  style={{ width: '100%', padding: '10px', fontSize: '0.85rem', border: '1px solid #c7d9f5', fontFamily: 'inherit', resize: 'vertical' }}
                />
              </div>

              {/* COMPACT ATTACHMENT ROW */}
              <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', padding: '8px 12px', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Paperclip size={14} color="#0284c7" /> {attachedFileName ? `Attached File: ${attachedFileName}` : 'Attach Data/Report File (Optional)'}
                </span>
                <input type="file" id="summary-reply-file" onChange={handleFileUpload} style={{ display: 'none' }} />
                <label htmlFor="summary-reply-file" style={{ background: '#0284c7', color: '#fff', padding: '3px 10px', fontSize: '0.7rem', fontWeight: 800, cursor: 'pointer', borderRadius: '4px' }}>Browse</label>
              </div>

              {/* CLEAR & VISIBLE TARGET AUDIENCE SELECTION */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', borderTop: '1px solid #e2e8f0', paddingTop: '10px' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0f172a' }}>Who else will this reply/data be visible to?</label>
                <select
                  value={replyVisibility}
                  onChange={e => setReplyVisibility(e.target.value)}
                  style={{ padding: '6px 10px', fontSize: '0.78rem', border: '1px solid #c7d9f5' }}
                >
                  <option value="AGENCY_WIDE">🌐 Agency-Wide (Visible to All Staff)</option>
                  <option value="DEPT_ONLY">🏢 Sender & Target Department Only</option>
                  <option value="SELECTED_DEPTS">🎯 Selected Departments (Add Custom Recipients)</option>
                </select>

                {replyVisibility === 'SELECTED_DEPTS' && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginTop: '4px', background: '#f8fafc', padding: '8px', border: '1px solid #e2e8f0' }}>
                    {NIHSA_DEPARTMENTS.map(d => {
                      const isChecked = selectedAllowedDepts.includes(d.code);
                      return (
                        <div
                          key={d.id}
                          onClick={() => toggleAllowedDept(d.code)}
                          style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', cursor: 'pointer', color: isChecked ? '#0284c7' : '#64748b', fontWeight: isChecked ? 800 : 500 }}
                        >
                          {isChecked ? <CheckSquare size={13} color="#0284c7" /> : <Square size={13} color="#94a3b8" />}
                          <span>{d.code} — {d.name}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '6px' }}>
                <button type="button" onClick={() => setSelectedFeedItem(null)} style={{ background: '#f0f5ff', padding: '6px 14px', border: '1px solid #c7d9f5', cursor: 'pointer' }}>Cancel</button>
                <button type="submit" style={{ background: '#0f172a', color: '#fff', padding: '8px 20px', border: 'none', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Send size={14} /> Submit Reply
                </button>
              </div>
            </form>
          )}

        </div>
      )}

      {/* 4. LIST OF ALL AGENCY DEPARTMENTS BELOW */}
      <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '24px' }}>
        <div style={{ marginBottom: '16px' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a', fontFamily: 'var(--font-serif)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Building2 size={22} color="#0284c7" /> Agency Directorates & Departments
          </h2>
          <p style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '2px' }}>
            Click any department card to inspect its reports, sub-units, desks, and personnel roster.
          </p>
        </div>

        {/* DEPARTMENT CARDS GRID */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          {NIHSA_DEPARTMENTS.map(dept => {
            const counts = getDeptUnreadCounts(dept.code);
            const deptReportsCount = visibleReports.filter(r => r.departmentId === dept.id).length;

            return (
              <div
                key={dept.id}
                onClick={() => onNavigateToDepartment(dept.id)}
                style={{
                  background: '#f0f5ff',
                  border: '1px solid #c7d9f5',
                  padding: '18px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', fontWeight: 900, color: '#0284c7', background: '#ffffff', padding: '2px 6px', border: '1px solid #c7d9f5' }}>
                      {dept.code}
                    </span>
                    <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a', marginTop: '6px' }}>
                      {dept.name}
                    </h3>
                  </div>

                  <div style={{ display: 'flex', gap: '4px' }}>
                    {counts.green > 0 && <span style={{ width: '18px', height: '18px', borderRadius: '50%', background: '#16a34a', color: '#fff', fontSize: '0.58rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{counts.green}</span>}
                    {counts.amber > 0 && <span style={{ width: '18px', height: '18px', borderRadius: '50%', background: '#d97706', color: '#fff', fontSize: '0.58rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{counts.amber}</span>}
                    {counts.red > 0 && <span style={{ width: '18px', height: '18px', borderRadius: '50%', background: '#dc2626', color: '#fff', fontSize: '0.58rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{counts.red}</span>}
                  </div>
                </div>

                <div style={{ fontSize: '0.78rem', color: '#475569' }}>
                  Director: <strong>{dept.director}</strong>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #c7d9f5', paddingTop: '10px', fontSize: '0.72rem', color: '#64748b' }}>
                  <span>{dept.units.length} Sub-Units • {deptReportsCount} Submissions</span>
                  <span style={{ color: '#0284c7', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '2px' }}>
                    Inspect <ChevronRight size={14} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
