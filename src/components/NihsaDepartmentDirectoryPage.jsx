import React, { useState, useEffect } from 'react';
import {
  Building2,
  Users,
  FileText,
  UserPlus,
  Layers,
  Table as TableIcon,
  ChevronRight,
  ArrowLeft,
  ShieldCheck,
  PlusCircle,
  Eye,
  CheckCircle2,
  Send,
  MessageSquare,
  X,
  Paperclip,
  Radio,
  FileQuestion,
  Crown,
  CornerDownRight,
  UserCheck
} from 'lucide-react';
import { NIHSA_DEPARTMENTS } from '../services/nihsaData';
import NihsaExcelViewerModal from './NihsaExcelViewerModal';

export default function NihsaDepartmentDirectoryPage({
  currentUser,
  reports,
  users,
  onAddUser,
  onSendMessage,
  onSendEmergency,
  selectedNodeFromHome
}) {
  const initialDept = NIHSA_DEPARTMENTS.find(d => d.id === currentUser?.departmentId) || NIHSA_DEPARTMENTS[0];

  const [activeDept, setActiveDept] = useState(initialDept);
  const [activeUnit, setActiveUnit] = useState(initialDept.units[0] || null);
  const [activeTable, setActiveTable] = useState(initialDept.units[0]?.tables?.[0] || null);

  const [currentLevel, setCurrentLevel] = useState(
    currentUser?.role === 'UNIT_HEAD' ? 'UNIT' : currentUser?.role === 'TABLE_OFFICER' ? 'TABLE' : 'DEPT'
  );

  // Modal Visibility States
  const [showAddPersonnel, setShowAddPersonnel] = useState(false);
  const [newStaff, setNewStaff] = useState({ name: '', title: '', email: '', role: 'UNIT_HEAD' });

  // Dispatch Messaging Modal
  const [showDeptMsgModal, setShowDeptMsgModal] = useState(false);
  const [deptMsgCategory, setDeptMsgCategory] = useState('MESSAGE'); // MESSAGE | REQUEST | EMERGENCY
  const [deptMsgTitle, setDeptMsgTitle] = useState('');
  const [deptMsgDetails, setDeptMsgDetails] = useState('');
  const [attachedFileName, setAttachedFileName] = useState('');
  const [additionalDepts, setAdditionalDepts] = useState(['ENG']);

  // Selected Report for Excel Viewer Modal
  const [selectedReportForExcel, setSelectedReportForExcel] = useState(null);

  useEffect(() => {
    if (selectedNodeFromHome) {
      if (selectedNodeFromHome.type === 'DEPT') {
        const foundDept = NIHSA_DEPARTMENTS.find(d => d.id === selectedNodeFromHome.id);
        if (foundDept) {
          setActiveDept(foundDept);
          setActiveUnit(foundDept.units[0] || null);
          setCurrentLevel('DEPT');
        }
      } else if (selectedNodeFromHome.type === 'UNIT') {
        let foundDept = NIHSA_DEPARTMENTS.find(d => d.units.some(u => u.id === selectedNodeFromHome.id));
        if (foundDept) {
          setActiveDept(foundDept);
          const foundUnit = foundDept.units.find(u => u.id === selectedNodeFromHome.id);
          setActiveUnit(foundUnit);
          setCurrentLevel('UNIT');
        }
      } else if (selectedNodeFromHome.type === 'TABLE') {
        for (const dept of NIHSA_DEPARTMENTS) {
          for (const unit of dept.units) {
            const foundTbl = unit.tables?.find(t => t.id === selectedNodeFromHome.id);
            if (foundTbl) {
              setActiveDept(dept);
              setActiveUnit(unit);
              setActiveTable(foundTbl);
              setCurrentLevel('TABLE');
              break;
            }
          }
        }
      }
    }
  }, [selectedNodeFromHome]);

  const toggleAdditionalDept = (code) => {
    if (additionalDepts.includes(code)) {
      setAdditionalDepts(additionalDepts.filter(c => c !== code));
    } else {
      setAdditionalDepts([...additionalDepts, code]);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) setAttachedFileName(file.name);
  };

  const handleRegisterPersonnel = (e) => {
    e.preventDefault();
    if (!newStaff.name) return;

    const createdUser = {
      id: `USER-${Date.now()}`,
      name: newStaff.name,
      role: newStaff.role,
      title: newStaff.title || 'Staff Officer',
      departmentId: activeDept.id,
      departmentName: activeDept.name,
      unitId: activeUnit?.id || null,
      unitName: activeUnit?.name || null,
      tableId: activeTable?.id || null,
      tableName: activeTable?.name || null,
      email: newStaff.email || `${newStaff.name.toLowerCase().replace(/\s+/g, '.')}@nihsa.gov.ng`,
      status: 'Active',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
    };

    onAddUser(createdUser);
    setNewStaff({ name: '', title: '', email: '', role: 'UNIT_HEAD' });
    setShowAddPersonnel(false);
  };

  const handleDispatchDeptMsg = (e) => {
    e.preventDefault();
    if (!deptMsgTitle || !deptMsgDetails) return;

    const targetLabel = currentLevel === 'DEPT' ? `${activeDept.code} (${activeDept.name})`
      : currentLevel === 'UNIT' ? `${activeUnit?.name}`
      : `${activeTable?.name}`;

    const recipients = [activeDept.code, ...additionalDepts];

    const newMsg = {
      id: `MSG-${Date.now()}`,
      type: deptMsgCategory,
      title: deptMsgTitle,
      senderName: currentUser.name,
      senderRole: currentUser.role,
      senderDept: currentUser.departmentName || 'Executive Command',
      targetName: `${targetLabel} + ${additionalDepts.join(', ')}`,
      recipientDept: activeDept.code,
      allowedDepartments: recipients,
      timestamp: 'Just Now',
      status: 'UNREAD',
      details: `${deptMsgDetails}${attachedFileName ? `\n📎 Attachment: ${attachedFileName}` : ''}`
    };

    if (deptMsgCategory === 'EMERGENCY' && onSendEmergency) {
      onSendEmergency(newMsg);
    } else if (onSendMessage) {
      onSendMessage(newMsg);
    }

    setDeptMsgTitle('');
    setDeptMsgDetails('');
    setAttachedFileName('');
    setShowDeptMsgModal(false);
    alert(`Dispatch (${deptMsgCategory}) sent to ${targetLabel}!`);
  };

  // Filter reports according to active level (DEPT / UNIT / TABLE)
  const deptReports = reports.filter(r => r.departmentId === activeDept.id);
  const unitReports = activeUnit ? deptReports.filter(r => r.unitId === activeUnit.id || r.content.includes(activeUnit.name)) : [];
  const tableReports = activeTable ? deptReports.filter(r => r.tableId === activeTable.id || r.content.includes(activeTable.name)) : [];

  const activeReportsList = currentLevel === 'DEPT' ? deptReports : currentLevel === 'UNIT' ? unitReports : tableReports;

  // Filter personnel roster according to active level
  const deptPersonnel = users.filter(u => u.departmentId === activeDept.id);
  const unitPersonnel = activeUnit ? deptPersonnel.filter(u => u.unitId === activeUnit.id) : [];
  const tablePersonnel = activeTable ? deptPersonnel.filter(u => u.tableId === activeTable.id) : [];

  const activePersonnelList = currentLevel === 'DEPT' ? deptPersonnel : currentLevel === 'UNIT' ? unitPersonnel : tablePersonnel;

  // Head of section title and name depending on level
  const activeHeadTitle = currentLevel === 'DEPT' ? 'Directorate Director' : currentLevel === 'UNIT' ? 'Unit Head' : 'Desk Officer in Charge';
  const activeHeadName = currentLevel === 'DEPT' ? activeDept.director : currentLevel === 'UNIT' ? (activeUnit?.head || 'Engr. Fatima Yusuf') : (activeTable?.officer || 'Musa Abubakar');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

      {/* BACK BUTTON AND TOP ACTION STRIP */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {currentLevel === 'UNIT' && (
            <button
              onClick={() => setCurrentLevel('DEPT')}
              style={{ background: '#ffffff', border: '1px solid #c7d9f5', color: '#0f172a', padding: '6px 14px', fontSize: '0.78rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <ArrowLeft size={14} /> Back to Directorate ({activeDept.code})
            </button>
          )}

          {currentLevel === 'TABLE' && (
            <button
              onClick={() => setCurrentLevel('UNIT')}
              style={{ background: '#ffffff', border: '1px solid #c7d9f5', color: '#0f172a', padding: '6px 14px', fontSize: '0.78rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <ArrowLeft size={14} /> Back to Unit ({activeUnit?.name})
            </button>
          )}

          <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600 }}>
            Location: <strong style={{ color: '#0284c7' }}>{activeDept.name}</strong>
            {currentLevel === 'UNIT' && activeUnit && <> &gt; <strong style={{ color: '#0f172a' }}>{activeUnit.name}</strong></>}
            {currentLevel === 'TABLE' && activeTable && <> &gt; <strong style={{ color: '#0f172a' }}>{activeTable.name}</strong></>}
          </span>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => setShowDeptMsgModal(true)}
            style={{ background: '#0284c7', color: '#ffffff', border: 'none', padding: '8px 16px', fontSize: '0.78rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <Send size={14} /> Dispatch Message / Request / Alert to Section
          </button>

          <button
            onClick={() => setShowAddPersonnel(!showAddPersonnel)}
            style={{ background: '#0f172a', color: '#ffffff', border: 'none', padding: '8px 16px', fontSize: '0.78rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <UserPlus size={14} color="#38bdf8" /> Add Personnel
          </button>
        </div>
      </div>

      {/* DISPATCH MESSAGE MODAL */}
      {showDeptMsgModal && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(15, 23, 42, 0.7)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <form onSubmit={handleDispatchDeptMsg} style={{ background: '#ffffff', border: '2px solid #0f172a', maxWidth: '600px', width: '100%', padding: '24px', boxShadow: '0 20px 50px rgba(0,0,0,0.3)', display: 'flex', flexDirection: 'column', gap: '14px', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ borderBottom: '1px solid #c7d9f5', paddingBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Send size={18} color="#0284c7" /> Dispatch Communication to {currentLevel === 'DEPT' ? activeDept.name : currentLevel === 'UNIT' ? activeUnit?.name : activeTable?.name}
              </h3>
              <button type="button" onClick={() => setShowDeptMsgModal(false)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}><X size={20} /></button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0f172a' }}>Dispatch Category:</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  onClick={() => setDeptMsgCategory('MESSAGE')}
                  style={{ flex: 1, padding: '6px', fontSize: '0.72rem', fontWeight: 800, background: deptMsgCategory === 'MESSAGE' ? '#16a34a' : '#f0f5ff', color: deptMsgCategory === 'MESSAGE' ? '#fff' : '#334155', border: '1px solid #c7d9f5', cursor: 'pointer' }}
                >
                  🟢 Direct Message
                </button>
                <button
                  type="button"
                  onClick={() => setDeptMsgCategory('REQUEST')}
                  style={{ flex: 1, padding: '6px', fontSize: '0.72rem', fontWeight: 800, background: deptMsgCategory === 'REQUEST' ? '#d97706' : '#f0f5ff', color: deptMsgCategory === 'REQUEST' ? '#fff' : '#334155', border: '1px solid #c7d9f5', cursor: 'pointer' }}
                >
                  🟠 Request for Report/Data
                </button>
                <button
                  type="button"
                  onClick={() => setDeptMsgCategory('EMERGENCY')}
                  style={{ flex: 1, padding: '6px', fontSize: '0.72rem', fontWeight: 800, background: deptMsgCategory === 'EMERGENCY' ? '#dc2626' : '#f0f5ff', color: deptMsgCategory === 'EMERGENCY' ? '#fff' : '#334155', border: '1px solid #c7d9f5', cursor: 'pointer' }}
                >
                  🔴 Emergency Alert
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0f172a' }}>Who else should also see this message?</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', background: '#f8fafc', padding: '10px', border: '1px solid #e2e8f0' }}>
                {NIHSA_DEPARTMENTS.filter(d => d.id !== activeDept.id).map(d => {
                  const isChecked = additionalDepts.includes(d.code);
                  return (
                    <div
                      key={d.id}
                      onClick={() => toggleAdditionalDept(d.code)}
                      style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', cursor: 'pointer', color: isChecked ? '#0284c7' : '#64748b', fontWeight: isChecked ? 800 : 500 }}
                    >
                      <input type="checkbox" checked={isChecked} onChange={() => {}} />
                      <span>{d.code} — {d.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <input type="text" placeholder="Subject" value={deptMsgTitle} onChange={e => setDeptMsgTitle(e.target.value)} required style={{ padding: '8px', fontSize: '0.82rem', border: '1px solid #c7d9f5' }} />
            <textarea placeholder="Type details..." value={deptMsgDetails} onChange={e => setDeptMsgDetails(e.target.value)} rows={3} required style={{ padding: '8px', fontSize: '0.82rem', border: '1px solid #c7d9f5', fontFamily: 'inherit' }} />

            <div style={{ background: '#f0f5ff', border: '1px dashed #0284c7', padding: '10px', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Paperclip size={14} color="#0284c7" /> {attachedFileName ? `Attached: ${attachedFileName}` : 'Add File Attachment'}
              </span>
              <input type="file" id="dept-msg-attachment" onChange={handleFileUpload} style={{ display: 'none' }} />
              <label htmlFor="dept-msg-attachment" style={{ background: '#0284c7', color: '#fff', padding: '4px 10px', fontSize: '0.7rem', fontWeight: 800, cursor: 'pointer', borderRadius: '4px' }}>Browse</label>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '6px' }}>
              <button type="button" onClick={() => setShowDeptMsgModal(false)} style={{ background: '#f0f5ff', padding: '6px 14px', border: '1px solid #c7d9f5', cursor: 'pointer' }}>Cancel</button>
              <button type="submit" style={{ background: '#0f172a', color: '#fff', padding: '6px 14px', border: 'none', fontWeight: 800, cursor: 'pointer' }}>Send Dispatch</button>
            </div>
          </form>
        </div>
      )}

      {/* ADD PERSONNEL MODAL */}
      {showAddPersonnel && (
        <form onSubmit={handleRegisterPersonnel} style={{ background: '#ffffff', border: '2px solid #0f172a', padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0f172a' }}>Register New Personnel into {activeDept.name}</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
            <input type="text" placeholder="Full Name" value={newStaff.name} onChange={e => setNewStaff({ ...newStaff, name: e.target.value })} required style={{ padding: '8px', border: '1px solid #c7d9f5' }} />
            <input type="text" placeholder="Official Job Title" value={newStaff.title} onChange={e => setNewStaff({ ...newStaff, title: e.target.value })} style={{ padding: '8px', border: '1px solid #c7d9f5' }} />
            <input type="email" placeholder="Work Email" value={newStaff.email} onChange={e => setNewStaff({ ...newStaff, email: e.target.value })} style={{ padding: '8px', border: '1px solid #c7d9f5' }} />
          </div>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '10px' }}>
            <button type="button" onClick={() => setShowAddPersonnel(false)} style={{ background: '#f0f5ff', padding: '6px 14px', border: '1px solid #c7d9f5', cursor: 'pointer' }}>Cancel</button>
            <button type="submit" style={{ background: '#0f172a', color: '#fff', padding: '6px 14px', border: 'none', fontWeight: 800, cursor: 'pointer' }}>Register Personnel</button>
          </div>
        </form>
      )}

      {/* MAIN TWO-COLUMN CONTAINER */}
      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '20px' }}>

        {/* LEFT COLUMN: DIRECTORATE SELECTION LIST */}
        <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', borderBottom: '1px solid #c7d9f5', paddingBottom: '6px' }}>
            Agency Directorates
          </div>

          {NIHSA_DEPARTMENTS.map(dept => {
            const isSelected = dept.id === activeDept.id;

            return (
              <div
                key={dept.id}
                onClick={() => {
                  setActiveDept(dept);
                  setActiveUnit(dept.units[0] || null);
                  setCurrentLevel('DEPT');
                }}
                style={{
                  background: isSelected ? '#f0f9ff' : 'transparent',
                  border: isSelected ? '1.5px solid #0284c7' : '1px solid #e2e8f0',
                  padding: '10px 12px',
                  cursor: 'pointer',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0f172a' }}>{dept.code} — {dept.name}</div>
                  <div style={{ fontSize: '0.68rem', color: '#64748b' }}>{dept.director}</div>
                </div>
                <ChevronRight size={14} color={isSelected ? '#0284c7' : '#cbd5e1'} />
              </div>
            );
          })}
        </div>

        {/* RIGHT COLUMN: DYNAMIC LEVEL VIEW PAGE (DEPT / UNIT / TABLE) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

          <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>

            {/* HEADER: TRANSITIONED TITLE & SECTION HEAD NAME */}
            <div style={{ borderBottom: '1px solid #c7d9f5', paddingBottom: '16px' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#0284c7', textTransform: 'uppercase' }}>
                {currentLevel} View Page
              </div>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', fontFamily: 'var(--font-serif)', marginTop: '2px' }}>
                {currentLevel === 'DEPT' && `${activeDept.code} — ${activeDept.name}`}
                {currentLevel === 'UNIT' && `📑 ${activeUnit?.name}`}
                {currentLevel === 'TABLE' && `📋 ${activeTable?.name}`}
              </h1>
              <p style={{ fontSize: '0.85rem', color: '#334155', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Crown size={16} color="#d97706" /> {activeHeadTitle}: <strong style={{ color: '#0f172a' }}>{activeHeadName}</strong>
              </p>
            </div>

            {/* SECTION 1: HIERARCHICAL MINI-DIAGRAM TREE (TRANSITIONS PER LEVEL; DISAPPEARS ON TABLE LEVEL) */}
            {currentLevel !== 'TABLE' && (
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', padding: '16px', borderRadius: '8px' }}>
                <h3 style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0f172a', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Layers size={16} color="#0284c7" /> Hierarchical Tree Structure ({currentLevel === 'DEPT' ? 'Units & Desks' : 'Desks under Unit'})
                </h3>

                {/* LEVEL 1: DEPARTMENT VIEW HIERARCHY TREE */}
                {currentLevel === 'DEPT' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {activeDept.units.map(unit => (
                      <div key={unit.id} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <div
                          onClick={() => {
                            setActiveUnit(unit);
                            setCurrentLevel('UNIT');
                          }}
                          style={{
                            background: activeUnit?.id === unit.id ? '#f0f9ff' : '#ffffff',
                            border: activeUnit?.id === unit.id ? '2px solid #0284c7' : '1px solid #cbd5e1',
                            padding: '10px 14px',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0f172a' }}>📑 {unit.name}</span>
                            <span style={{ fontSize: '0.7rem', color: '#64748b' }}>(Head: {unit.head})</span>
                          </div>
                          <span style={{ fontSize: '0.7rem', color: '#0284c7', fontWeight: 800 }}>Open Unit View &gt;</span>
                        </div>

                        {unit.tables && (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', paddingLeft: '24px' }}>
                            {unit.tables.map(tbl => (
                              <div
                                key={tbl.id}
                                onClick={() => {
                                  setActiveUnit(unit);
                                  setActiveTable(tbl);
                                  setCurrentLevel('TABLE');
                                }}
                                style={{
                                  background: '#ffffff',
                                  border: '1px solid #e2e8f0',
                                  padding: '6px 12px',
                                  borderRadius: '4px',
                                  cursor: 'pointer',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  fontSize: '0.75rem'
                                }}
                              >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                  <CornerDownRight size={12} color="#94a3b8" />
                                  <span style={{ fontWeight: 700, color: '#0f172a' }}>📋 {tbl.name}</span>
                                  <span style={{ color: '#0284c7' }}>({tbl.officer})</span>
                                </div>
                                <span style={{ color: '#94a3b8', fontSize: '0.68rem' }}>Inspect Desk &gt;</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* LEVEL 2: UNIT VIEW HIERARCHY TREE (SHOWS DESKS UNDER THIS UNIT) */}
                {currentLevel === 'UNIT' && activeUnit?.tables && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ fontSize: '0.78rem', fontWeight: 800, color: '#0284c7', marginBottom: '4px' }}>
                      Operational Desks & Tables under {activeUnit.name}:
                    </div>
                    {activeUnit.tables.map(tbl => (
                      <div
                        key={tbl.id}
                        onClick={() => {
                          setActiveTable(tbl);
                          setCurrentLevel('TABLE');
                        }}
                        style={{
                          background: '#ffffff',
                          border: '1px solid #cbd5e1',
                          padding: '8px 14px',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          fontSize: '0.8rem'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontWeight: 800, color: '#0f172a' }}>📋 {tbl.name}</span>
                          <span style={{ fontSize: '0.7rem', color: '#0284c7' }}>(Officer in Charge: {tbl.officer})</span>
                        </div>
                        <span style={{ color: '#0284c7', fontSize: '0.72rem', fontWeight: 800 }}>Inspect Desk View &gt;</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* SECTION 2: REPORT TITLES ONLY (VARYING PER LEVEL; CLICK TO OPEN EXCEL VIEWER MODAL) */}
            <div>
              <h3 style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <FileText size={16} color="#0284c7" /> {currentLevel} Reports ({activeReportsList.length}) — Click title to view Excel sheet
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {activeReportsList.length > 0 ? (
                  activeReportsList.map(rpt => (
                    <div
                      key={rpt.id}
                      onClick={() => setSelectedReportForExcel(rpt)}
                      style={{
                        background: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        padding: '10px 14px',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0284c7' }}>
                        📄 {rpt.title}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span>{rpt.authorName} • {rpt.timestamp}</span>
                        <TableIcon size={14} color="#0284c7" />
                      </div>
                    </div>
                  ))
                ) : (
                  <div style={{ fontSize: '0.78rem', color: '#94a3b8', padding: '10px' }}>No reports published yet under this section level.</div>
                )}
              </div>
            </div>

            {/* SECTION 3: PERSONNEL ROSTER HORIZONTAL SCROLLING BAR (VARYING PER LEVEL) */}
            <div>
              <h3 style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Users size={16} color="#0284c7" /> {currentLevel} Personnel Roster ({activePersonnelList.length})
              </h3>
              <div style={{
                display: 'flex',
                gap: '14px',
                overflowX: 'auto',
                paddingBottom: '10px',
                scrollbarWidth: 'thin'
              }}>
                {activePersonnelList.map(u => (
                  <div
                    key={u.id}
                    style={{
                      minWidth: '200px',
                      background: '#f8fafc',
                      border: '1px solid #cbd5e1',
                      borderRadius: '8px',
                      padding: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      flexShrink: 0
                    }}
                  >
                    <img src={u.avatar} alt={u.name} style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }} />
                    <div>
                      <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0f172a' }}>{u.name}</div>
                      <div style={{ fontSize: '0.68rem', color: '#64748b' }}>{u.title} ({u.role})</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* EXCEL SHEET VIEWER MODAL */}
      {selectedReportForExcel && (
        <NihsaExcelViewerModal
          report={selectedReportForExcel}
          onClose={() => setSelectedReportForExcel(null)}
        />
      )}

    </div>
  );
}
