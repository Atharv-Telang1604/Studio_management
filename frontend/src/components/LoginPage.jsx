import React, { useState } from 'react';
import { Camera, User, ShieldCheck, Mail, Lock, LogIn, UserPlus, ArrowRight } from 'lucide-react';

export default function LoginPage({ onLogin, onSignup }) {
  const [mode, setMode] = useState('login'); // 'login' or 'signup'
  const [role, setRole] = useState('user'); // 'user' or 'admin'
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [department, setDepartment] = useState('Production');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!password || password.trim().length < 3) {
      return alert('Please enter a valid password (minimum 3 characters).');
    }

    const finalName = fullName.trim() || (role === 'admin' ? 'Studio Admin' : 'Crew Member');
    const userEmail = email.trim() || `${finalName.toLowerCase().replace(/\s+/g, '')}@studio.com`;

    if (role === 'admin') {
      // Validate Admin Master Key for Admin Registration / Login
      if (password !== 'admin123' && password !== 'admin') {
        return alert('❌ Invalid Admin Security Password. (Default Admin Password is: admin123)');
      }

      const adminPayload = {
        name: finalName,
        email: userEmail,
        password: password,
        role: 'admin',
        department: 'Management'
      };

      if (mode === 'login') {
        onLogin(adminPayload);
      } else {
        onSignup(adminPayload);
      }
      return;
    }

    // Shoot Crew User Validation
    if (mode === 'signup' && !fullName.trim()) {
      return alert('Please enter your full name to sign up.');
    }

    const userPayload = {
      name: finalName,
      email: userEmail,
      password: password,
      role: 'user',
      department: department
    };

    if (mode === 'login') {
      onLogin(userPayload);
    } else {
      onSignup(userPayload);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem 1rem',
      background: 'radial-gradient(ellipse at top, rgba(99, 102, 241, 0.15), var(--bg-dark) 70%)'
    }}>
      <div style={{ maxWidth: '460px', width: '100%' }}>
        
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            display: 'inline-flex',
            padding: '1rem',
            background: 'var(--accent-gradient)',
            borderRadius: '20px',
            marginBottom: '1rem',
            boxShadow: 'var(--accent-glow)'
          }}>
            <Camera size={36} color="#ffffff" />
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.5px', color: '#fff' }}>
            CINE<span style={{ color: '#8b5cf6' }}>TRACK</span>
          </h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            Studio Instrument & Equipment Management System
          </p>
        </div>

        {/* Auth Card Container */}
        <div className="glass-panel animate-fade-in" style={{ padding: '2.25rem', border: '1px solid var(--border-color-glow)' }}>
          
          {/* Title */}
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>
              {mode === 'login' 
                ? (role === 'admin' ? '🛡️ Studio Admin Sign In' : '👤 Crew Member Sign In') 
                : (role === 'admin' ? '🛡️ Register New Studio Admin' : '👤 Create Crew Account')}
            </h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              {role === 'admin' 
                ? 'Enter admin credentials to access studio control panel' 
                : 'Enter your name and password to access equipment workspace'}
            </p>
          </div>

          {/* Role Selector Tabs */}
          <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(255,255,255,0.04)', padding: '4px', borderRadius: '12px', marginBottom: '1.5rem' }}>
            <button
              type="button"
              onClick={() => setRole('user')}
              style={{
                flex: 1, padding: '0.6rem', border: 'none', borderRadius: '8px',
                fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer',
                background: role === 'user' ? 'var(--accent-primary)' : 'transparent',
                color: role === 'user' ? '#fff' : 'var(--text-muted)'
              }}
            >
              👤 Shoot Crew Member
            </button>
            <button
              type="button"
              onClick={() => setRole('admin')}
              style={{
                flex: 1, padding: '0.6rem', border: 'none', borderRadius: '8px',
                fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer',
                background: role === 'admin' ? '#8b5cf6' : 'transparent',
                color: role === 'admin' ? '#fff' : 'var(--text-muted)'
              }}
            >
              🛡️ Studio Admin
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            
            {/* FULL NAME INPUT */}
            <div>
              <label className="form-label">Full Name {mode === 'signup' ? '*' : '(Optional for Admin Login)'}</label>
              <div style={{ position: 'relative' }}>
                <User size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  className="form-control"
                  style={{ paddingLeft: '2.4rem' }}
                  placeholder={role === 'admin' ? 'Studio Admin Name...' : 'Enter your name (e.g. Sham)...'}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required={mode === 'signup'}
                />
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label className="form-label">Email Address (Optional)</label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="email"
                  className="form-control"
                  style={{ paddingLeft: '2.4rem' }}
                  placeholder={role === 'admin' ? 'admin@studio.com' : 'crew@studio.com'}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* MANDATORY PASSWORD / SECURITY PIN */}
            <div>
              <label className="form-label">
                Password / Security Key *
              </label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--accent-primary)' }} />
                <input
                  type="password"
                  className="form-control"
                  style={{ paddingLeft: '2.4rem' }}
                  placeholder={role === 'admin' ? 'Enter admin password (admin123)' : 'Enter password...'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              {role === 'admin' && (
                <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)', marginTop: '4px', display: 'block' }}>
                  🔑 Admin Master Key: <code style={{ color: '#a78bfa' }}>admin123</code>
                </span>
              )}
            </div>

            <button type="submit" className="btn-primary" style={{ justifyContent: 'center', padding: '0.85rem', marginTop: '0.5rem', fontSize: '0.95rem' }}>
              {mode === 'login' ? <LogIn size={18} /> : <UserPlus size={18} />}
              {mode === 'login' 
                ? (role === 'admin' ? 'Log In as Admin' : 'Log In & Access Workspace') 
                : (role === 'admin' ? 'Register & Access Admin Panel' : 'Complete Crew Sign Up')} <ArrowRight size={16} />
            </button>

          </form>

          {/* Mode Switcher */}
          <div style={{ textAlign: 'center', marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
            <button
              type="button"
              onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
              style={{ background: 'transparent', border: 'none', color: 'var(--accent-primary)', fontSize: '0.82rem', cursor: 'pointer', fontWeight: 600 }}
            >
              {mode === 'login' 
                ? `Don't have an account? Sign Up as ${role === 'admin' ? 'Admin' : 'Crew Member'}` 
                : `Already registered? Log In as ${role === 'admin' ? 'Admin' : 'Crew Member'}`}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
