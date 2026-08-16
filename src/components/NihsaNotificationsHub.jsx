import React, { useState } from 'react';
import {
  Bell,
  MessageSquare,
  FileQuestion,
  AlertTriangle,
  Send,
  Radio,
  CheckCircle2,
  Filter,
  ShieldCheck,
  User,
  Building2,
  Layers,
  ChevronRight,
  Info,
  CheckSquare,
  Square,
  X,
  PlusCircle,
  FileText,
  Paperclip,
  Upload,
  Eye,
  ArrowLeft,
  Table as TableIcon
} from 'lucide-react';
import { NIHSA_DEPARTMENTS, INITIAL_REPORT_FORMATS } from '../services/nihsaData';

export default function NihsaNotificationsHub({
  currentUser,
  messages,
  reports,
  formats,
  onSendMessage,
  onSendEmergency,
  onAddReport,
  onNavigateToSubmissions
}) {
  const activeFormats = formats || INITIAL_REPORT_FORMATS;
  const [activeCategory, setActiveCategory] = useState('MESSAGES'); // MESSAGES | REQUESTS | EMERGENCIES

  // Modal Pop-Up Visibility States
  const [showMsgModal, setShowMsgModal] = useState(false);
  const [showEmgModal, setShowEmgModal] = useState(false);
  const [selectedInboxItem, setSelectedInboxItem] = useState(null);

  // Two-Stage Reply Flow: isReplying = false (Inspect) | true (Compose Reply)
  const [isReplying, setIsReplying] = useState(false);
  const [replyType, setReplyType] = useState('MESSAGE'); // MESSAGE | REPORT | DATA
  const [replyContent, setReplyContent] = useState('');
  const [replyTitle, setReplyTitle] = useState('');
  const [attachedFileName, setAttachedFileName] = useState('');
  const [replyVisibility, setReplyVisibility] = useState('AGENCY_WIDE'); // AGENCY_WIDE | DEPT_ONLY | SELECTED_DEPTS
  const [allowedDepts, setAllowedDepts] = useState(['HGIS', 'ENG']);

  // Dispatch Form State for Messages / Requests (Includes Template Format Selection)
  const [msgTitle, setMsgTitle] = useState('');
  const [msgDetails, setMsgDetails] = useState('');
  const [msgType, setMsgType] = useState('MESSAGE'); // MESSAGE | REQUEST
  const [selectedFormatId, setSelectedFormatId] = useState(activeFormats[0]?.id || 'FMT-1');
  const [dispatchScope, setDispatchScope] = useState('SINGLE'); // SINGLE | SELECTED | ALL
  const [targetSingleDept, setTargetSingleDept] = useState('HGIS');
  const [selectedDeptCodes, setSelectedDeptCodes] = useState(['HGIS', 'ENG']);

  // Dispatch Form State for Emergency Alerts
  const [emgTitle, setEmgTitle] = useState('');
  const [emgDetails, setEmgDetails] = useState('');
  const [emgScope, setEmgScope] = useState('ALL'); // ALL | SINGLE | SELECTED
  const [emgSingleDept, setEmgSingleDept] = useState('OPS');
  const [emgDeptCodes, setEmgDeptCodes] = useState(['OPS', 'HGIS']);

  const toggleDeptCode = (code) => {
    if (selectedDeptCodes.includes(code)) {
      setSelectedDeptCodes(selectedDeptCodes.filter(c => c !== code));
    } else {
      setSelectedDeptCodes([...selectedDeptCodes, code]);
    }
  };

  const toggleEmgDeptCode = (code) => {
    if (emgDeptCodes.includes(code)) {
      setEmgDeptCodes(emgDeptCodes.filter(c => c !== code));
    } else {
      setEmgDeptCodes([...emgDeptCodes, code]);
    }
  };

  const toggleAllowedDept = (code) => {
    if (allowedDepts.includes(code)) {
      setAllowedDepts(allowedDepts.filter(c => c !== code));
    } else {
      setAllowedDepts([...allowedDepts, code]);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) setAttachedFileName(file.name);
  };

  const handleSendReply = (e) => {
    e.preventDefault();
    if (!selectedInboxItem || !replyContent) return;

    if (onAddReport && (replyType === 'REPORT' || replyType === 'DATA')) {
      const newReport = {
        id: `RPT-REPLY-${Date.now()}`,
        title: replyTitle || `Response Report for ${selectedInboxItem.title}`,
        category: replyType === 'DATA' ? 'HYDROLOGICAL_DATA' : 'GENERAL_REPORT',
        departmentId: currentUser.departmentId || 'HGIS',
        departmentName: currentUser.departmentName || 'HGIS — Hydro-Geo Info',
        authorName: currentUser.name,
        authorRole: currentUser.role,
        timestamp: 'Just Now',
        status: 'VALIDATED',
        visibility: replyVisibility,
        allowedDepartments: replyVisibility === 'SELECTED_DEPTS' ? allowedDepts : [],
        content: `Attached to response for "${selectedInboxItem.title}":\n${replyContent}`,
        attachments: attachedFileName ? [{ name: attachedFileName }] : []
      };
      onAddReport(newReport);
    }

    alert(`Response (${replyType}) sent to ${selectedInboxItem.senderName}! Visibility set to ${replyVisibility}.`);
    setSelectedInboxItem(null);
    setIsReplying(false);
    setReplyContent('');
    setReplyTitle('');
    setAttachedFileName('');
  };

  const handleDispatchMessage = (e) => {
    e.preventDefault();
    if (!msgTitle || !msgDetails) return;

    let targetDeptLabel = 'Agency-Wide';
    let allowed = [];

    if (dispatchScope === 'SINGLE') {
      const deptObj = NIHSA_DEPARTMENTS.find(d => d.code === targetSingleDept);
      targetDeptLabel = deptObj ? `${deptObj.code} (${deptObj.name})` : targetSingleDept;
      allowed = [targetSingleDept];
    } else if (dispatchScope === 'SELECTED') {
      targetDeptLabel = `Selected (${selectedDeptCodes.join(', ')})`;
      allowed = selectedDeptCodes;
    } else {
      targetDeptLabel = 'All Agency Departments';
      allowed = NIHSA_DEPARTMENTS.map(d => d.code);
    }

    const fmtObj = activeFormats.find(f => f.id === selectedFormatId);

    const newMsg = {
      id: `MSG-${Date.now()}`,
      type: msgType,
      formatId: selectedFormatId,
      formatTitle: fmtObj ? fmtObj.title : null,
      title: msgTitle,
      senderName: currentUser.name,
      senderRole: currentUser.role,
      senderDept: currentUser.departmentName || 'Executive Command',
      targetName: targetDeptLabel,
      recipientDept: dispatchScope === 'SINGLE' ? targetSingleDept : 'MULTIPLE',
      allowedDepartments: allowed,
      timestamp: 'Just Now',
      status: 'UNREAD',
      details: `${msgDetails}${msgType === 'REQUEST' && fmtObj ? `\n\n📊 Requested Report Format: ${fmtObj.title} (${fmtObj.columns.join(' | ')})` : ''}`
    };

    onSendMessage(newMsg);
    setMsgTitle('');
    setMsgDetails('');
    setShowMsgModal(false);
  };

  const handleDispatchEmergency = (e) => {
    e.preventDefault();
    if (!emgTitle || !emgDetails) return;

    let targetEmgLabel = 'Agency-Wide';
    let allowed = [];

    if (emgScope === 'SINGLE') {
      const deptObj = NIHSA_DEPARTMENTS.find(d => d.code === emgSingleDept);
      targetEmgLabel = deptObj ? `${deptObj.code} (${deptObj.name})` : emgSingleDept;
      allowed = [emgSingleDept];
    } else if (emgScope === 'SELECTED') {
      targetEmgLabel = `Selected Departments (${emgDeptCodes.join(', ')})`;
      allowed = emgDeptCodes;
    } else {
      targetEmgLabel = 'All Agency Departments';
      allowed = NIHSA_DEPARTMENTS.map(d => d.code);
    }

    const newEmg = {
      id: `EMG-${Date.now()}`,
      type: 'EMERGENCY',
      title: emgTitle,
      senderName: currentUser.name,
      senderRole: currentUser.role,
      senderDept: currentUser.departmentName || 'Director General Command',
      targetName: targetEmgLabel,
      recipientDept: emgScope === 'SINGLE' ? emgSingleDept : 'MULTIPLE',
      allowedDepartments: allowed,
      timestamp: 'Just Now',
      status: 'UNREAD',
      details: emgDetails
    };

    onSendEmergency(newEmg);
    setEmgTitle('');
    setEmgDetails('');
    setShowEmgModal(false);
  };

  const filteredMessages = messages.filter(m => {
    if (activeCategory === 'MESSAGES' && m.type !== 'MESSAGE') return false;
    if (activeCategory === 'REQUESTS' && m.type !== 'REQUEST') return false;
    if (activeCategory === 'EMERGENCIES' && m.type !== 'EMERGENCY') return false;

    if (currentUser.role === 'DG' || currentUser.role === 'ITC') return true;
    if (!m.allowedDepartments || m.allowedDepartments.length === 0) return true;
    return m.allowedDepartments.includes(currentUser.departmentId) || m.allowedDepartments.includes(currentUser.departmentCode);
  });

  const directMsgsCount = messages.filter(m => m.type === 'MESSAGE').length;
  const requestsCount = messages.filter(m => m.type === 'REQUEST').length;
  const emergencyCount = messages.filter(m => m.type === 'EMERGENCY').length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* HEADER BAR WITH TRIGGER BUTTONS */}
      <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '20px 24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', fontFamily: 'var(--font-serif)', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Bell size={24} color="#0284c7" /> Notifications & Inter-Departmental Inbox
          </h1>
          <p style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '2px' }}>
            Color Coded: 🟢 Direct Messages • 🟠 Data Requests • 🔴 Targeted Emergency Alerts
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => setShowMsgModal(true)}
            style={{
              background: '#0f172a',
              color: '#ffffff',
              border: 'none',
              padding: '10px 16px',
              fontSize: '0.78rem',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              textTransform: 'uppercase'
            }}
          >
            <Send size={15} color="#38bdf8" /> Dispatch Message / Request
          </button>

          <button
            onClick={() => setShowEmgModal(true)}
            style={{
              background: '#dc2626',
              color: '#ffffff',
              border: 'none',
              padding: '10px 16px',
              fontSize: '0.78rem',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              textTransform: 'uppercase'
            }}
          >
            <Radio size={15} /> Targeted Emergency Alert
          </button>
        </div>
      </div>

      {/* STATISTICS CARDS BAR */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
        <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>Total Visible Reports</span>
            <FileText size={18} color="#0284c7" />
          </div>
          <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0f172a', marginTop: '6px', fontFamily: 'monospace' }}>{reports ? reports.length : 0}</div>
          <div style={{ fontSize: '0.68rem', color: '#0284c7', marginTop: '2px' }}>Role Scope: {currentUser.role}</div>
        </div>

        <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>Direct Messages</span>
            <MessageSquare size={18} color="#16a34a" />
          </div>
          <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0f172a', marginTop: '6px', fontFamily: 'monospace' }}>{directMsgsCount}</div>
          <div style={{ fontSize: '0.68rem', color: '#16a34a', marginTop: '2px' }}>🟢 Green Notification Channel</div>
        </div>

        <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>Data Requests</span>
            <FileQuestion size={18} color="#d97706" />
          </div>
          <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0f172a', marginTop: '6px', fontFamily: 'monospace' }}>{requestsCount}</div>
          <div style={{ fontSize: '0.68rem', color: '#d97706', marginTop: '2px' }}>🟠 Amber Notification Channel</div>
        </div>

        <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>Emergency Dispatches</span>
            <AlertTriangle size={18} color="#dc2626" />
          </div>
          <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0f172a', marginTop: '6px', fontFamily: 'monospace' }}>{emergencyCount}</div>
          <div style={{ fontSize: '0.68rem', color: '#dc2626', marginTop: '2px' }}>🔴 Red Notification Channel</div>
        </div>
      </div>

      {/* CATEGORY SWITCHER STRIP */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#ffffff', border: '1px solid #c7d9f5', padding: '12px 24px' }}>
        <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0f172a' }}>
          Inbox Filter Category:
        </div>

        <div style={{ display: 'flex', gap: '6px', background: '#f0f5ff', padding: '4px', border: '1px solid #c7d9f5' }}>
          <button
            onClick={() => setActiveCategory('MESSAGES')}
            style={{
              background: activeCategory === 'MESSAGES' ? '#16a34a' : 'transparent',
              color: activeCategory === 'MESSAGES' ? '#ffffff' : '#334155',
              border: 'none',
              padding: '6px 14px',
              fontSize: '0.75rem',
              fontWeight: 800,
              cursor: 'pointer'
            }}
          >
            🟢 Direct Messages ({directMsgsCount})
          </button>
          <button
            onClick={() => setActiveCategory('REQUESTS')}
            style={{
              background: activeCategory === 'REQUESTS' ? '#d97706' : 'transparent',
              color: activeCategory === 'REQUESTS' ? '#ffffff' : '#334155',
              border: 'none',
              padding: '6px 14px',
              fontSize: '0.75rem',
              fontWeight: 800,
              cursor: 'pointer'
            }}
          >
            🟠 Data Requests ({requestsCount})
          </button>
          <button
            onClick={() => setActiveCategory('EMERGENCIES')}
            style={{
              background: activeCategory === 'EMERGENCIES' ? '#dc2626' : 'transparent',
              color: activeCategory === 'EMERGENCIES' ? '#ffffff' : '#334155',
              border: 'none',
              padding: '6px 14px',
              fontSize: '0.75rem',
              fontWeight: 800,
              cursor: 'pointer'
            }}
          >
            🔴 Emergency Alerts ({emergencyCount})
          </button>
        </div>
      </div>

      {/* INBOX LISTING FEED */}
      <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '24px' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', marginBottom: '16px', fontFamily: 'var(--font-serif)' }}>
          Inbox Items (Click to view full message, reply, attach data or create report)
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {filteredMessages.map(item => {
            const isEmergency = item.type === 'EMERGENCY';
            const isRequest = item.type === 'REQUEST';

            return (
              <div
                key={item.id}
                onClick={() => { setSelectedInboxItem(item); setIsReplying(false); }}
                style={{
                  background: isEmergency ? '#fff5f5' : isRequest ? '#fffbeb' : '#f0f9ff',
                  border: isEmergency ? '1.5px solid #fca5a5' : isRequest ? '1.5px solid #fde68a' : '1.5px solid #bae6fd',
                  padding: '16px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  borderRadius: '6px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{
                      background: isEmergency ? '#dc2626' : isRequest ? '#d97706' : '#16a34a',
                      color: '#ffffff',
                      padding: '2px 8px',
                      fontSize: '0.68rem',
                      fontWeight: 900
                    }}>
                      {item.type}
                    </span>
                    <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 700 }}>
                      Target: <strong style={{ color: '#0f172a' }}>{item.targetName}</strong>
                    </span>
                  </div>
                  <span style={{ fontSize: '0.72rem', color: '#64748b', fontFamily: 'monospace' }}>{item.timestamp}</span>
                </div>

                <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0f172a' }}>{item.title}</h4>
                <p style={{ fontSize: '0.8rem', color: '#334155', lineHeight: '1.5' }}>{item.details}</p>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(0,0,0,0.06)', paddingTop: '8px', fontSize: '0.72rem', color: '#64748b' }}>
                  <span>Sender: <strong>{item.senderName}</strong> ({item.senderRole}) • {item.senderDept}</span>
                  <span style={{ color: '#0284c7', fontWeight: 800 }}>Click to Reply / Attach Data &gt;</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* TWO-STAGE MODAL DIALOG (STAGE 1: INSPECT MESSAGE | STAGE 2: FULL-SCREEN REPLY COMPOSER) */}
      {selectedInboxItem && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(15, 23, 42, 0.75)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          
          {/* STAGE 1: INSPECT MESSAGE DETAILS */}
          {!isReplying ? (
            <div style={{ background: '#ffffff', border: '2px solid #0f172a', maxWidth: '640px', width: '100%', padding: '24px', boxShadow: '0 20px 50px rgba(0,0,0,0.3)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ borderBottom: '1px solid #c7d9f5', paddingBottom: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ background: '#0284c7', color: '#fff', padding: '2px 8px', fontSize: '0.7rem', fontWeight: 900 }}>{selectedInboxItem.type}</span>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0f172a' }}>{selectedInboxItem.title}</h3>
                </div>
                <button onClick={() => setSelectedInboxItem(null)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}><X size={20} /></button>
              </div>

              <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                Sender: <strong>{selectedInboxItem.senderName}</strong> ({selectedInboxItem.senderRole}) • {selectedInboxItem.senderDept} • {selectedInboxItem.timestamp}
              </div>

              <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', padding: '18px', fontSize: '0.88rem', color: '#0f172a', lineHeight: '1.6', borderRadius: '6px' }}>
                {selectedInboxItem.details}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #c7d9f5', paddingTop: '14px' }}>
                {selectedInboxItem.type === 'REQUEST' ? (
                  <button onClick={() => onNavigateToSubmissions()} style={{ background: '#d97706', color: '#fff', border: 'none', padding: '8px 16px', fontSize: '0.8rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <TableIcon size={14} /> Open Submissions Portal to Fill Excel Data
                  </button>
                ) : <div />}

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={() => setSelectedInboxItem(null)} style={{ background: '#f0f5ff', padding: '8px 16px', border: '1px solid #c7d9f5', cursor: 'pointer', fontSize: '0.8rem' }}>Close</button>
                  <button onClick={() => setIsReplying(true)} style={{ background: '#0f172a', color: '#fff', padding: '8px 20px', border: 'none', fontWeight: 800, cursor: 'pointer', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Send size={15} color="#38bdf8" /> Reply to Message / Fulfill Request
                  </button>
                </div>
              </div>
            </div>
          ) : (

            /* STAGE 2: FULL-SCREEN REPLY COMPOSER */
            <form onSubmit={handleSendReply} style={{ background: '#ffffff', border: '2px solid #0f172a', maxWidth: '720px', width: '100%', padding: '24px', boxShadow: '0 20px 50px rgba(0,0,0,0.3)', display: 'flex', flexDirection: 'column', gap: '14px', maxHeight: '92vh', overflowY: 'auto' }}>
              <div style={{ borderBottom: '1px solid #c7d9f5', paddingBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button type="button" onClick={() => setIsReplying(false)} style={{ background: '#f0f5ff', border: '1px solid #c7d9f5', color: '#0f172a', padding: '4px 10px', fontSize: '0.75rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <ArrowLeft size={14} /> Back to Message
                </button>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>Compose Reply & Data Dispatch</h3>
                <button type="button" onClick={() => setSelectedInboxItem(null)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}><X size={20} /></button>
              </div>

              {/* VISIBLE REFERENCE STRIP SHOWING TITLE AND DESCRIPTION */}
              <div style={{ background: '#f0f9ff', border: '1px solid #bae6fd', padding: '12px 14px', borderRadius: '6px', fontSize: '0.8rem' }}>
                <div style={{ fontWeight: 800, color: '#0284c7', marginBottom: '2px' }}>
                  Responding to: {selectedInboxItem.title}
                </div>
                <div style={{ color: '#475569', fontSize: '0.75rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  "{selectedInboxItem.details}"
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
                  value={replyContent}
                  onChange={e => setReplyContent(e.target.value)}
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
                <input type="file" id="reply-file-upload" onChange={handleFileUpload} style={{ display: 'none' }} />
                <label htmlFor="reply-file-upload" style={{ background: '#0284c7', color: '#fff', padding: '3px 10px', fontSize: '0.7rem', fontWeight: 800, cursor: 'pointer', borderRadius: '4px' }}>Browse</label>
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
                      const isChecked = allowedDepts.includes(d.code);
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
                <button type="button" onClick={() => setSelectedInboxItem(null)} style={{ background: '#f0f5ff', padding: '6px 14px', border: '1px solid #c7d9f5', cursor: 'pointer' }}>Cancel</button>
                <button type="submit" style={{ background: '#0f172a', color: '#fff', padding: '8px 20px', border: 'none', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Send size={14} /> Submit Reply
                </button>
              </div>
            </form>
          )}

        </div>
      )}

      {/* POP-UP MODAL 1: MESSAGE / DATA REQUEST DISPATCH DIALOG */}
      {showMsgModal && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(15, 23, 42, 0.7)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <form onSubmit={handleDispatchMessage} style={{ background: '#ffffff', border: '2px solid #0f172a', maxWidth: '580px', width: '100%', padding: '24px', boxShadow: '0 20px 50px rgba(0,0,0,0.3)', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ borderBottom: '1px solid #c7d9f5', paddingBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Send size={18} color="#0284c7" /> Dispatch Inter-Departmental Communication
              </h3>
              <button type="button" onClick={() => setShowMsgModal(false)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0f172a' }}>Communication Category:</label>
              <select value={msgType} onChange={e => setMsgType(e.target.value)} style={{ padding: '4px 8px', fontSize: '0.75rem', fontWeight: 800, border: '1px solid #c7d9f5' }}>
                <option value="MESSAGE">🟢 Direct Message</option>
                <option value="REQUEST">🟠 Data Request</option>
              </select>
            </div>

            {/* IF DATA REQUEST: CHOOSE REQUESTED REPORT FORMAT / TEMPLATE */}
            {msgType === 'REQUEST' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', background: '#fffbeb', border: '1px solid #fde68a', padding: '10px', borderRadius: '4px' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#b45309' }}>Choose Requested Report Format / Template:</label>
                <select
                  value={selectedFormatId}
                  onChange={e => setSelectedFormatId(e.target.value)}
                  style={{ padding: '6px', fontSize: '0.78rem', border: '1px solid #d97706', fontWeight: 800 }}
                >
                  {activeFormats.map(fmt => (
                    <option key={fmt.id} value={fmt.id}>{fmt.code} — {fmt.title}</option>
                  ))}
                </select>
              </div>
            )}

            {/* AUDIENCE SELECTOR */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0f172a' }}>Target Department Audience:</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  onClick={() => setDispatchScope('SINGLE')}
                  style={{
                    flex: 1,
                    padding: '6px',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    background: dispatchScope === 'SINGLE' ? '#0f172a' : '#f0f5ff',
                    color: dispatchScope === 'SINGLE' ? '#ffffff' : '#334155',
                    border: '1px solid #c7d9f5',
                    cursor: 'pointer'
                  }}
                >
                  1 Specific Dept
                </button>
                <button
                  type="button"
                  onClick={() => setDispatchScope('SELECTED')}
                  style={{
                    flex: 1,
                    padding: '6px',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    background: dispatchScope === 'SELECTED' ? '#0f172a' : '#f0f5ff',
                    color: dispatchScope === 'SELECTED' ? '#ffffff' : '#334155',
                    border: '1px solid #c7d9f5',
                    cursor: 'pointer'
                  }}
                >
                  Select & Exclude
                </button>
                <button
                  type="button"
                  onClick={() => setDispatchScope('ALL')}
                  style={{
                    flex: 1,
                    padding: '6px',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    background: dispatchScope === 'ALL' ? '#0f172a' : '#f0f5ff',
                    color: dispatchScope === 'ALL' ? '#ffffff' : '#334155',
                    border: '1px solid #c7d9f5',
                    cursor: 'pointer'
                  }}
                >
                  Send to All
                </button>
              </div>

              {dispatchScope === 'SINGLE' && (
                <select value={targetSingleDept} onChange={e => setTargetSingleDept(e.target.value)} style={{ padding: '8px', fontSize: '0.8rem', border: '1px solid #c7d9f5', marginTop: '6px' }}>
                  {NIHSA_DEPARTMENTS.map(d => (
                    <option key={d.id} value={d.code}>{d.code} — {d.name}</option>
                  ))}
                </select>
              )}

              {dispatchScope === 'SELECTED' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '6px', background: '#f8fafc', padding: '10px', border: '1px solid #e2e8f0', maxHeight: '160px', overflowY: 'auto' }}>
                  {NIHSA_DEPARTMENTS.map(d => {
                    const isChecked = selectedDeptCodes.includes(d.code);
                    return (
                      <div
                        key={d.id}
                        onClick={() => toggleDeptCode(d.code)}
                        style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', cursor: 'pointer', color: isChecked ? '#0284c7' : '#64748b', fontWeight: isChecked ? 800 : 500 }}
                      >
                        {isChecked ? <CheckSquare size={14} color="#0284c7" /> : <Square size={14} color="#94a3b8" />}
                        <span>{d.code} — {d.name}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <input
              type="text"
              placeholder={msgType === 'REQUEST' ? 'Data Request Subject' : 'Message Subject'}
              value={msgTitle}
              onChange={e => setMsgTitle(e.target.value)}
              required
              style={{ padding: '8px 12px', fontSize: '0.8rem', border: '1px solid #c7d9f5' }}
            />

            <textarea
              placeholder="Type message details..."
              value={msgDetails}
              onChange={e => setMsgDetails(e.target.value)}
              rows={4}
              required
              style={{ padding: '8px 12px', fontSize: '0.8rem', border: '1px solid #c7d9f5', fontFamily: 'inherit' }}
            />

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '6px' }}>
              <button type="button" onClick={() => setShowMsgModal(false)} style={{ background: '#f0f5ff', border: '1px solid #c7d9f5', padding: '8px 16px', fontSize: '0.8rem', cursor: 'pointer' }}>Cancel</button>
              <button type="submit" style={{ background: '#0f172a', color: '#ffffff', border: 'none', padding: '8px 16px', fontSize: '0.8rem', fontWeight: 800, cursor: 'pointer' }}>
                Send {msgType === 'REQUEST' ? 'Data Request' : 'Message'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* POP-UP MODAL 2: TARGETED EMERGENCY ALERT DIALOG */}
      {showEmgModal && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(15, 23, 42, 0.7)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <form onSubmit={handleDispatchEmergency} style={{ background: '#fff5f5', border: '2px solid #dc2626', maxWidth: '580px', width: '100%', padding: '24px', boxShadow: '0 20px 50px rgba(0,0,0,0.3)', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ borderBottom: '1px solid #fca5a5', paddingBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#dc2626', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <AlertTriangle size={18} color="#dc2626" /> Dispatch Targeted Emergency Alert
              </h3>
              <button type="button" onClick={() => setShowEmgModal(false)} style={{ background: 'none', border: 'none', color: '#991b1b', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#991b1b' }}>Emergency Alert Audience Scope:</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  onClick={() => setEmgScope('SINGLE')}
                  style={{
                    flex: 1,
                    padding: '6px',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    background: emgScope === 'SINGLE' ? '#dc2626' : '#ffffff',
                    color: emgScope === 'SINGLE' ? '#ffffff' : '#991b1b',
                    border: '1px solid #fca5a5',
                    cursor: 'pointer'
                  }}
                >
                  1 Dept Only
                </button>
                <button
                  type="button"
                  onClick={() => setEmgScope('SELECTED')}
                  style={{
                    flex: 1,
                    padding: '6px',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    background: emgScope === 'SELECTED' ? '#dc2626' : '#ffffff',
                    color: emgScope === 'SELECTED' ? '#ffffff' : '#991b1b',
                    border: '1px solid #fca5a5',
                    cursor: 'pointer'
                  }}
                >
                  Targeted Depts
                </button>
                <button
                  type="button"
                  onClick={() => setEmgScope('ALL')}
                  style={{
                    flex: 1,
                    padding: '6px',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    background: emgScope === 'ALL' ? '#dc2626' : '#ffffff',
                    color: emgScope === 'ALL' ? '#ffffff' : '#991b1b',
                    border: '1px solid #fca5a5',
                    cursor: 'pointer'
                  }}
                >
                  Whole Agency
                </button>
              </div>

              {emgScope === 'SINGLE' && (
                <select value={emgSingleDept} onChange={e => setEmgSingleDept(e.target.value)} style={{ padding: '8px', fontSize: '0.8rem', border: '1px solid #fca5a5', marginTop: '6px' }}>
                  {NIHSA_DEPARTMENTS.map(d => (
                    <option key={d.id} value={d.code}>{d.code} — {d.name}</option>
                  ))}
                </select>
              )}

              {emgScope === 'SELECTED' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '6px', background: '#ffffff', padding: '10px', border: '1px solid #fca5a5', maxHeight: '160px', overflowY: 'auto' }}>
                  {NIHSA_DEPARTMENTS.map(d => {
                    const isChecked = emgDeptCodes.includes(d.code);
                    return (
                      <div
                        key={d.id}
                        onClick={() => toggleEmgDeptCode(d.code)}
                        style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', cursor: 'pointer', color: isChecked ? '#dc2626' : '#64748b', fontWeight: isChecked ? 800 : 500 }}
                      >
                        {isChecked ? <CheckSquare size={14} color="#dc2626" /> : <Square size={14} color="#94a3b8" />}
                        <span>{d.code} — {d.name}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <input
              type="text"
              placeholder="Emergency Alert Title"
              value={emgTitle}
              onChange={e => setEmgTitle(e.target.value)}
              required
              style={{ padding: '8px 12px', fontSize: '0.8rem', border: '1px solid #fca5a5' }}
            />

            <textarea
              placeholder="Emergency alert details..."
              value={emgDetails}
              onChange={e => setEmgDetails(e.target.value)}
              rows={4}
              required
              style={{ padding: '8px 12px', fontSize: '0.8rem', border: '1px solid #fca5a5', fontFamily: 'inherit' }}
            />

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '6px' }}>
              <button type="button" onClick={() => setShowEmgModal(false)} style={{ background: '#ffffff', color: '#334155', border: '1px solid #fca5a5', padding: '8px 16px', fontSize: '0.8rem', cursor: 'pointer' }}>Cancel</button>
              <button type="submit" style={{ background: '#dc2626', color: '#ffffff', border: 'none', padding: '8px 16px', fontSize: '0.8rem', fontWeight: 800, cursor: 'pointer' }}>
                Dispatch Emergency Alert
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
