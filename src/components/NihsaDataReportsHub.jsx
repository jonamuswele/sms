import React, { useState } from 'react';
import {
  FileText,
  Search,
  Filter,
  Download,
  Eye,
  ShieldCheck,
  Building2,
  Lock,
  Globe,
  Users,
  CheckCircle2,
  Calendar,
  User,
  Edit,
  Clock,
  Send,
  MessageSquare,
  Table as TableIcon,
  CornerDownRight,
  X
} from 'lucide-react';
import { NIHSA_DEPARTMENTS } from '../services/nihsaData';
import NihsaExcelViewerModal from './NihsaExcelViewerModal';

export default function NihsaDataReportsHub({
  currentUser,
  reports,
  messages,
  onUpdateReport,
  onDeleteReport,
  onAddReport
}) {
  const [activeHubTab, setActiveHubTab] = useState('REPORTS'); // REPORTS | DATA_SHEETS | MY_REPORTS | MY_MESSAGES
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDeptFilter, setSelectedDeptFilter] = useState('ALL');

  // Selected Report for Excel Viewer Modal
  const [selectedReportForExcel, setSelectedReportForExcel] = useState(null);

  // Respond to Specific Report Modal State
  const [respondingToReport, setRespondingToReport] = useState(null);
  const [responseTitle, setResponseTitle] = useState('');
  const [responseContent, setResponseContent] = useState('');
  const [responseVisibility, setResponseVisibility] = useState('AGENCY_WIDE');

  // Edit Report State
  const [editingReport, setEditingReport] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');

  // Edit Message State
  const [editingMessage, setEditingMessage] = useState(null);
  const [editMsgDetails, setEditMsgDetails] = useState('');

  // Check visibility for all agency reports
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

  const filteredItems = reports.filter(r => {
    if (!isReportVisible(r)) return false;

    const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          r.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          r.authorName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDept = selectedDeptFilter === 'ALL' || r.departmentId === selectedDeptFilter;

    if (activeHubTab === 'REPORTS' && r.category === 'HYDROLOGICAL_DATA') return false;
    if (activeHubTab === 'DATA_SHEETS' && r.category !== 'HYDROLOGICAL_DATA') return false;

    return matchesSearch && matchesDept;
  });

  const myReports = reports.filter(r => r.authorName === currentUser.name || r.departmentId === currentUser.departmentId);

  const mySentMessages = (messages || []).map((m, idx) => ({
    ...m,
    isEditable: idx === 0 || m.timestamp === 'Just Now'
  }));

  const handleSaveReportResponse = (e) => {
    e.preventDefault();
    if (!respondingToReport || !responseContent) return;

    if (onAddReport) {
      const newResponse = {
        id: `RPT-RESP-${Date.now()}`,
        title: responseTitle || `Response to: ${respondingToReport.title}`,
        category: 'GENERAL_REPORT',
        departmentId: currentUser.departmentId || 'HGIS',
        departmentName: currentUser.departmentName || 'HGIS — Hydro-Geo Info',
        authorName: currentUser.name,
        authorRole: currentUser.role,
        timestamp: 'Just Now',
        status: 'VALIDATED',
        visibility: responseVisibility,
        content: `Response attached to "${respondingToReport.title}":\n${responseContent}`
      };
      onAddReport(newResponse);
    }

    alert('Response published and linked to report!');
    setRespondingToReport(null);
    setResponseTitle('');
    setResponseContent('');
  };

  const handleSaveReportEdit = (e) => {
    e.preventDefault();
    if (!editingReport) return;
    onUpdateReport(editingReport.id, { title: editTitle, content: editContent });
    setEditingReport(null);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

      {/* TOP HUB HEADER */}
      <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '20px 24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', fontFamily: 'var(--font-serif)', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FileText size={24} color="#0284c7" /> Segregated Repository (Reports & Data Sheets)
          </h1>
          <p style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '2px' }}>
            Segregated Narrative Reports & Excel Data Sheets • Post Standalone Reports or Respond to Existing Reports.
          </p>
        </div>

        {/* SEGREGATED SUB-TABS */}
        <div style={{ display: 'flex', gap: '6px', background: '#f0f5ff', padding: '4px', border: '1px solid #c7d9f5' }}>
          <button
            onClick={() => setActiveHubTab('REPORTS')}
            style={{
              background: activeHubTab === 'REPORTS' ? '#0f172a' : 'transparent',
              color: activeHubTab === 'REPORTS' ? '#ffffff' : '#334155',
              border: 'none',
              padding: '8px 14px',
              fontSize: '0.76rem',
              fontWeight: 800,
              cursor: 'pointer'
            }}
          >
            📄 Official Reports
          </button>
          <button
            onClick={() => setActiveHubTab('DATA_SHEETS')}
            style={{
              background: activeHubTab === 'DATA_SHEETS' ? '#0284c7' : 'transparent',
              color: activeHubTab === 'DATA_SHEETS' ? '#ffffff' : '#334155',
              border: 'none',
              padding: '8px 14px',
              fontSize: '0.76rem',
              fontWeight: 800,
              cursor: 'pointer'
            }}
          >
            📊 Hydrological Data Sheets
          </button>
          <button
            onClick={() => setActiveHubTab('MY_REPORTS')}
            style={{
              background: activeHubTab === 'MY_REPORTS' ? '#0f172a' : 'transparent',
              color: activeHubTab === 'MY_REPORTS' ? '#ffffff' : '#334155',
              border: 'none',
              padding: '8px 14px',
              fontSize: '0.76rem',
              fontWeight: 800,
              cursor: 'pointer'
            }}
          >
            My Department Reports ({myReports.length})
          </button>
        </div>
      </div>

      {/* SEARCH & FILTERS STRIP */}
      {(activeHubTab === 'REPORTS' || activeHubTab === 'DATA_SHEETS') && (
        <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '14px 20px', display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ position: 'relative', flexGrow: 1, maxWidth: '400px' }}>
            <Search size={16} color="#94a3b8" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder={`Search ${activeHubTab === 'REPORTS' ? 'official reports' : 'data sheets'} by title, author, or keyword...`}
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{ width: '100%', padding: '8px 12px 8px 36px', fontSize: '0.8rem', border: '1px solid #c7d9f5', background: '#f0f5ff' }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748b' }}>Filter Directorate:</span>
            <select
              value={selectedDeptFilter}
              onChange={e => setSelectedDeptFilter(e.target.value)}
              style={{ padding: '6px 12px', fontSize: '0.78rem', border: '1px solid #c7d9f5', background: '#ffffff' }}
            >
              <option value="ALL">All Directorates</option>
              {NIHSA_DEPARTMENTS.map(d => (
                <option key={d.id} value={d.id}>{d.code} — {d.name}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* ITEM FEED (REPORTS OR DATA SHEETS) */}
      {(activeHubTab === 'REPORTS' || activeHubTab === 'DATA_SHEETS') && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {filteredItems.map(item => (
            <div
              key={item.id}
              style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ background: item.category === 'HYDROLOGICAL_DATA' ? '#0284c7' : '#0f172a', color: '#fff', padding: '2px 8px', fontSize: '0.68rem', fontWeight: 900 }}>
                    {item.category === 'HYDROLOGICAL_DATA' ? '📊 HYDRO DATA' : '📄 NARRATIVE REPORT'}
                  </span>
                  <span style={{ background: '#f0f5ff', color: '#0f172a', border: '1px solid #c7d9f5', padding: '2px 8px', fontSize: '0.68rem', fontWeight: 800 }}>{item.visibility}</span>
                </div>
                <span style={{ fontSize: '0.72rem', color: '#64748b', fontFamily: 'monospace' }}>{item.timestamp}</span>
              </div>

              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', cursor: 'pointer' }} onClick={() => setSelectedReportForExcel(item)}>
                {item.title}
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#334155', lineHeight: '1.5' }}>{item.content}</p>

              {/* ACTION BUTTONS (VIEW SHEET & RESPOND TO THIS REPORT) */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #c7d9f5', paddingTop: '10px', fontSize: '0.75rem', color: '#64748b' }}>
                <span>Author: <strong>{item.authorName}</strong> ({item.authorRole}) • Directorate: {item.departmentName}</span>
                
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => setSelectedReportForExcel(item)}
                    style={{ background: '#f0f5ff', color: '#0284c7', border: '1px solid #c7d9f5', padding: '4px 12px', fontSize: '0.72rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                  >
                    <TableIcon size={14} /> View Sheet
                  </button>
                  <button
                    onClick={() => {
                      setRespondingToReport(item);
                      setResponseTitle(`Response to: ${item.title}`);
                    }}
                    style={{ background: '#0f172a', color: '#ffffff', border: 'none', padding: '4px 12px', fontSize: '0.72rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                  >
                    <CornerDownRight size={14} color="#38bdf8" /> Respond to this Report
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB: MY REPORTS */}
      {activeHubTab === 'MY_REPORTS' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {myReports.map(item => (
            <div key={item.id} style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ background: '#0284c7', color: '#fff', padding: '2px 8px', fontSize: '0.68rem', fontWeight: 900 }}>{item.category}</span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => setSelectedReportForExcel(item)}
                    style={{ background: '#f0f5ff', color: '#0284c7', border: '1px solid #c7d9f5', padding: '4px 12px', fontSize: '0.72rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                  >
                    <TableIcon size={13} /> View Sheet
                  </button>
                  <button
                    onClick={() => {
                      setEditingReport(item);
                      setEditTitle(item.title);
                      setEditContent(item.content);
                    }}
                    style={{ background: '#f0f5ff', color: '#0284c7', border: '1px solid #c7d9f5', padding: '4px 12px', fontSize: '0.72rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                  >
                    <Edit size={13} /> Edit Report
                  </button>
                </div>
              </div>

              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>{item.title}</h3>
              <p style={{ fontSize: '0.85rem', color: '#334155', lineHeight: '1.6' }}>{item.content}</p>
            </div>
          ))}
        </div>
      )}

      {/* RESPOND TO A REPORT MODAL */}
      {respondingToReport && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(15, 23, 42, 0.7)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <form onSubmit={handleSaveReportResponse} style={{ background: '#ffffff', border: '2px solid #0f172a', maxWidth: '600px', width: '100%', padding: '24px', boxShadow: '0 20px 50px rgba(0,0,0,0.3)', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ borderBottom: '1px solid #c7d9f5', paddingBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CornerDownRight size={18} color="#0284c7" /> Respond to Report: {respondingToReport.title}
              </h3>
              <button type="button" onClick={() => setRespondingToReport(null)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}><X size={20} /></button>
            </div>

            <input type="text" value={responseTitle} onChange={e => setResponseTitle(e.target.value)} required style={{ padding: '8px', fontSize: '0.85rem', border: '1px solid #c7d9f5' }} />
            <textarea placeholder="Type counter-analysis, comments, or report response..." value={responseContent} onChange={e => setResponseContent(e.target.value)} rows={5} required style={{ padding: '8px', fontSize: '0.85rem', border: '1px solid #c7d9f5', fontFamily: 'inherit' }} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0f172a' }}>Response Visibility:</label>
              <select value={responseVisibility} onChange={e => setResponseVisibility(e.target.value)} style={{ padding: '6px', fontSize: '0.78rem', border: '1px solid #c7d9f5' }}>
                <option value="AGENCY_WIDE">🌐 Agency-Wide</option>
                <option value="DEPT_ONLY">🏢 Our Department Only</option>
              </select>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '6px' }}>
              <button type="button" onClick={() => setRespondingToReport(null)} style={{ background: '#f0f5ff', padding: '6px 14px', border: '1px solid #c7d9f5', cursor: 'pointer' }}>Cancel</button>
              <button type="submit" style={{ background: '#0f172a', color: '#fff', padding: '6px 14px', border: 'none', fontWeight: 800, cursor: 'pointer' }}>Publish Response</button>
            </div>
          </form>
        </div>
      )}

      {/* EXCEL SHEET VIEWER MODAL */}
      {selectedReportForExcel && (
        <NihsaExcelViewerModal
          report={selectedReportForExcel}
          onClose={() => setSelectedReportForExcel(null)}
        />
      )}

      {/* EDIT REPORT MODAL */}
      {editingReport && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(15, 23, 42, 0.7)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <form onSubmit={handleSaveReportEdit} style={{ background: '#ffffff', border: '2px solid #0f172a', maxWidth: '600px', width: '100%', padding: '24px', boxShadow: '0 20px 50px rgba(0,0,0,0.3)', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>Edit Report Details</h3>
            <input type="text" value={editTitle} onChange={e => setEditTitle(e.target.value)} required style={{ padding: '8px', fontSize: '0.85rem', border: '1px solid #c7d9f5' }} />
            <textarea value={editContent} onChange={e => setEditContent(e.target.value)} rows={5} required style={{ padding: '8px', fontSize: '0.85rem', border: '1px solid #c7d9f5', fontFamily: 'inherit' }} />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
              <button type="button" onClick={() => setEditingReport(null)} style={{ background: '#f0f5ff', padding: '6px 14px', border: '1px solid #c7d9f5', cursor: 'pointer' }}>Cancel</button>
              <button type="submit" style={{ background: '#0f172a', color: '#fff', padding: '6px 14px', border: 'none', fontWeight: 800, cursor: 'pointer' }}>Save Report Changes</button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
