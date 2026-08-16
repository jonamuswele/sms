import React, { useState } from 'react';
import { ECOWAS_COUNTRIES, PARTNERS_AGENCIES } from '../services/ecowasData';
import {
  Anchor,
  Shield,
  ShieldAlert,
  Building2,
  Globe,
  Lock,
  Mail,
  User,
  Phone,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  KeyRound,
  Radio,
  Sparkles,
  X,
  Tag
} from 'lucide-react';

export default function LoginPage({ onLogin }) {
  // Auth Mode: 'login' or 'signup'
  const [authMode, setAuthMode] = useState('login');

  // --- LOGIN FORM STATE ---
  const [loginInput, setLoginInput] = useState('nema.eoc@nema.gov.ng'); 
  const [loginPassword, setLoginPassword] = useState('••••••••••••');

  // --- SIGN UP FORM STATE ---
  const [accountType, setAccountType] = useState('partner'); 
  const [signupCountryId, setSignupCountryId] = useState('nigeria');
  const [agencyFullName, setAgencyFullName] = useState('');
  const [agencyAlias, setAgencyAlias] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupContact, setSignupContact] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  // --- UI STATES ---
  const [errorMsg, setErrorMsg] = useState('');
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState(false);

  // Quick Demo Helper to fill pre-configured accounts
  const handleQuickDemoSelect = (presetKey) => {
    setErrorMsg('');
    if (presetKey === 'regional') {
      onLogin({
        role: 'regional',
        countryId: null,
        countryName: 'ECOWAS Region (All 15 Member States)',
        countryCode: 'ECOWAS',
        countryFlag: '🌍',
        agencyName: 'ECOWAS Regional Command',
        primaryAgencyAcronym: 'ECOWAS HQ',
        userName: 'Dr. Fatima Al-Hassan',
        email: 'eoc.lead@ecowas.int',
        designation: 'ECOWAS Regional DRR Director'
      });
      return;
    }

    const country = ECOWAS_COUNTRIES.find(c => c.id === presetKey) || ECOWAS_COUNTRIES[0];
    const partner = PARTNERS_AGENCIES.find(p => p.id === presetKey || p.country.toLowerCase() === presetKey.toLowerCase()) || PARTNERS_AGENCIES[0];

    onLogin({
      role: 'partner',
      countryId: country.id,
      countryName: country.name,
      countryCode: country.code,
      countryFlag: country.flag,
      agencyName: partner.primaryAgency?.name || `${country.name} National Emergency Agency`,
      primaryAgencyAcronym: partner.primaryAgency?.acronym || country.code,
      subPartners: partner.subPartners || [],
      userName: `${country.name} Operations Lead`,
      email: `eoc@${country.code.toLowerCase()}.ecowas.int`,
      contact: '+234 800 555 0199',
      designation: 'National Emergency Director'
    });
  };

  // Handle Login Submit
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!loginInput.trim()) {
      setErrorMsg('Please enter your username or email address.');
      return;
    }
    if (!loginPassword) {
      setErrorMsg('Please enter your password.');
      return;
    }

    // Determine matching country or fallback to Nigeria
    const matchedCountry = ECOWAS_COUNTRIES.find(c =>
      loginInput.toLowerCase().includes(c.id) ||
      loginInput.toLowerCase().includes(c.name.toLowerCase()) ||
      loginInput.toLowerCase().includes(c.code.toLowerCase())
    ) || ECOWAS_COUNTRIES[0];

    const matchedPartner = PARTNERS_AGENCIES.find(p => p.id === matchedCountry.id) || PARTNERS_AGENCIES[0];

    onLogin({
      role: 'partner',
      countryId: matchedCountry.id,
      countryName: matchedCountry.name,
      countryCode: matchedCountry.code,
      countryFlag: matchedCountry.flag,
      agencyName: matchedPartner.primaryAgency?.name || matchedCountry.primaryAgency,
      primaryAgencyAcronym: matchedPartner.primaryAgency?.acronym || matchedCountry.code,
      subPartners: matchedPartner.subPartners || [],
      userName: loginInput.includes('@') ? loginInput.split('@')[0] : loginInput,
      email: loginInput.includes('@') ? loginInput : `${loginInput.toLowerCase()}@${matchedCountry.code.toLowerCase()}.gov`,
      designation: 'Agency Administrator'
    });
  };

  // Handle Sign Up Submit
  const handleSignUpSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!signupCountryId) {
      setErrorMsg('Please select your country.');
      return;
    }
    if (!agencyFullName.trim()) {
      setErrorMsg('Please enter the full name of your agency.');
      return;
    }
    if (!agencyAlias.trim()) {
      setErrorMsg('Please enter the alias or abbreviation for your agency.');
      return;
    }
    if (!signupEmail.trim()) {
      setErrorMsg('Please enter your official email address.');
      return;
    }
    if (!signupContact.trim()) {
      setErrorMsg('Please enter your contact phone number.');
      return;
    }
    if (!signupPassword) {
      setErrorMsg('Please enter a password.');
      return;
    }

    const selectedCountry = ECOWAS_COUNTRIES.find(c => c.id === signupCountryId) || ECOWAS_COUNTRIES[0];
    const selectedPartner = PARTNERS_AGENCIES.find(p => p.id === signupCountryId) || PARTNERS_AGENCIES[0];

    onLogin({
      role: accountType, // 'partner' or 'agency'
      countryId: selectedCountry.id,
      countryName: selectedCountry.name,
      countryCode: selectedCountry.code,
      countryFlag: selectedCountry.flag,
      agencyName: agencyFullName.trim(),
      primaryAgencyAcronym: agencyAlias.trim().toUpperCase(),
      subPartners: selectedPartner?.subPartners || [],
      userName: agencyFullName.trim(),
      email: signupEmail.trim(),
      contact: signupContact.trim(),
      designation: accountType === 'partner' ? 'National Emergency Lead Partner' : 'Regular Agency Officer'
    });
  };

  // Handle Password Reset Request
  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setForgotSuccess(true);
    setTimeout(() => {
      setForgotSuccess(false);
      setShowForgotModal(false);
      setForgotEmail('');
    }, 2200);
  };

  return (
    <div style={{
      minHeight: '133.333333vh',
      width: '100%',
      background: 'linear-gradient(135deg, #f0f7ff 0%, #e0f2fe 50%, #eef2ff 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '32px 16px',
      fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      position: 'relative',
      boxSizing: 'border-box'
    }}>

      {/* Decorative Whitish-Blue Overlay Grid */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'radial-gradient(rgba(2, 132, 199, 0.06) 1.5px, transparent 1.5px)',
        backgroundSize: '24px 24px',
        pointerEvents: 'none'
      }} />

      {/* Main Glassmorphic Card */}
      <div style={{
        maxWidth: '480px',
        width: '100%',
        background: '#ffffff',
        borderRadius: '24px',
        boxShadow: '0 20px 50px -12px rgba(2, 132, 199, 0.18), 0 8px 20px -6px rgba(0, 0, 0, 0.04)',
        border: '1px solid #bfdbfe',
        padding: '40px 36px',
        boxSizing: 'border-box',
        zIndex: 10,
        position: 'relative'
      }}>

        {/* Portal Branding Header */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '56px',
            height: '56px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, #0284c7 0%, #1d4ed8 100%)',
            boxShadow: '0 8px 18px rgba(2, 132, 199, 0.3)',
            marginBottom: '16px'
          }}>
            <Anchor size={30} color="#ffffff" />
          </div>
          <h1 style={{
            fontSize: '1.65rem',
            fontWeight: 800,
            color: '#0f172a',
            margin: '0 0 6px 0',
            letterSpacing: '-0.02em'
          }}>
            JONATHAN
          </h1>
          <p style={{
            fontSize: '0.88rem',
            color: '#64748b',
            margin: 0,
            lineHeight: 1.4
          }}>
            JONATHAN
          </p>
        </div>

        {/* Tab Switcher: Login vs Sign Up */}
        <div style={{
          display: 'flex',
          background: '#f1f5f9',
          padding: '4px',
          borderRadius: '12px',
          marginBottom: '28px',
          border: '1px solid #e2e8f0'
        }}>
          <button
            type="button"
            onClick={() => { setAuthMode('login'); setErrorMsg(''); }}
            style={{
              flex: 1,
              padding: '10px',
              borderRadius: '8px',
              border: 'none',
              background: authMode === 'login' ? '#ffffff' : 'transparent',
              color: authMode === 'login' ? '#0284c7' : '#64748b',
              fontWeight: authMode === 'login' ? 700 : 500,
              fontSize: '0.9rem',
              cursor: 'pointer',
              boxShadow: authMode === 'login' ? '0 2px 8px rgba(0,0,0,0.06)' : 'none',
              transition: 'all 0.2s ease'
            }}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => { setAuthMode('signup'); setErrorMsg(''); }}
            style={{
              flex: 1,
              padding: '10px',
              borderRadius: '8px',
              border: 'none',
              background: authMode === 'signup' ? '#ffffff' : 'transparent',
              color: authMode === 'signup' ? '#0284c7' : '#64748b',
              fontWeight: authMode === 'signup' ? 700 : 500,
              fontSize: '0.9rem',
              cursor: 'pointer',
              boxShadow: authMode === 'signup' ? '0 2px 8px rgba(0,0,0,0.06)' : 'none',
              transition: 'all 0.2s ease'
            }}
          >
            Sign Up Now
          </button>
        </div>

        {/* Error Alert Message */}
        {errorMsg && (
          <div style={{
            padding: '12px 14px',
            borderRadius: '10px',
            background: '#fef2f2',
            border: '1px solid #fecaca',
            color: '#dc2626',
            fontSize: '0.84rem',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '20px'
          }}>
            <AlertCircle size={18} color="#dc2626" style={{ flexShrink: 0 }} />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* ==================== LOGIN FORM ==================== */}
        {authMode === 'login' ? (
          <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            
            {/* Input: Username or Email */}
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                Username or Email
              </label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} color="#94a3b8" style={{ position: 'absolute', left: '14px', top: '13px' }} />
                <input
                  type="text"
                  value={loginInput}
                  onChange={(e) => setLoginInput(e.target.value)}
                  placeholder="Enter username or email"
                  style={{
                    width: '100%',
                    padding: '12px 14px 12px 42px',
                    borderRadius: '10px',
                    background: '#f8fafc',
                    border: '1.5px solid #cbd5e1',
                    color: '#0f172a',
                    fontSize: '0.92rem',
                    outline: 'none',
                    boxSizing: 'border-box',
                    transition: 'border-color 0.2s'
                  }}
                  required
                />
              </div>
            </div>

            {/* Input: Password */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#334155' }}>
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowForgotModal(true)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#0284c7',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    padding: 0
                  }}
                >
                  Forgot password?
                </button>
              </div>
              <div style={{ position: 'relative' }}>
                <Lock size={18} color="#94a3b8" style={{ position: 'absolute', left: '14px', top: '13px' }} />
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter password"
                  style={{
                    width: '100%',
                    padding: '12px 14px 12px 42px',
                    borderRadius: '10px',
                    background: '#f8fafc',
                    border: '1.5px solid #cbd5e1',
                    color: '#0f172a',
                    fontSize: '0.92rem',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              style={{
                marginTop: '8px',
                width: '100%',
                padding: '14px',
                borderRadius: '12px',
                border: 'none',
                background: 'linear-gradient(135deg, #0284c7 0%, #1d4ed8 100%)',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '0.96rem',
                cursor: 'pointer',
                boxShadow: '0 6px 20px rgba(2, 132, 199, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'transform 0.15s, boxShadow 0.15s'
              }}
            >
              <span>Login</span>
              <ArrowRight size={18} />
            </button>

            {/* Bottom Link to Switch to Sign Up */}
            <div style={{ textAlign: 'center', marginTop: '12px', fontSize: '0.85rem', color: '#64748b' }}>
              Don't have an agency account?{' '}
              <button
                type="button"
                onClick={() => { setAuthMode('signup'); setErrorMsg(''); }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#0284c7',
                  fontWeight: 700,
                  cursor: 'pointer',
                  padding: 0
                }}
              >
                Sign up now
              </button>
            </div>

          </form>
        ) : (
          /* ==================== SIGN UP FORM ==================== */
          <form onSubmit={handleSignUpSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

            {/* Account Type Selector: Country Partner vs Regular Agency */}
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                Account Authority Type
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <button
                  type="button"
                  onClick={() => setAccountType('partner')}
                  style={{
                    padding: '10px 8px',
                    borderRadius: '10px',
                    border: accountType === 'partner' ? '2px solid #0284c7' : '1.5px solid #cbd5e1',
                    background: accountType === 'partner' ? '#f0f9ff' : '#f8fafc',
                    color: accountType === 'partner' ? '#0284c7' : '#475569',
                    fontWeight: 700,
                    fontSize: '0.84rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    transition: 'all 0.15s'
                  }}
                >
                  <Building2 size={16} /> Country Partner
                </button>
                <button
                  type="button"
                  onClick={() => setAccountType('agency')}
                  style={{
                    padding: '10px 8px',
                    borderRadius: '10px',
                    border: accountType === 'agency' ? '2px solid #0284c7' : '1.5px solid #cbd5e1',
                    background: accountType === 'agency' ? '#f0f9ff' : '#f8fafc',
                    color: accountType === 'agency' ? '#0284c7' : '#475569',
                    fontWeight: 700,
                    fontSize: '0.84rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    transition: 'all 0.15s'
                  }}
                >
                  <Radio size={16} /> Regular Agency
                </button>
              </div>
            </div>

            {/* Field 1: Country */}
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                Country
              </label>
              <div style={{ position: 'relative' }}>
                <Globe size={18} color="#94a3b8" style={{ position: 'absolute', left: '14px', top: '13px' }} />
                <select
                  value={signupCountryId}
                  onChange={(e) => setSignupCountryId(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 14px 12px 42px',
                    borderRadius: '10px',
                    background: '#f8fafc',
                    border: '1.5px solid #cbd5e1',
                    color: '#0f172a',
                    fontSize: '0.92rem',
                    outline: 'none',
                    cursor: 'pointer',
                    boxSizing: 'border-box'
                  }}
                  required
                >
                  {ECOWAS_COUNTRIES.map(country => (
                    <option key={country.id} value={country.id}>
                      {country.flag} {country.name} ({country.code})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Field 2: Full Name of the Agency */}
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                Full Name of the Agency
              </label>
              <div style={{ position: 'relative' }}>
                <Building2 size={18} color="#94a3b8" style={{ position: 'absolute', left: '14px', top: '13px' }} />
                <input
                  type="text"
                  value={agencyFullName}
                  onChange={(e) => setAgencyFullName(e.target.value)}
                  placeholder="e.g. National Emergency Management Agency"
                  style={{
                    width: '100%',
                    padding: '12px 14px 12px 42px',
                    borderRadius: '10px',
                    background: '#f8fafc',
                    border: '1.5px solid #cbd5e1',
                    color: '#0f172a',
                    fontSize: '0.92rem',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                  required
                />
              </div>
            </div>

            {/* Field 3: Alias or Abbreviation */}
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                Alias or Abbreviation
              </label>
              <div style={{ position: 'relative' }}>
                <Tag size={18} color="#94a3b8" style={{ position: 'absolute', left: '14px', top: '13px' }} />
                <input
                  type="text"
                  value={agencyAlias}
                  onChange={(e) => setAgencyAlias(e.target.value)}
                  placeholder="e.g. NEMA or NADMO"
                  style={{
                    width: '100%',
                    padding: '12px 14px 12px 42px',
                    borderRadius: '10px',
                    background: '#f8fafc',
                    border: '1.5px solid #cbd5e1',
                    color: '#0f172a',
                    fontSize: '0.92rem',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                  required
                />
              </div>
            </div>

            {/* Field 4: Email */}
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                Email
              </label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} color="#94a3b8" style={{ position: 'absolute', left: '14px', top: '13px' }} />
                <input
                  type="email"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  placeholder="official@agency.gov"
                  style={{
                    width: '100%',
                    padding: '12px 14px 12px 42px',
                    borderRadius: '10px',
                    background: '#f8fafc',
                    border: '1.5px solid #cbd5e1',
                    color: '#0f172a',
                    fontSize: '0.92rem',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                  required
                />
              </div>
            </div>

            {/* Field 5: Contact */}
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                Contact
              </label>
              <div style={{ position: 'relative' }}>
                <Phone size={18} color="#94a3b8" style={{ position: 'absolute', left: '14px', top: '13px' }} />
                <input
                  type="tel"
                  value={signupContact}
                  onChange={(e) => setSignupContact(e.target.value)}
                  placeholder="e.g. +234 800 555 0199"
                  style={{
                    width: '100%',
                    padding: '12px 14px 12px 42px',
                    borderRadius: '10px',
                    background: '#f8fafc',
                    border: '1.5px solid #cbd5e1',
                    color: '#0f172a',
                    fontSize: '0.92rem',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                  required
                />
              </div>
            </div>

            {/* Field 6: Password */}
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} color="#94a3b8" style={{ position: 'absolute', left: '14px', top: '13px' }} />
                <input
                  type="password"
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  placeholder="Create password"
                  style={{
                    width: '100%',
                    padding: '12px 14px 12px 42px',
                    borderRadius: '10px',
                    background: '#f8fafc',
                    border: '1.5px solid #cbd5e1',
                    color: '#0f172a',
                    fontSize: '0.92rem',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              style={{
                marginTop: '8px',
                width: '100%',
                padding: '14px',
                borderRadius: '12px',
                border: 'none',
                background: 'linear-gradient(135deg, #0284c7 0%, #1d4ed8 100%)',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '0.96rem',
                cursor: 'pointer',
                boxShadow: '0 6px 20px rgba(2, 132, 199, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'all 0.2s ease'
              }}
            >
              <span>Sign Up ({accountType === 'partner' ? 'Country Partner' : 'Regular Agency'})</span>
              <ArrowRight size={18} />
            </button>

            {/* Bottom Link to Switch to Login */}
            <div style={{ textAlign: 'center', marginTop: '10px', fontSize: '0.85rem', color: '#64748b' }}>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => { setAuthMode('login'); setErrorMsg(''); }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#0284c7',
                  fontWeight: 700,
                  cursor: 'pointer',
                  padding: 0
                }}
              >
                Log in
              </button>
            </div>

          </form>
        )}

        {/* Discreet Quick Demo Shortcut Bar */}
        <div style={{
          marginTop: '28px',
          paddingTop: '20px',
          borderTop: '1px solid #e2e8f0',
          textAlign: 'center'
        }}>
          <p style={{ fontSize: '0.76rem', color: '#64748b', fontWeight: 600, margin: '0 0 10px 0', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            ⚡ Quick Demo Accounts (1-Click Login)
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center' }}>
            <button
              type="button"
              onClick={() => handleQuickDemoSelect('nigeria')}
              style={{
                padding: '6px 10px',
                borderRadius: '6px',
                background: '#eff6ff',
                border: '1px solid #bfdbfe',
                color: '#0284c7',
                fontSize: '0.76rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              🇳🇬 Nigeria (NEMA)
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemoSelect('ghana')}
              style={{
                padding: '6px 10px',
                borderRadius: '6px',
                background: '#eff6ff',
                border: '1px solid #bfdbfe',
                color: '#0284c7',
                fontSize: '0.76rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              🇬🇭 Ghana (NADMO)
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemoSelect('senegal')}
              style={{
                padding: '6px 10px',
                borderRadius: '6px',
                background: '#eff6ff',
                border: '1px solid #bfdbfe',
                color: '#0284c7',
                fontSize: '0.76rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              🇸🇳 Senegal (DGPC)
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemoSelect('regional')}
              style={{
                padding: '6px 10px',
                borderRadius: '6px',
                background: '#f0f9ff',
                border: '1px solid #bae6fd',
                color: '#0369a1',
                fontSize: '0.76rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              🌍 ECOWAS HQ
            </button>
          </div>
        </div>

      </div>

      {/* Footer info */}
      <div style={{ marginTop: '20px', fontSize: '0.78rem', color: '#64748b', textAlign: 'center' }}>
        ECOWAS Commission Emergency Management & Early Warning Platform &bull; Secure Access
      </div>

      {/* FORGOT PASSWORD MODAL */}
      {showForgotModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(15, 23, 42, 0.4)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px',
          zIndex: 100
        }}>
          <div style={{
            background: '#ffffff',
            borderRadius: '20px',
            padding: '28px',
            maxWidth: '400px',
            width: '100%',
            boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
            border: '1px solid #bfdbfe',
            position: 'relative'
          }}>
            <button
              type="button"
              onClick={() => setShowForgotModal(false)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#64748b'
              }}
            >
              <X size={20} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <div style={{ background: '#eff6ff', padding: '10px', borderRadius: '10px' }}>
                <KeyRound size={22} color="#0284c7" />
              </div>
              <h3 style={{ margin: 0, fontSize: '1.2rem', color: '#0f172a', fontWeight: 700 }}>
                Reset Password
              </h3>
            </div>

            <p style={{ fontSize: '0.85rem', color: '#64748b', lineHeight: 1.4, marginBottom: '18px' }}>
              Enter your registered agency email address and we'll send you instructions to reset your password.
            </p>

            {forgotSuccess ? (
              <div style={{
                padding: '12px',
                borderRadius: '10px',
                background: '#f0fdf4',
                border: '1px solid #bbf7d0',
                color: '#15803d',
                fontSize: '0.85rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <CheckCircle2 size={18} color="#16a34a" />
                <span>Password reset link sent to your email!</span>
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="Enter your email"
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '10px',
                    background: '#f8fafc',
                    border: '1.5px solid #cbd5e1',
                    fontSize: '0.9rem',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                  required
                />
                <button
                  type="submit"
                  style={{
                    padding: '12px',
                    borderRadius: '10px',
                    border: 'none',
                    background: 'linear-gradient(135deg, #0284c7 0%, #1d4ed8 100%)',
                    color: '#ffffff',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    cursor: 'pointer'
                  }}
                >
                  Send Reset Link
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
