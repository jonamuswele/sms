import React, { useState } from 'react';
import {
  Upload,
  FileText,
  Building2,
  Table as TableIcon,
  Globe,
  Lock,
  Users,
  CheckCircle2,
  AlertCircle,
  FileSpreadsheet,
  PlusCircle,
  Paperclip,
  CheckSquare,
  Square,
  X
} from 'lucide-react';
import { NIHSA_DEPARTMENTS, INITIAL_REPORT_FORMATS } from '../services/nihsaData';

export default function NihsaSubmissionsPage({
  currentUser,
  reports,
  formats,
  onAddReport,
  onUpdateReport,
  pendingRequests,
  onFulfillRequest
}) {
  const activeFormats = formats || INITIAL_REPORT_FORMATS;

  // Segregated Intake Tab: REPORT (Official Narrative Report) vs DATA (Hydrological Data Sheet)
  const [submissionCategory, setSubmissionCategory] = useState('DATA'); // DATA | REPORT
  const [inputMethod, setInputMethod] = useState('FILL_GRID'); // FILL_GRID | UPLOAD_EXCEL

  // Form State
  const [selectedFormatId, setSelectedFormatId] = useState(activeFormats[0]?.id || 'FMT-1');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [visibility, setVisibility] = useState('AGENCY_WIDE');
  const [selectedDeptCodes, setSelectedDeptCodes] = useState(['HGIS', 'ENG']);
  const [attachedFileName, setAttachedFileName] = useState('');

  // Interactive Excel Grid Data State
  const selectedFormat = activeFormats.find(f => f.id === selectedFormatId) || activeFormats[0];
  const [gridRows, setGridRows] = useState([
    selectedFormat ? selectedFormat.columns.map(c => '') : ['', '', '', '']
  ]);

  const handleFormatChange = (fmtId) => {
    setSelectedFormatId(fmtId);
    const fmt = activeFormats.find(f => f.id === fmtId);
    if (fmt) {
      setGridRows([fmt.columns.map(c => '')]);
      setTitle(`${fmt.title} - ${new Date().toLocaleDateString()}`);
    }
  };

  const handleCellChange = (rIdx, cIdx, val) => {
    const newRows = [...gridRows];
    newRows[rIdx][cIdx] = val;
    setGridRows(newRows);
  };

  const handleAddGridRow = () => {
    setGridRows([...gridRows, selectedFormat.columns.map(c => '')]);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) setAttachedFileName(file.name);
  };

  const toggleDeptCode = (code) => {
    if (selectedDeptCodes.includes(code)) {
      setSelectedDeptCodes(selectedDeptCodes.filter(c => c !== code));
    } else {
      setSelectedDeptCodes([...selectedDeptCodes, code]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !content) return;

    const newReport = {
      id: `RPT-${Date.now()}`,
      formatId: submissionCategory === 'DATA' ? selectedFormatId : null,
      formatTitle: submissionCategory === 'DATA' ? selectedFormat.title : 'Narrative Report',
      title,
      category: submissionCategory === 'DATA' ? 'HYDROLOGICAL_DATA' : 'GENERAL_REPORT',
      departmentId: currentUser.departmentId || 'HGIS',
      departmentName: currentUser.departmentName || 'HGIS — Hydro-Geo Info',
      authorName: currentUser.name,
      authorRole: currentUser.role,
      timestamp: 'Just Now',
      status: 'VALIDATED',
      visibility,
      allowedDepartments: visibility === 'SELECTED_DEPTS' ? selectedDeptCodes : [],
      content,
      excelData: submissionCategory === 'DATA' ? {
        headers: selectedFormat.columns,
        rows: gridRows.filter(r => r.some(cell => cell.trim() !== ''))
      } : null,
      attachments: attachedFileName ? [{ name: attachedFileName }] : []
    };

    onAddReport(newReport);
    setTitle('');
    setContent('');
    setAttachedFileName('');
    if (submissionCategory === 'DATA') {
      setGridRows([selectedFormat.columns.map(c => '')]);
    }
    alert(`Published ${submissionCategory === 'DATA' ? 'Hydrological Data Sheet' : 'Official Report'} with selected visibility controls!`);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* HEADER STRIP WITH SEGREGATION TABS */}
      <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '20px 24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', fontFamily: 'var(--font-serif)', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Upload size={24} color="#0284c7" /> Submissions Portal (Segregated Data & Reports)
          </h1>
          <p style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '2px' }}>
            Choose whether to submit a Structured Hydrological Data Sheet or an Official Narrative Report.
          </p>
        </div>

        {/* SEGREGATED INTAKE CATEGORY TOGGLES */}
        <div style={{ display: 'flex', gap: '6px', background: '#f0f5ff', padding: '4px', border: '1px solid #c7d9f5' }}>
          <button
            onClick={() => setSubmissionCategory('DATA')}
            style={{
              background: submissionCategory === 'DATA' ? '#0284c7' : 'transparent',
              color: submissionCategory === 'DATA' ? '#ffffff' : '#334155',
              border: 'none',
              padding: '8px 16px',
              fontSize: '0.78rem',
              fontWeight: 800,
              cursor: 'pointer'
            }}
          >
            📊 Submit Hydrological Data Sheet
          </button>
          <button
            onClick={() => setSubmissionCategory('REPORT')}
            style={{
              background: submissionCategory === 'REPORT' ? '#0f172a' : 'transparent',
              color: submissionCategory === 'REPORT' ? '#ffffff' : '#334155',
              border: 'none',
              padding: '8px 16px',
              fontSize: '0.78rem',
              fontWeight: 800,
              cursor: 'pointer'
            }}
          >
            📄 Submit Official Narrative Report
          </button>
        </div>
      </div>

      {/* SUBMISSION FORM CONTAINER */}
      <form onSubmit={handleSubmit} style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
        
        {/* IF DATA: TEMPLATE FORMAT & INTAKE METHOD */}
        {submissionCategory === 'DATA' ? (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f0f9ff', padding: '14px', border: '1px solid #bae6fd', borderRadius: '6px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0f172a' }}>Select Report Format / Excel Template:</label>
                <select
                  value={selectedFormatId}
                  onChange={e => handleFormatChange(e.target.value)}
                  style={{ padding: '8px 12px', fontSize: '0.85rem', fontWeight: 800, border: '1px solid #0284c7', background: '#ffffff', marginTop: '4px', display: 'block', width: '100%' }}
                >
                  {activeFormats.map(fmt => (
                    <option key={fmt.id} value={fmt.id}>{fmt.code} — {fmt.title}</option>
                  ))}
                </select>
              </div>

              {/* INPUT METHOD SWITCHER */}
              <div style={{ display: 'flex', gap: '6px', background: '#ffffff', padding: '4px', border: '1px solid #c7d9f5' }}>
                <button
                  type="button"
                  onClick={() => setInputMethod('FILL_GRID')}
                  style={{ background: inputMethod === 'FILL_GRID' ? '#0f172a' : 'transparent', color: inputMethod === 'FILL_GRID' ? '#fff' : '#334155', border: 'none', padding: '6px 12px', fontSize: '0.72rem', fontWeight: 800, cursor: 'pointer' }}
                >
                  Fill Grid On-Platform
                </button>
                <button
                  type="button"
                  onClick={() => setInputMethod('UPLOAD_EXCEL')}
                  style={{ background: inputMethod === 'UPLOAD_EXCEL' ? '#0f172a' : 'transparent', color: inputMethod === 'UPLOAD_EXCEL' ? '#fff' : '#334155', border: 'none', padding: '6px 12px', fontSize: '0.72rem', fontWeight: 800, cursor: 'pointer' }}
                >
                  Upload Excel File
                </button>
              </div>
            </div>

            <input
              type="text"
              placeholder="Hydrological Data Submission Title"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
              style={{ padding: '8px', fontSize: '0.85rem', border: '1px solid #c7d9f5' }}
            />

            {inputMethod === 'FILL_GRID' ? (
              /* INTERACTIVE EXCEL GRID */
              <div style={{ border: '2px solid #0284c7', padding: '16px', background: '#ffffff', borderRadius: '6px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <TableIcon size={16} color="#0284c7" /> Interactive Excel Grid ({selectedFormat.columns.length} Columns)
                  </h3>
                  <button type="button" onClick={handleAddGridRow} style={{ background: '#0284c7', color: '#fff', border: 'none', padding: '4px 12px', fontSize: '0.72rem', fontWeight: 800, cursor: 'pointer' }}>
                    + Add Row
                  </button>
                </div>

                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem' }}>
                    <thead>
                      <tr style={{ background: '#f1f5f9', borderBottom: '2px solid #0f172a' }}>
                        <th style={{ padding: '6px', width: '30px', background: '#e2e8f0', textAlign: 'center' }}>#</th>
                        {selectedFormat.columns.map((col, cIdx) => (
                          <th key={cIdx} style={{ padding: '6px 10px', borderRight: '1px solid #cbd5e1', textAlign: 'left', background: '#e2e8f0', fontWeight: 800 }}>{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {gridRows.map((row, rIdx) => (
                        <tr key={rIdx} style={{ borderBottom: '1px solid #cbd5e1' }}>
                          <td style={{ padding: '6px', background: '#f1f5f9', textAlign: 'center', fontWeight: 800 }}>{rIdx + 1}</td>
                          {row.map((cellVal, cIdx) => (
                            <td key={cIdx} style={{ padding: '4px', borderRight: '1px solid #cbd5e1' }}>
                              <input
                                type="text"
                                value={cellVal}
                                placeholder={selectedFormat.sampleRows?.[0]?.[cIdx] || `Enter ${selectedFormat.columns[cIdx]}`}
                                onChange={e => handleCellChange(rIdx, cIdx, e.target.value)}
                                style={{ width: '100%', padding: '4px 6px', fontSize: '0.78rem', border: '1px solid #e2e8f0' }}
                              />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              /* UPLOAD FILE */
              <div style={{ background: '#f0f5ff', border: '2px dashed #0284c7', padding: '24px', textAlign: 'center', borderRadius: '6px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                <FileSpreadsheet size={36} color="#0284c7" />
                <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a' }}>
                  {attachedFileName ? `Uploaded Excel File: ${attachedFileName}` : 'Select or Drag & Drop Excel File (.xlsx, .csv)'}
                </div>
                <input type="file" id="excel-file-upload" onChange={handleFileUpload} accept=".xlsx,.csv,.xls" style={{ display: 'none' }} />
                <label htmlFor="excel-file-upload" style={{ background: '#0284c7', color: '#fff', padding: '8px 18px', fontSize: '0.78rem', fontWeight: 800, cursor: 'pointer', borderRadius: '4px' }}>Browse File</label>
              </div>
            )}
          </>
        ) : (
          /* IF OFFICIAL NARRATIVE REPORT */
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <input
              type="text"
              placeholder="Official Narrative Report Title"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
              style={{ padding: '8px', fontSize: '0.85rem', border: '1px solid #c7d9f5' }}
            />
          </div>
        )}

        {/* DESCRIPTION / CONTENT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0f172a' }}>
            {submissionCategory === 'DATA' ? 'Description & Methodology Notes:' : 'Report Content & Executive Summary:'}
          </label>
          <textarea
            placeholder="Type content..."
            value={content}
            onChange={e => setContent(e.target.value)}
            rows={5}
            required
            style={{ padding: '8px', fontSize: '0.82rem', border: '1px solid #c7d9f5', fontFamily: 'inherit' }}
          />
        </div>

        {/* CUSTOM VISIBILITY SELECTION */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', borderTop: '1px solid #c7d9f5', paddingTop: '14px' }}>
          <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0f172a' }}>Who else can see this submission?</label>
          <select value={visibility} onChange={e => setVisibility(e.target.value)} style={{ padding: '8px', fontSize: '0.8rem', border: '1px solid #c7d9f5' }}>
            <option value="AGENCY_WIDE">🌐 Agency-Wide (Public to all Staff)</option>
            <option value="DEPT_ONLY">🏢 Our Department Only ({currentUser.departmentName})</option>
            <option value="SELECTED_DEPTS">🎯 Selected Departments (Custom Access List)</option>
          </select>

          {visibility === 'SELECTED_DEPTS' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', marginTop: '6px', background: '#f8fafc', padding: '10px', border: '1px solid #e2e8f0' }}>
              {NIHSA_DEPARTMENTS.map(d => {
                const isChecked = selectedDeptCodes.includes(d.code);
                return (
                  <div
                    key={d.id}
                    onClick={() => toggleDeptCode(d.code)}
                    style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', cursor: 'pointer', color: isChecked ? '#0284c7' : '#64748b', fontWeight: isChecked ? 800 : 500 }}
                  >
                    <input type="checkbox" checked={isChecked} onChange={() => {}} />
                    <span>{d.code} — {d.name}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <button type="submit" style={{ background: '#0f172a', color: '#ffffff', border: 'none', padding: '12px', fontSize: '0.85rem', fontWeight: 800, cursor: 'pointer', marginTop: '6px' }}>
          Publish {submissionCategory === 'DATA' ? 'Hydrological Data Sheet' : 'Official Report'}
        </button>
      </form>

    </div>
  );
}
