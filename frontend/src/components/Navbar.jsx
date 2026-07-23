import React from 'react';
import { Camera, ShieldCheck, UserCheck, LogIn, UserPlus, LogOut, User } from 'lucide-react';

export default function Navbar({ currentUser, onOpenAuth, onLogout, activeView, setActiveView }) {
  return (
    <header style={{
      borderBottom: '1px solid var(--border-color)',
      background: 'rgba(10, 14, 23, 0.85)',
      backdropFilter: 'blur(20px)',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div style={{
        maxWidth: '1300px',
        margin: '0 auto',
        padding: '1rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveView('checkout')}
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}
        >
          <div style={{
            background: 'var(--accent-gradient)',
            padding: '0.6rem',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--accent-glow)'
          }}>
            <Camera size={24} color="#ffffff" />
          </div>
          <div>
            <h1 style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.5px', background: 'linear-gradient(to right, #ffffff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              CINE<span style={{ color: '#8b5cf6', WebkitTextFillColor: '#8b5cf6' }}>TRACK</span>
            </h1>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>
              Studio Equipment Check-Out & Management
            </p>
          </div>
        </div>

        {/* Center / Right Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          
          {/* Main User Navigation */}
          <button
            onClick={() => setActiveView('checkout')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              border: activeView === 'checkout' ? '1px solid var(--accent-primary)' : '1px solid transparent',
              background: activeView === 'checkout' ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
              color: activeView === 'checkout' ? '#fff' : 'var(--text-muted)',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            <UserCheck size={16} /> Shoot Equipment Check-Out
          </button>

          {/* Admin Dashboard Access (Only visible if Admin is logged in) */}
          {currentUser && currentUser.role === 'admin' && (
            <button
              onClick={() => setActiveView('admin')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                border: activeView === 'admin' ? '1px solid #8b5cf6' : '1px solid rgba(139, 92, 246, 0.4)',
                background: activeView === 'admin' ? 'var(--accent-gradient)' : 'rgba(139, 92, 246, 0.1)',
                color: '#fff',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              <ShieldCheck size={16} /> Admin Portal
            </button>
          )}

          {/* User Auth Section */}
          {currentUser && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--border-color)',
                padding: '0.4rem 0.8rem',
                borderRadius: '20px',
                fontSize: '0.82rem'
              }}>
                <User size={14} color={currentUser.role === 'admin' ? '#a78bfa' : '#60a5fa'} />
                <span style={{ fontWeight: 600 }}>{currentUser.name}</span>
                <span className={currentUser.role === 'admin' ? 'badge badge-checkedout' : 'badge badge-available'} style={{ fontSize: '0.65rem' }}>
                  {currentUser.role === 'admin' ? 'ADMIN' : 'CREW'}
                </span>
              </div>

              <button
                onClick={onLogout}
                className="btn-secondary"
                style={{ padding: '0.45rem 0.85rem', fontSize: '0.8rem' }}
                title="Log Out of your account"
              >
                <LogOut size={14} /> Log Out
              </button>
            </div>
          )}

        </div>

      </div>
    </header>
  );
}
