import React, { useState } from 'react';
import {
  Table as TableIcon,
  PlusCircle,
  FileText,
  Building2,
  CheckCircle2,
  Trash2,
  Layers,
  Globe,
  Plus,
  Copy,
  Edit,
  Lock
} from 'lucide-react';
import { INITIAL_REPORT_FORMATS } from '../services/nihsaData';

export default function NihsaFormatBuilderPage({ currentUser, formats, onAddFormat, onUpdateFormat }) {
  const [formatTitle, setFormatTitle] = useState('');
  const [formatPurpose, setFormatPurpose] = useState('DATA_REQUEST_ONLY'); // REPORT_ONLY | DATA_REQUEST_ONLY | BOTH
  const [formatDesc, setFormatDesc] = useState('');

  // Default ONLY column is fixed '#' column, so user-added list starts 100% EMPTY!
  const [columnList, setColumnList] = useState([]);
  const [newColName, setNewColName] = useState('');

  // Edit Mode State (When author or superior clicks to edit an existing template)
  const [editingFormatId, setEditingFormatId] = useState(null);

  const activeFormats = formats || INITIAL_REPORT_FORMATS;

  const isAuthorOrSuperior = (fmt) => {
    if (!currentUser) return false;
    // DG and ITC superior over everyone
    if (currentUser.role === 'DG' || currentUser.role === 'ITC') return true;
    // Director superior over their department
    if (currentUser.role === 'DIRECTOR' && currentUser.departmentCode === fmt.createdDept) return true;
    // Original author can edit
    if (fmt.author === currentUser.name) return true;
    return false;
  };

  const handleAddColumn = () => {
    if (!newColName.trim()) return;

    // Check for duplicate column names within the format
    if (columnList.some(c => c.toLowerCase() === newColName.trim().toLowerCase())) {
      alert('Column name already exists in this table format.');
      return;
    }

    setColumnList([...columnList, newColName.trim()]);
    setNewColName('');
  };

  const handleRemoveColumn = (index) => {
    setColumnList(columnList.filter((_, idx) => idx !== index));
  };

  const handleCopyTemplate = (fmt) => {
    // Anyone can copy to create a new format
    let copyTitle = `${fmt.title} (Copy)`;
    let counter = 1;
    while (activeFormats.some(f => f.title.toLowerCase().trim() === copyTitle.toLowerCase().trim())) {
      counter++;
      copyTitle = `${fmt.title} (Copy ${counter})`;
    }

    setEditingFormatId(null);
    setFormatTitle(copyTitle);
    setFormatPurpose(fmt.purpose || 'DATA_REQUEST_ONLY');
    setFormatDesc(fmt.description || '');
    // Copy columns excluding initial '#' if present
    const colsToCopy = fmt.columns.filter(c => c !== '#');
    setColumnList(colsToCopy);
    alert(`Copied columns from "${fmt.title}". Modify details and save as a new format.`);
  };

  const handleStartEditTemplate = (fmt) => {
    if (!isAuthorOrSuperior(fmt)) {
      alert('🔒 Permission Denied: Only the author or supervisory superiors (DG, ITC, Director) can edit this format.');
      return;
    }
    setEditingFormatId(fmt.id);
    setFormatTitle(fmt.title);
    setFormatPurpose(fmt.purpose || 'DATA_REQUEST_ONLY');
    setFormatDesc(fmt.description || '');
    setColumnList(fmt.columns.filter(c => c !== '#'));
  };

  const handleSaveFormat = (e) => {
    e.preventDefault();
    const cleanTitle = formatTitle.trim();
    if (!cleanTitle) return;

    if (columnList.length === 0) {
      alert('Please add at least one column besides the default number (#) column.');
      return;
    }

    // CHECK FOR DUPLICATE FORMAT NAMES
    const duplicate = activeFormats.some(f =>
      f.id !== editingFormatId && f.title.toLowerCase().trim() === cleanTitle.toLowerCase()
    );

    if (duplicate) {
      alert(`❌ Format name "${cleanTitle}" already exists! Names cannot repeat. Please use a unique format title.`);
      return;
    }

    if (editingFormatId) {
      // Update existing format (Author/Superior)
      if (onUpdateFormat) {
        onUpdateFormat(editingFormatId, {
          title: cleanTitle,
          purpose: formatPurpose,
          description: formatDesc,
          columns: ['#', ...columnList]
        });
      }
      alert(`Format "${cleanTitle}" updated successfully!`);
    } else {
      // Create new format
      const newFormat = {
        id: `FMT-${Date.now()}`,
        code: `FMT-${cleanTitle.toUpperCase().replace(/\s+/g, '_')}`,
        title: cleanTitle,
        purpose: formatPurpose,
        category: formatPurpose === 'REPORT_ONLY' ? 'GENERAL_REPORT' : 'HYDROLOGICAL_DATA',
        description: formatDesc || 'Standard agency reporting template.',
        createdDept: currentUser.departmentCode || 'HGIS',
        author: currentUser.name,
        columns: ['#', ...columnList],
        sampleRows: [
          ['1', ...columnList.map(c => `Sample ${c}`)]
        ]
      };

      onAddFormat(newFormat);
      alert(`Format "${cleanTitle}" saved universally for everyone!`);
    }

    // Reset Form
    setEditingFormatId(null);
    setFormatTitle('');
    setFormatDesc('');
    setColumnList([]);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

      {/* HEADER BAR */}
      <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '20px 24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', fontFamily: 'var(--font-serif)', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <TableIcon size={24} color="#0284c7" /> Universal Report Format Builder
          </h1>
          <p style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '2px' }}>
            Default column is Number (#) • Add custom columns • Set purpose (Report vs Data Request) • Duplicate names prohibited.
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>

        {/* LEFT COLUMN: FORMAT TABLE BUILDER */}
        <form onSubmit={handleSaveFormat} style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #c7d9f5', paddingBottom: '10px' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
              <PlusCircle size={18} color="#0284c7" /> {editingFormatId ? 'Edit Format Template' : 'Create Format Template'}
            </h2>
            {editingFormatId && (
              <button
                type="button"
                onClick={() => {
                  setEditingFormatId(null);
                  setFormatTitle('');
                  setColumnList([]);
                }}
                style={{ background: '#f0f5ff', border: '1px solid #c7d9f5', padding: '2px 8px', fontSize: '0.72rem', cursor: 'pointer' }}
              >
                Cancel Editing
              </button>
            )}
          </div>

          {/* UNIQUE FORMAT TITLE INPUT */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0f172a' }}>Format Title (Must be Unique):</label>
            <input
              type="text"
              placeholder="e.g. River Gauge Height Monitoring Sheet"
              value={formatTitle}
              onChange={e => setFormatTitle(e.target.value)}
              required
              style={{ padding: '8px', fontSize: '0.82rem', border: '1px solid #c7d9f5' }}
            />
          </div>

          {/* FORMAT PURPOSE SELECTOR (REPORT ONLY | DATA REQUEST ONLY | BOTH) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0f172a' }}>Format Purpose:</label>
            <select value={formatPurpose} onChange={e => setFormatPurpose(e.target.value)} style={{ padding: '8px', fontSize: '0.82rem', border: '1px solid #c7d9f5', fontWeight: 800 }}>
              <option value="DATA_REQUEST_ONLY">📊 For Data Request Only</option>
              <option value="REPORT_ONLY">📄 For Report Only</option>
              <option value="BOTH">🌐 Both Report & Data Request</option>
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0f172a' }}>Description & Filling Guidelines:</label>
            <textarea
              placeholder="Instructions for filling this format..."
              value={formatDesc}
              onChange={e => setFormatDesc(e.target.value)}
              rows={2}
              style={{ padding: '8px', fontSize: '0.82rem', border: '1px solid #c7d9f5', fontFamily: 'inherit' }}
            />
          </div>

          {/* DYNAMIC COLUMN BUILDER */}
          <div style={{ border: '2px solid #0284c7', padding: '14px', background: '#f0f9ff', borderRadius: '6px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <label style={{ fontSize: '0.78rem', fontWeight: 800, color: '#0f172a' }}>Add Columns to Table:</label>
            
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="text"
                placeholder="Column Title (e.g. Water Level)"
                value={newColName}
                onChange={e => setNewColName(e.target.value)}
                style={{ flex: 1, padding: '6px 10px', fontSize: '0.78rem', border: '1px solid #c7d9f5' }}
              />
              <button
                type="button"
                onClick={handleAddColumn}
                style={{ background: '#0284c7', color: '#fff', border: 'none', padding: '6px 14px', fontSize: '0.75rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <Plus size={14} /> Add Column
              </button>
            </div>

            {/* LIVE TABLE GRID PREVIEW (BY DEFAULT ONLY HAS # COLUMN) */}
            <div style={{ border: '1px solid #cbd5e1', overflowX: 'auto', background: '#ffffff', marginTop: '6px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.75rem' }}>
                <thead>
                  <tr style={{ background: '#e2e8f0', color: '#0f172a' }}>
                    <th style={{ padding: '8px', width: '40px', borderRight: '1px solid #cbd5e1', textAlign: 'center', background: '#cbd5e1' }}>#</th>
                    {columnList.map((col, idx) => (
                      <th key={idx} style={{ padding: '8px 10px', borderRight: '1px solid #cbd5e1', fontWeight: 800, textAlign: 'left' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span>{col}</span>
                          <button type="button" onClick={() => handleRemoveColumn(idx)} style={{ background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer', padding: 0 }}>
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ background: '#f8fafc' }}>
                    <td style={{ padding: '6px', textAlign: 'center', fontWeight: 800, background: '#f1f5f9' }}>1</td>
                    {columnList.length > 0 ? columnList.map((_, idx) => (
                      <td key={idx} style={{ padding: '6px 10px', borderRight: '1px solid #cbd5e1', color: '#94a3b8' }}>
                        [Cell Input]
                      </td>
                    )) : (
                      <td style={{ padding: '6px 10px', color: '#94a3b8', italic: 'true' }}>
                        (No columns added yet. Type column title above and click "+ Add Column")
                      </td>
                    )}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <button type="submit" style={{ background: '#0f172a', color: '#ffffff', border: 'none', padding: '10px', fontSize: '0.82rem', fontWeight: 800, cursor: 'pointer' }}>
            {editingFormatId ? 'Save Changes to Template' : 'Save Universal Format for Everyone'}
          </button>
        </form>

        {/* RIGHT COLUMN: PUBLISHED TEMPLATES DIRECTORY (COPY & EDIT CONTROLS) */}
        <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #c7d9f5', paddingBottom: '10px' }}>
            <Globe size={18} color="#0284c7" /> Published Templates ({activeFormats.length})
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {activeFormats.map(fmt => {
              const canEdit = isAuthorOrSuperior(fmt);

              return (
                <div key={fmt.id} style={{ background: '#f0f9ff', border: '1px solid #bae6fd', padding: '14px', borderRadius: '6px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ fontSize: '0.68rem', fontWeight: 900, background: '#0284c7', color: '#fff', padding: '2px 6px' }}>{fmt.code}</span>
                      <span style={{ fontSize: '0.65rem', background: fmt.purpose === 'REPORT_ONLY' ? '#0f172a' : '#d97706', color: '#fff', padding: '2px 6px', fontWeight: 800 }}>
                        {fmt.purpose === 'REPORT_ONLY' ? 'REPORT ONLY' : fmt.purpose === 'BOTH' ? 'REPORT & DATA' : 'DATA REQUEST ONLY'}
                      </span>
                    </div>

                    <div style={{ display: 'flex', gap: '6px' }}>
                      {/* ANYONE CAN COPY TEMPLATE */}
                      <button
                        onClick={() => handleCopyTemplate(fmt)}
                        style={{ background: '#ffffff', color: '#0284c7', border: '1px solid #c7d9f5', padding: '2px 8px', fontSize: '0.7rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                      >
                        <Copy size={12} /> Copy
                      </button>

                      {/* EDIT TEMPLATE (AUTHOR OR SUPERIORS ONLY) */}
                      {canEdit ? (
                        <button
                          onClick={() => handleStartEditTemplate(fmt)}
                          style={{ background: '#0f172a', color: '#ffffff', border: 'none', padding: '2px 8px', fontSize: '0.7rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                        >
                          <Edit size={12} /> Edit Columns
                        </button>
                      ) : (
                        <span style={{ fontSize: '0.65rem', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '2px' }}>
                          <Lock size={10} /> Author Only
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>{fmt.title}</h3>
                  {fmt.description && <p style={{ fontSize: '0.78rem', color: '#475569', margin: 0 }}>{fmt.description}</p>}

                  <div style={{ borderTop: '1px solid #e0f2fe', paddingTop: '6px', fontSize: '0.72rem', color: '#0369a1', fontWeight: 700 }}>
                    Columns: {fmt.columns.join(' | ')}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
