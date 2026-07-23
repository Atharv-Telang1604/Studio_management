import React, { useState } from 'react';
import { User, ShieldCheck, Mail, Lock, LogIn, UserPlus, Sparkles, X } from 'lucide-react';

export default function AuthModal({ isOpen, onClose, onLogin, onSignup }) {
  const [mode, setMode] = useState('login'); // 'login' or 'signup'
  const [role, setRole] = useState('user'); // 'user' or 'admin'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [department, setDepartment] = useState('Production');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'login') {
      onLogin({ email: email || (role === 'admin' ? 'admin@studio.com' : 'ankit@studio.com'), role, name: name || (role === 'admin' ? 'Rahul Sharma' : 'Ankit Verma') });
    } else {
      if (!name || !email) return alert('Please enter name and email');
      onSignup({ name, email, role, department });
    }
    onClose();
  };

  const quickDemoLogin = (selectedRole) => {
    if (selectedRole === 'admin') {
      onLogin({ name: 'Rahul Sharma (Studio Admin)', email: 'admin@studio.com', role: 'admin', department: 'Production' });
    } else {
      onLogin({ name: 'Ankit Verma (Cinematographer)', email: 'ankit@studio.com', role: 'user', department: 'Cinematography' });
    }
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0, 0, 0, 0.8)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2000
    }}>
      <div className="glass-panel animate-fade-in" style={{ width: '90%', maxWidth: '440px', padding: '2rem', position: 'relative' }}>
        
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute', top: '1rem', right: '1rem',
            background: 'transparent', border: 'none', color: 'var(--text-muted)',
            cursor: 'pointer'
          }}
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{
            display: 'inline-flex', padding: '0.6rem',
            background: 'var(--accent-gradient)', borderRadius: '12px',
            marginBottom: '0.75rem', boxShadow: 'var(--accent-glow)'
          }}>
            {role === 'admin' ? <ShieldCheck size={26} color="#fff" /> : <User size={26} color="#fff" />}
          </div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>
            {mode === 'login' ? 'Studio Access Portal' : 'Create Staff Account'}
          </h2>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            {mode === 'login' ? 'Sign in to access equipment check-out or admin features' : 'Register a new shoot crew member account'}
          </p>
        </div>

        {/* Role Selector Tabs */}
        <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(255,255,255,0.04)', padding: '4px', borderRadius: '10px', marginBottom: '1.25rem' }}>
          <button
            type="button"
            onClick={() => setRole('user')}
            style={{
              flex: 1, padding: '0.5rem', border: 'none', borderRadius: '8px',
              fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer',
              background: role === 'user' ? 'var(--accent-primary)' : 'transparent',
              color: role === 'user' ? '#fff' : 'var(--text-muted)'
            }}
          >
            👤 Shoot Crew (User)
          </button>
          <button
            type="button"
            onClick={() => setRole('admin')}
            style={{
              flex: 1, padding: '0.5rem', border: 'none', borderRadius: '8px',
              fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer',
              background: role === 'admin' ? '#8b5cf6' : 'transparent',
              color: role === 'admin' ? '#fff' : 'var(--text-muted)'
            }}
          >
            🛡️ Studio Admin
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {mode === 'signup' && (
            <div>
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Ankit Verma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div>
            <label className="form-label">Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={16} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="email"
                className="form-control"
                style={{ paddingLeft: '2.2rem' }}
                placeholder={role === 'admin' ? 'admin@studio.com' : 'crew@studio.com'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label className="form-label">Password / Security PIN</label>
            <div style={{ position: 'relative' }}>
              <Lock size={16} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="password"
                className="form-control"
                style={{ paddingLeft: '2.2rem' }}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {mode === 'signup' && (
            <div>
              <label className="form-label">Department</label>
              <select className="form-control" value={department} onChange={(e) => setDepartment(e.target.value)}>
                <option value="Production">Production</option>
                <option value="Cinematography">Cinematography</option>
                <option value="Photography">Photography</option>
                <option value="Lighting & Sound">Lighting & Sound</option>
              </select>
            </div>
          )}

          <button type="submit" className="btn-primary" style={{ justifyContent: 'center', marginTop: '0.5rem', padding: '0.75rem' }}>
            {mode === 'login' ? <LogIn size={18} /> : <UserPlus size={18} />}
            {mode === 'login' ? `Login as ${role === 'admin' ? 'Studio Admin' : 'Shoot Crew'}` : 'Register Account'}
          </button>
        </form>

        {/* Quick Demo Logins */}
        <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', textAlign: 'center' }}>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.6rem', fontWeight: 600 }}>⚡ QUICK DEMO 1-CLICK LOGIN:</p>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              type="button"
              onClick={() => quickDemoLogin('user')}
              className="btn-secondary"
              style={{ flex: 1, fontSize: '0.75rem', justifyContent: 'center', padding: '0.4rem' }}
            >
              👤 Crew Demo
            </button>
            <button
              type="button"
              onClick={() => quickDemoLogin('admin')}
              className="btn-secondary"
              style={{ flex: 1, fontSize: '0.75rem', justifyContent: 'center', padding: '0.4rem', border: '1px solid #8b5cf6', color: '#a78bfa' }}
            >
              🛡️ Admin Demo
            </button>
          </div>
        </div>

        {/* Toggle Mode */}
        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          <button
            type="button"
            onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
            style={{ background: 'transparent', border: 'none', color: 'var(--accent-primary)', fontSize: '0.8rem', cursor: 'pointer', fontWeight: 600 }}
          >
            {mode === 'login' ? "Don't have an account? Sign Up" : "Already registered? Log In"}
          </button>
        </div>

      </div>
    </div>
  );
}
