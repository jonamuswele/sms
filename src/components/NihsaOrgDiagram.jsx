import React, { useState } from 'react';
import {
  Crown,
  Server,
  Building2,
  Layers,
  Table as TableIcon,
  ChevronRight,
  Code,
  ArrowRight
} from 'lucide-react';
import { NIHSA_DEPARTMENTS } from '../services/nihsaData';

export default function NihsaOrgDiagram({ currentUser, reports, messages, onNavigateToNode, isFullCanvas }) {
  // Active selected Department for expanding its standalone Unit blocks on the Home diagram
  const [selectedDeptId, setSelectedDeptId] = useState('HGIS');
  // Active selected Unit for expanding its standalone Table blocks on the Home diagram
  const [selectedUnitId, setSelectedUnitId] = useState('HGIS-UNIT-1');

  const isDG = currentUser?.role === 'DG';

  // Calculate unread notifications for any node (Dept, Unit, Table)
  const getNodeUnreadCounts = (nodeType, nodeId, deptCode) => {
    const nodeMessages = messages.filter(m => {
      if (m.status !== 'UNREAD') return false;

      if (nodeType === 'DEPT') {
        return m.recipientDept === deptCode || m.senderDept.includes(deptCode);
      }
      if (nodeType === 'UNIT') {
        return m.recipientUnit === nodeId;
      }
      if (nodeType === 'TABLE') {
        return m.recipientTable === nodeId;
      }
      return false;
    });

    return {
      greenMessages: nodeMessages.filter(m => m.type === 'MESSAGE').length,   // 🟢 Message = Green
      amberRequests: nodeMessages.filter(m => m.type === 'REQUEST').length,   // 🟠 Request = Amber
      redEmergencies: nodeMessages.filter(m => m.type === 'EMERGENCY').length // 🔴 Emergency = Red
    };
  };

  const selectedDeptObj = NIHSA_DEPARTMENTS.find(d => d.id === selectedDeptId) || NIHSA_DEPARTMENTS[0];
  const selectedUnitObj = selectedDeptObj.units.find(u => u.id === selectedUnitId) || selectedDeptObj.units[0];

  return (
    <div style={{
      width: '100%',
      height: '100%',
      minHeight: isFullCanvas ? 'calc(100vh - 84px)' : 'auto',
      background: '#ffffff',
      border: isFullCanvas ? 'none' : '1px solid #e2e8f0',
      borderRadius: isFullCanvas ? '0px' : '12px',
      padding: isFullCanvas ? '20px 28px' : '20px 24px',
      boxShadow: isFullCanvas ? 'none' : '0 4px 20px rgba(15, 23, 42, 0.04)',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      boxSizing: 'border-box'
    }}>

      {/* CLOUDFLARE STYLE SUB-HEADER STRIP */}
      <div style={{
        background: '#f8fafc',
        border: '1px solid #e2e8f0',
        borderRadius: '8px',
        padding: '10px 16px',
        marginBottom: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontSize: '0.78rem',
        color: '#475569'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
          <span style={{ color: '#0f172a', fontWeight: 800 }}>🌐 nihsa-agency-core.gov.ng</span>
          <span style={{ color: '#94a3b8' }}>•</span>
          <span>Click any node block to open its detail page • Click arrow <strong>&gt;</strong> to expand diagram branches</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.72rem' }}>
          <span style={{ color: '#16a34a', fontWeight: 800 }}>🟢 Message</span>
          <span style={{ color: '#d97706', fontWeight: 800 }}>🟠 Report Request</span>
          <span style={{ color: '#dc2626', fontWeight: 800 }}>🔴 Emergency Alert</span>
        </div>
      </div>

      {/* FULL-WIDTH 5-COLUMN HORIZONTAL FLOW DIAGRAM */}
      <div style={{
        position: 'relative',
        display: 'grid',
        gridTemplateColumns: '220px 240px 260px 260px 240px',
        gap: '20px',
        alignItems: 'center',
        flexGrow: 1,
        width: '100%'
      }}>

        {/* SVG CONNECTING FLOW LINES */}
        <svg style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 1
        }}>
          <path d="M 220 50 C 230 50, 230 160, 240 160" stroke="#cbd5e1" strokeWidth="2" fill="none" strokeDasharray="4 2" />
          <path d="M 220 140 C 230 140, 230 160, 240 160" stroke="#cbd5e1" strokeWidth="2" fill="none" strokeDasharray="4 2" />
          <path d="M 480 160 C 490 160, 490 160, 500 160" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 2" fill="none" />
          <path d="M 760 160 C 770 160, 770 160, 780 160" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 2" fill="none" />
          <path d="M 1040 160 C 1050 160, 1050 160, 1060 160" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 2" fill="none" />
        </svg>

        {/* COLUMN 1: EXECUTIVE COMMAND NODES */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', zIndex: 2 }}>
          <div
            onClick={() => onNavigateToNode({ type: 'DG', id: 'DG_OFFICE', name: 'Office of the Director General', head: 'Dr. Umar Ibrahim' })}
            style={{
              background: currentUser?.role === 'DG' ? '#f0f9ff' : '#ffffff',
              border: currentUser?.role === 'DG' ? '2px solid #0284c7' : '1px solid #cbd5e1',
              borderRadius: '10px',
              padding: '12px 14px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Crown size={16} color="#d97706" />
              <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0f172a' }}>Director General</div>
            </div>
            <span style={{ background: '#475569', color: '#ffffff', fontSize: '0.62rem', fontWeight: 800, padding: '1px 6px', borderRadius: '10px' }}>1</span>
          </div>

          <div
            onClick={() => onNavigateToNode({ type: 'ITC', id: 'ITC_MGMT', name: 'ITC & Data Management Page', head: 'Engr. Amina Bello' })}
            style={{
              background: currentUser?.role === 'ITC' ? '#f0f9ff' : '#ffffff',
              border: currentUser?.role === 'ITC' ? '2px solid #0284c7' : '1px solid #cbd5e1',
              borderRadius: '10px',
              padding: '12px 14px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Server size={16} color="#0284c7" />
              <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0f172a' }}>ITC & Data Mgmt</div>
            </div>
            <span style={{ background: '#475569', color: '#ffffff', fontSize: '0.62rem', fontWeight: 800, padding: '1px 6px', borderRadius: '10px' }}>1</span>
          </div>
        </div>

        {/* COLUMN 2: CENTER CORE SERVICE HUB */}
        <div style={{ zIndex: 2 }}>
          <div
            onClick={() => onNavigateToNode({ type: 'CORE', id: 'NIHSA_CORE', name: 'NIHSA National Hydrological Core Hub', head: 'Central Routing Engine' })}
            style={{
              background: '#ffffff',
              border: '1.5px solid #cbd5e1',
              borderRadius: '12px',
              padding: '16px',
              boxShadow: '0 6px 20px rgba(0,0,0,0.06)',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Code size={16} color="#0284c7" />
                <span style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0f172a' }}>nihsa-core-hub</span>
              </div>
              <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#0284c7', boxShadow: '0 0 8px #0284c7' }} />
            </div>
            <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
              Data Governance & Routing Engine
            </div>
          </div>
        </div>

        {/* COLUMN 3: STANDALONE DIRECTORATE BLOCKS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', zIndex: 2 }}>
          <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>
            Directorates
          </div>

          {NIHSA_DEPARTMENTS.map(dept => {
            const isSelected = dept.id === selectedDeptId;
            const counts = getNodeUnreadCounts('DEPT', dept.id, dept.code);

            return (
              <div
                key={dept.id}
                onClick={() => {
                  // Clicking the block card opens the department page!
                  onNavigateToNode({ type: 'DEPT', id: dept.id, name: dept.name, code: dept.code, head: dept.director });
                }}
                style={{
                  background: isSelected ? '#f0f9ff' : '#ffffff',
                  border: isSelected ? '2px solid #0284c7' : '1px solid #cbd5e1',
                  borderRadius: '10px',
                  padding: '10px 14px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
                }}
              >
                <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0f172a' }}>{dept.code} — {dept.name}</span>

                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  {counts.greenMessages > 0 && <span style={{ width: '18px', height: '18px', borderRadius: '50%', background: '#16a34a', color: '#fff', fontSize: '0.58rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{counts.greenMessages}</span>}
                  {counts.amberRequests > 0 && <span style={{ width: '18px', height: '18px', borderRadius: '50%', background: '#d97706', color: '#fff', fontSize: '0.58rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{counts.amberRequests}</span>}
                  {counts.redEmergencies > 0 && <span style={{ width: '18px', height: '18px', borderRadius: '50%', background: '#dc2626', color: '#fff', fontSize: '0.58rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{counts.redEmergencies}</span>}

                  {/* ARROW BUTTON: EXPANDS DIAGRAM ON HOME PAGE WITHOUT NAVIGATING TO DEPT PAGE */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation(); // Prevents triggering onNavigateToNode!
                      setSelectedDeptId(dept.id);
                      if (dept.units.length > 0) setSelectedUnitId(dept.units[0].id);
                    }}
                    title="Expand units on diagram"
                    style={{
                      background: isSelected ? '#0284c7' : '#f0f5ff',
                      color: isSelected ? '#ffffff' : '#0f172a',
                      border: '1px solid #c7d9f5',
                      borderRadius: '6px',
                      padding: '4px 6px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginLeft: '4px'
                    }}
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* COLUMN 4: STANDALONE UNIT BLOCKS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', zIndex: 2 }}>
          <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>
            {selectedDeptObj.code} Units
          </div>

          {selectedDeptObj.units.map(unit => {
            const isUnitSelected = unit.id === selectedUnitId;
            const unitCounts = getNodeUnreadCounts('UNIT', unit.id, selectedDeptObj.code);

            return (
              <div
                key={unit.id}
                onClick={() => {
                  // Clicking the unit block opens the unit detail page!
                  onNavigateToNode({ type: 'UNIT', id: unit.id, name: unit.name, head: unit.head, deptId: selectedDeptObj.id });
                }}
                style={{
                  background: isUnitSelected ? '#f0f9ff' : '#ffffff',
                  border: isUnitSelected ? '2px solid #0284c7' : '1px solid #cbd5e1',
                  borderRadius: '10px',
                  padding: '10px 14px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
                }}
              >
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0f172a' }}>📑 {unit.name}</span>

                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  {unitCounts.greenMessages > 0 && <span style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#16a34a', color: '#fff', fontSize: '0.55rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{unitCounts.greenMessages}</span>}
                  {unitCounts.amberRequests > 0 && <span style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#d97706', color: '#fff', fontSize: '0.55rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{unitCounts.amberRequests}</span>}
                  {unitCounts.redEmergencies > 0 && <span style={{ width: '16px', height: '16px', borderRadius: '50%', background: '#dc2626', color: '#fff', fontSize: '0.55rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{unitCounts.redEmergencies}</span>}

                  {/* ARROW BUTTON: EXPANDS TABLES ON DIAGRAM WITHOUT REDIRECTING */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedUnitId(unit.id);
                    }}
                    title="Expand tables on diagram"
                    style={{
                      background: isUnitSelected ? '#0284c7' : '#f0f5ff',
                      color: isUnitSelected ? '#ffffff' : '#0f172a',
                      border: '1px solid #c7d9f5',
                      borderRadius: '6px',
                      padding: '4px 6px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginLeft: '4px'
                    }}
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* COLUMN 5: STANDALONE TABLE DESK BLOCKS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', zIndex: 2 }}>
          <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#64748b', textTransform: 'uppercase' }}>
            Desks / Tables
          </div>

          {selectedUnitObj.tables ? (
            selectedUnitObj.tables.map(tbl => {
              const tblCounts = getNodeUnreadCounts('TABLE', tbl.id, selectedDeptObj.code);

              return (
                <div
                  key={tbl.id}
                  onClick={() => {
                    // Clicking the table block opens the table detail page!
                    onNavigateToNode({ type: 'TABLE', id: tbl.id, name: tbl.name, officer: tbl.officer, unitId: selectedUnitObj.id, deptId: selectedDeptObj.id });
                  }}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #cbd5e1',
                    borderRadius: '10px',
                    padding: '10px 14px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#0f172a' }}>📋 {tbl.name}</div>
                    <div style={{ fontSize: '0.68rem', color: '#0284c7' }}>{tbl.officer}</div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    {tblCounts.greenMessages > 0 && <span style={{ width: '14px', height: '14px', borderRadius: '50%', background: '#16a34a', color: '#fff', fontSize: '0.5rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{tblCounts.greenMessages}</span>}
                    {tblCounts.amberRequests > 0 && <span style={{ width: '14px', height: '14px', borderRadius: '50%', background: '#d97706', color: '#fff', fontSize: '0.5rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{tblCounts.amberRequests}</span>}
                    {tblCounts.redEmergencies > 0 && <span style={{ width: '14px', height: '14px', borderRadius: '50%', background: '#dc2626', color: '#fff', fontSize: '0.5rem', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{tblCounts.redEmergencies}</span>}
                  </div>
                </div>
              );
            })
          ) : (
            <div style={{ fontSize: '0.75rem', color: '#94a3b8', padding: '10px' }}>No separate desks</div>
          )}
        </div>

      </div>
    </div>
  );
}
