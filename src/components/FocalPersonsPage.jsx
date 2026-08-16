import React, { useState } from 'react';
import { FOCAL_PERSONS, ECOWAS_COUNTRIES } from '../services/ecowasData';
import { UserCheck, Phone, Mail, MapPin, Search, Filter, Shield, Send, CheckCircle2, Clock, X } from 'lucide-react';

export default function FocalPersonsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountryFilter, setSelectedCountryFilter] = useState('All');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState('All');
  const [activeMessagePerson, setActiveMessagePerson] = useState(null);
  const [dispatchMessage, setDispatchMessage] = useState('');
  const [messageSentNotice, setMessageSentNotice] = useState(null);

  // Filtering
  const filteredFocalPersons = FOCAL_PERSONS.filter(person => {
    const matchesSearch = person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          person.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          person.institution.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCountry = selectedCountryFilter === 'All' || person.country === selectedCountryFilter;
    const matchesStatus = selectedStatusFilter === 'All' || person.status.toLowerCase().includes(selectedStatusFilter.toLowerCase());

    return matchesSearch && matchesCountry && matchesStatus;
  });

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!dispatchMessage) return;

    setMessageSentNotice(`Priority dispatch signal transmitted successfully to ${activeMessagePerson.name} (${activeMessagePerson.email}).`);
    setActiveMessagePerson(null);
    setDispatchMessage('');

    setTimeout(() => {
      setMessageSentNotice(null);
    }, 5000);
  };

  return (
    <div className="focal-persons-container" style={{ padding: '30px 6%', maxWidth: '1440px', margin: '0 auto', color: 'var(--text-title)', background: '#f0f5ff', minHeight: 'calc(100vh - 76px)' }}>

      {/* Dispatch Success Alert */}
      {messageSentNotice && (
        <div style={{
          background: 'rgba(22, 163, 74, 0.1)',
          border: '1px solid #16a34a',
          color: '#15803d',
          padding: '14px 20px',
          borderRadius: '10px',
          marginBottom: '24px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontSize: '0.9rem',
          fontWeight: 600
        }}>
          <CheckCircle2 size={20} /> {messageSentNotice}
        </div>
      )}

      {/* Filter and Search Bar */}
      <div style={{
        background: '#ffffff',
        borderRadius: '0px',
        padding: '20px',
        marginBottom: '30px',
        border: '1px solid #c7d9f5',
        boxShadow: '0 4px 15px rgba(15,23,42,0.03)',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '16px',
        alignItems: 'center',
        justify: 'space-between'
      }}>
        {/* Search Input */}
        <div style={{ flex: '1 1 300px', position: 'relative' }}>
          <Search size={18} color="#94a3b8" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            placeholder="Search by Officer Name, Role, or Institution..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 12px 10px 38px',
              borderRadius: '0px',
              border: '1px solid #c7d9f5',
              fontSize: '0.9rem',
              outline: 'none',
              background: '#f0f5ff'
            }}
          />
        </div>

        {/* Country Selector */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-title)' }}>Country:</span>
          <select
            value={selectedCountryFilter}
            onChange={(e) => setSelectedCountryFilter(e.target.value)}
            style={{ padding: '9px 12px', borderRadius: '0px', border: '1px solid #c7d9f5', fontSize: '0.85rem', background: '#f0f5ff' }}
          >
            <option value="All">All Countries / Regional</option>
            <option value="Regional (ECOWAS HQ)">Regional (ECOWAS HQ)</option>
            {ECOWAS_COUNTRIES.map(c => (
              <option key={c.id} value={c.name}>{c.flag} {c.name}</option>
            ))}
          </select>
        </div>

        {/* Status Selector */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-title)' }}>Duty Status:</span>
          <select
            value={selectedStatusFilter}
            onChange={(e) => setSelectedStatusFilter(e.target.value)}
            style={{ padding: '9px 12px', borderRadius: '0px', border: '1px solid #c7d9f5', fontSize: '0.85rem', background: '#f0f5ff' }}
          >
            <option value="All">All Statuses</option>
            <option value="Duty">On Duty</option>
            <option value="Standby">On Standby</option>
          </select>
        </div>
      </div>

      {/* Directory Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '24px' }}>
        {filteredFocalPersons.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', padding: '40px', textAlign: 'center', color: '#64748b', background: '#fff', borderRadius: '12px' }}>
            No focal officers match the selected search criteria.
          </div>
        ) : (
          filteredFocalPersons.map(person => (
            <div
              key={person.id}
              style={{
                background: '#ffffff',
                borderRadius: '0px',
                padding: '24px',
                border: '1px solid #c7d9f5',
                boxShadow: '0 4px 20px rgba(15,23,42,0.04)',
                display: 'flex',
                flexDirection: 'column',
                justify: 'space-between',
                transition: 'transform 0.2s, box-shadow 0.2s'
              }}
            >
              <div>
                {/* Header Profile Info */}
                <div style={{ display: 'flex', gap: '14px', alignItems: 'center', marginBottom: '16px' }}>
                  <img
                    src={person.avatar}
                    alt={person.name}
                    style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--accent)' }}
                  />
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
                      <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-title)' }}>
                        {person.name}
                      </h3>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 500 }}>
                      {person.role}
                    </div>
                    <span style={{
                      display: 'inline-block',
                      marginTop: '6px',
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      padding: '2px 8px',
                      borderRadius: '12px',
                      background: person.status.includes('Duty') ? 'rgba(22, 163, 74, 0.1)' : 'rgba(217, 119, 6, 0.1)',
                      color: person.status.includes('Duty') ? '#16a34a' : '#d97706'
                    }}>
                      ● {person.status}
                    </span>
                  </div>
                </div>

                {/* Institution & Country */}
                <div style={{ background: '#e8f0fe', padding: '12px 14px', borderRadius: '0px', marginBottom: '16px', fontSize: '0.82rem' }}>
                  <div style={{ fontWeight: 600, color: '#0f172a', marginBottom: '4px' }}>
                    {person.institution}
                  </div>
                  <div style={{ color: '#475569', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <MapPin size={14} color="#64748b" /> {person.location}
                  </div>
                </div>

                {/* Specialty */}
                <div style={{ marginBottom: '16px', fontSize: '0.8rem' }}>
                  <span style={{ color: '#64748b', fontWeight: 500, display: 'block', marginBottom: '2px' }}>Hazard Specialty:</span>
                  <span style={{ color: 'var(--text-title)', fontWeight: 500 }}>{person.hazardSpecialty}</span>
                </div>

                {/* Contact Details */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.82rem', color: '#475569', marginBottom: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Phone size={14} color="var(--accent)" /> <span>{person.phone}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Mail size={14} color="var(--accent)" /> <span>{person.email}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem', color: '#64748b' }}>
                    <Clock size={14} /> <span>{person.dutyRoster}</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => setActiveMessagePerson(person)}
                style={{
                  width: '100%',
                  background: 'var(--accent)',
                  color: '#ffffff',
                  border: 'none',
                  padding: '10px',
                  borderRadius: '8px',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  transition: 'background 0.2s'
                }}
              >
                <Send size={16} /> Direct Emergency Dispatch Signal
              </button>

            </div>
          ))
        )}
      </div>

      {/* Direct Dispatch Modal */}
      {activeMessagePerson && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(15, 23, 42, 0.7)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          justify: 'center',
          alignItems: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            background: '#ffffff',
            borderRadius: '16px',
            maxWidth: '500px',
            width: '100%',
            padding: '28px',
            position: 'relative'
          }}>
            <button
              onClick={() => setActiveMessagePerson(null)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#64748b'
              }}
            >
              <X size={20} />
            </button>

            <h3 style={{ margin: '0 0 4px 0', fontSize: '1.2rem', color: 'var(--text-title)', fontWeight: 600 }}>
              Transmit Signal to Focal Officer
            </h3>
            <p style={{ margin: '0 0 16px 0', fontSize: '0.85rem', color: '#64748b' }}>
              Recipient: <strong>{activeMessagePerson.name}</strong> ({activeMessagePerson.role})
            </p>

            <form onSubmit={handleSendMessage} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '6px' }}>
                  Dispatch Priority Level
                </label>
                <select style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }}>
                  <option>Flash Alert (Immediate Response Required)</option>
                  <option>Situational Briefing Update</option>
                  <option>Resource Allocation Request</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '6px' }}>
                  Message Content / Direct Directive
                </label>
                <textarea
                  rows={4}
                  placeholder="Type official instruction or request for regional synchronization..."
                  value={dispatchMessage}
                  onChange={(e) => setDispatchMessage(e.target.value)}
                  required
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem', resize: 'vertical' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setActiveMessagePerson(null)}
                  style={{ background: '#f1f5f9', color: '#475569', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 600, cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ background: 'var(--accent)', color: '#ffffff', border: 'none', padding: '10px 20px', borderRadius: '8px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <Send size={16} /> Transmit Alert
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
