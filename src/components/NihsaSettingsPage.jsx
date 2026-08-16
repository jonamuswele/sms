import React, { useState } from 'react';
import {
  Settings,
  ShieldCheck,
  Server,
  Lock,
  Globe,
  Bell,
  Sliders,
  Database,
  RefreshCw,
  Save,
  CheckCircle2
} from 'lucide-react';
import { NIHSA_DEPARTMENTS } from '../services/nihsaData';

export default function NihsaSettingsPage({ currentUser }) {
  const [defaultVisibility, setDefaultVisibility] = useState('AGENCY_WIDE');
  const [autoAlerts, setAutoAlerts] = useState(true);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const isConfigAuthorized = currentUser.role === 'DG' || currentUser.role === 'ITC' || currentUser.role === 'DIRECTOR';

  const handleSaveSettings = (e) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header Container */}
      <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '24px', boxShadow: '0 4px 15px rgba(15, 23, 42, 0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ background: '#f0f5ff', padding: '12px', color: '#0284c7', border: '1px solid #c7d9f5', display: 'flex' }}>
            <Settings size={24} />
          </div>
          <div>
            <span style={{ background: '#f0f5ff', color: '#0284c7', border: '1px solid #c7d9f5', padding: '2px 8px', fontSize: '0.68rem', fontWeight: 800 }}>
              SYSTEM PREFERENCES
            </span>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0f172a', fontFamily: 'var(--font-serif)', marginTop: '2px' }}>
              NIHSA Agency System Settings
            </h1>
          </div>
        </div>
      </div>

      <form onSubmit={handleSaveSettings} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

        {savedSuccess && (
          <div style={{ background: '#dcfce7', border: '1px solid #86efac', color: '#15803d', padding: '14px', fontSize: '0.8rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckCircle2 size={16} /> Configuration settings saved successfully!
          </div>
        )}

        {/* DEFAULT VISIBILITY CARD */}
        <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', fontFamily: 'var(--font-serif)', borderBottom: '1px solid #c7d9f5', paddingBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Lock size={18} color="#0284c7" /> Default Report & Data Visibility Rule
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
            {[
              { id: 'DEPT_ONLY', label: '🔒 Department Only' },
              { id: 'SELECTED_DEPTS', label: '👁️ Selected Depts' },
              { id: 'AGENCY_WIDE', label: '🌐 Agency-Wide (Public)' }
            ].map(opt => (
              <button
                type="button"
                key={opt.id}
                onClick={() => setDefaultVisibility(opt.id)}
                style={{
                  background: defaultVisibility === opt.id ? '#0f172a' : '#f0f5ff',
                  color: defaultVisibility === opt.id ? '#ffffff' : '#334155',
                  border: defaultVisibility === opt.id ? '2px solid #0f172a' : '1px solid #c7d9f5',
                  padding: '12px',
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* TELEMETRY SYNC CARD */}
        <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', fontFamily: 'var(--font-serif)', borderBottom: '1px solid #c7d9f5', paddingBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Bell size={18} color="#0284c7" /> Hydro-Telemetry & Alert Notifications
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#f0f5ff', padding: '14px', border: '1px solid #c7d9f5' }}>
            <div>
              <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0f172a' }}>Automatic Toast Emergency Notifications</div>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Pop-up live alerts when visible reports or emergency broadcasts arrive.</div>
            </div>
            <input
              type="checkbox"
              checked={autoAlerts}
              onChange={(e) => setAutoAlerts(e.target.checked)}
              style={{ width: '18px', height: '18px', cursor: 'pointer' }}
            />
          </div>
        </div>

        {/* REGISTERED TAXONOMY SUMMARY */}
        <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', fontFamily: 'var(--font-serif)', borderBottom: '1px solid #c7d9f5', paddingBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Database size={18} color="#d97706" /> Active NIHSA Departments ({NIHSA_DEPARTMENTS.length})
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
            {NIHSA_DEPARTMENTS.map(d => (
              <div key={d.id} style={{ background: '#f0f5ff', border: '1px solid #c7d9f5', padding: '10px' }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#0f172a' }}>{d.name} [{d.code}]</div>
                <div style={{ fontSize: '0.7rem', color: '#64748b' }}>Director: {d.director}</div>
              </div>
            ))}
          </div>
        </div>

        {isConfigAuthorized && (
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button
              type="submit"
              style={{ background: '#0f172a', color: '#fff', border: 'none', padding: '10px 24px', fontSize: '0.85rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <Save size={16} color="#38bdf8" /> Save Settings
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
