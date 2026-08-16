import React from 'react';
import {
  FileText,
  Table as TableIcon,
  Download,
  X,
  Building2,
  Calendar,
  User,
  CheckCircle2,
  Share2,
  Printer
} from 'lucide-react';

export default function NihsaExcelViewerModal({ report, onClose }) {
  if (!report) return null;

  const hasExcel = report.excelData && report.excelData.headers && report.excelData.rows;

  const downloadCSV = () => {
    if (!hasExcel) return;
    const headers = report.excelData.headers.join(',');
    const rows = report.excelData.rows.map(row => row.join(',')).join('\n');
    const csvContent = "data:text/csv;charset=utf-8," + headers + "\n" + rows;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${report.title.replace(/\s+/g, '_')}_Spreadsheet.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
      <div style={{ background: '#ffffff', border: '2px solid #0f172a', maxWidth: '900px', width: '100%', maxHeight: '92vh', display: 'flex', flexDirection: 'column', boxShadow: '0 25px 60px rgba(0,0,0,0.4)', borderRadius: '4px', overflow: 'hidden' }}>

        {/* EXCEL TOP BAR */}
        <div style={{ background: '#0284c7', color: '#ffffff', padding: '14px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <TableIcon size={22} color="#ffffff" />
            <div>
              <span style={{ fontSize: '0.65rem', background: '#0f172a', color: '#38bdf8', padding: '2px 6px', fontWeight: 900, textTransform: 'uppercase' }}>
                NIHSA Excel Spreadsheet Sheet
              </span>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 800, margin: 0, fontFamily: 'var(--font-serif)' }}>{report.title}</h2>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button onClick={downloadCSV} style={{ background: '#ffffff', color: '#0284c7', border: 'none', padding: '6px 14px', fontSize: '0.75rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Download size={14} /> Download Excel / CSV
            </button>
            <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#ffffff', cursor: 'pointer' }}>
              <X size={22} />
            </button>
          </div>
        </div>

        {/* METADATA STRIP */}
        <div style={{ background: '#f0f5ff', borderBottom: '1px solid #c7d9f5', padding: '12px 20px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem', color: '#475569' }}>
          <div>
            Format / Template: <strong style={{ color: '#0f172a' }}>{report.formatTitle || 'Standard Telemetry Grid'}</strong> • Author: <strong>{report.authorName}</strong> ({report.authorRole})
          </div>
          <div>
            Directorate: <strong>{report.departmentName}</strong> • Timestamp: {report.timestamp}
          </div>
        </div>

        {/* SPREADSHEET CONTAINER */}
        <div style={{ padding: '20px', overflowY: 'auto', flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>

          {/* REPORT DESCRIPTION */}
          <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', padding: '14px', borderRadius: '6px', fontSize: '0.85rem', color: '#0f172a', lineHeight: '1.5' }}>
            <strong style={{ color: '#0284c7' }}>Description & Analysis Notes:</strong> {report.content}
          </div>

          {/* EXCEL GRID TABLE */}
          {hasExcel ? (
            <div style={{ border: '2px solid #cbd5e1', overflowX: 'auto', background: '#ffffff' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', fontFamily: 'monospace' }}>
                <thead>
                  <tr style={{ background: '#f1f5f9', borderBottom: '2px solid #0f172a', color: '#0f172a' }}>
                    <th style={{ padding: '8px 10px', width: '40px', background: '#e2e8f0', borderRight: '1px solid #cbd5e1', textAlign: 'center' }}>#</th>
                    {report.excelData.headers.map((col, idx) => (
                      <th key={idx} style={{ padding: '8px 12px', borderRight: '1px solid #cbd5e1', textTransform: 'uppercase', fontWeight: 800, textAlign: 'left', background: '#e2e8f0' }}>
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {report.excelData.rows.map((row, rIdx) => (
                    <tr key={rIdx} style={{ borderBottom: '1px solid #cbd5e1', background: rIdx % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                      <td style={{ padding: '8px 10px', background: '#f1f5f9', borderRight: '1px solid #cbd5e1', textAlign: 'center', fontWeight: 800, color: '#64748b' }}>
                        {rIdx + 1}
                      </td>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} style={{ padding: '8px 12px', borderRight: '1px solid #cbd5e1', color: '#0f172a' }}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div style={{ fontSize: '0.82rem', color: '#64748b', padding: '20px', textAlign: 'center', background: '#f8fafc', border: '1px dashed #cbd5e1' }}>
              No structured spreadsheet grid attached. (Text submission only)
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div style={{ background: '#f0f5ff', borderTop: '1px solid #c7d9f5', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.72rem', color: '#64748b' }}>Validation Status: <strong style={{ color: '#16a34a' }}>✓ VERIFIED NIHSA DATASET</strong></span>
          <button onClick={onClose} style={{ background: '#0f172a', color: '#ffffff', border: 'none', padding: '6px 16px', fontSize: '0.78rem', fontWeight: 800, cursor: 'pointer' }}>Close Sheet</button>
        </div>

      </div>
    </div>
  );
}
