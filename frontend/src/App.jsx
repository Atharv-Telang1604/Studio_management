import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import UserCheckout from './components/UserCheckout';
import AdminDashboard from './components/AdminDashboard';
import LoginPage from './components/LoginPage';

const API_BASE = 'http://localhost:5005/api';

export default function App() {
  const [activeView, setActiveView] = useState('checkout'); // 'checkout' or 'admin'
  const [currentUser, setCurrentUser] = useState(null); // null = Showcase Login/Signup first!

  const [instruments, setInstruments] = useState([]);
  const [staffList, setStaffList] = useState([]);
  const [logs, setLogs] = useState([]);
  const [stats, setStats] = useState({
    totalInstruments: 0,
    available: 0,
    checkedOut: 0,
    underRepair: 0,
    activeAssignmentsCount: 0,
    activeAssignments: []
  });

  // Fetch data from backend API independently
  const fetchData = async () => {
    fetch(`${API_BASE}/instruments`)
      .then(r => r.json())
      .then(res => {
        if (res && res.success && Array.isArray(res.data)) {
          setInstruments(res.data);
        }
      })
      .catch(err => console.error('Instruments fetch error:', err));

    fetch(`${API_BASE}/users`)
      .then(r => r.json())
      .then(res => {
        if (res && res.success && Array.isArray(res.data)) setStaffList(res.data);
      })
      .catch(err => console.error('Users fetch error:', err));

    fetch(`${API_BASE}/logs`)
      .then(r => r.json())
      .then(res => {
        if (res && res.success && Array.isArray(res.data)) setLogs(res.data);
      })
      .catch(err => console.error('Logs fetch error:', err));

    fetch(`${API_BASE}/logs/admin/stats`)
      .then(r => r.json())
      .then(res => {
        if (res && res.success && res.data) setStats(res.data);
      })
      .catch(err => console.error('Stats fetch error:', err));
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(() => {
      fetchData();
    }, 3000);
    return () => clearInterval(interval);
  }, [currentUser]);

  // Sync user profile to backend in background
  const saveUserToSupabase = (user) => {
    fetch(`${API_BASE}/users/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user)
    }).catch(err => console.warn('Background user sync notice:', err));
  };

  // Instant Redirect Login Handler
  const handleLogin = (credentials) => {
    if (credentials.role === 'admin') {
      if (credentials.password !== 'admin123' && credentials.password !== 'admin') {
        return alert('❌ Invalid Admin Password! Default Admin Password is: admin123');
      }
      const adminUser = {
        name: 'Studio Admin',
        email: credentials.email || 'admin@studio.com',
        role: 'admin',
        department: 'Management'
      };
      setCurrentUser(adminUser);
      setActiveView('admin');
      saveUserToSupabase(credentials);
      return;
    }

    // Shoot Crew Member Login
    const crewUser = {
      name: credentials.name || 'Crew Member',
      email: credentials.email || `${(credentials.name || 'crew').toLowerCase().replace(/\s+/g, '')}@studio.com`,
      role: 'user',
      department: credentials.department || 'Production'
    };
    setCurrentUser(crewUser);
    setActiveView('checkout');
    saveUserToSupabase(credentials);
  };

  const handleSignup = (userData) => {
    if (userData.role === 'admin') {
      if (userData.password !== 'admin123' && userData.password !== 'admin') {
        return alert('❌ Invalid Admin Password! Default Admin Password is: admin123');
      }
    }
    const newUser = {
      name: userData.name || 'Crew Member',
      email: userData.email || `${(userData.name || 'crew').toLowerCase().replace(/\s+/g, '')}@studio.com`,
      role: userData.role || 'user',
      department: userData.department || 'Production'
    };
    setCurrentUser(newUser);
    setActiveView(newUser.role === 'admin' ? 'admin' : 'checkout');
    saveUserToSupabase(userData);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveView('checkout');
  };

  // Handle Equipment Check-Out (Instant Optimistic UI Update)
  const handleCheckout = async (checkoutData) => {
    const newLog = {
      id: `log-${Date.now()}`,
      status: 'ACTIVE',
      created_at: new Date().toISOString(),
      actual_in_time: null,
      return_notes: '',
      ...checkoutData
    };

    // 1. Update logs and instruments INSTANTLY in React state
    setLogs(prev => [newLog, ...prev]);

    const itemAssetIds = checkoutData.items.map(i => i.asset_id || i.id);
    setInstruments(prev => prev.map(inst => {
      if (itemAssetIds.includes(inst.asset_id) || itemAssetIds.includes(inst.id)) {
        return { ...inst, status: 'Checked Out', assigned_to: checkoutData.user_name };
      }
      return inst;
    }));

    // 2. Persist to backend server / database
    try {
      const res = await fetch(`${API_BASE}/logs/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(checkoutData)
      });
      const result = await res.json();
      if (result.success) {
        alert('✅ Equipment successfully checked out for shoot!');
        fetchData();
      }
    } catch (err) {
      console.error('Checkout error:', err);
    }
  };

  // Handle Equipment Check-In / Return (Instant Optimistic UI Update)
  const handleCheckin = async (logId, returnNotes) => {
    const actualInTime = new Date().toISOString();

    // 1. Find log and update state INSTANTLY
    const targetLog = logs.find(l => String(l.id) === String(logId));
    
    setLogs(prev => prev.map(l => {
      if (String(l.id) === String(logId)) {
        return { ...l, status: 'RETURNED', actual_in_time: actualInTime, return_notes: returnNotes };
      }
      return l;
    }));

    if (targetLog && targetLog.items) {
      const itemAssetIds = targetLog.items.map(i => i.asset_id || i.id);
      setInstruments(prev => prev.map(inst => {
        if (itemAssetIds.includes(inst.asset_id) || itemAssetIds.includes(inst.id)) {
          return { ...inst, status: 'Available', assigned_to: null };
        }
        return inst;
      }));
    }

    // 2. Persist return to backend server / database
    try {
      const res = await fetch(`${API_BASE}/logs/checkin/${logId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ return_notes: returnNotes })
      });
      const result = await res.json();
      if (result.success) {
        alert('🎉 Equipment successfully checked IN to studio stock!');
        fetchData();
      }
    } catch (err) {
      console.error('Checkin error:', err);
    }
  };

  // Admin Instrument CRUD
  const handleAddInstrument = async (itemData) => {
    try {
      const res = await fetch(`${API_BASE}/instruments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(itemData)
      });
      const result = await res.json();
      if (result.success) {
        alert('✅ New instrument added to inventory!');
        fetchData();
      }
    } catch (err) {
      console.error('Add instrument error:', err);
    }
  };

  const handleUpdateInstrument = async (id, updateFields) => {
    try {
      const res = await fetch(`${API_BASE}/instruments/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updateFields)
      });
      const result = await res.json();
      if (result.success) {
        fetchData();
      }
    } catch (err) {
      console.error('Update instrument error:', err);
    }
  };

  const handleDeleteInstrument = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/instruments/${id}`, {
        method: 'DELETE'
      });
      const result = await res.json();
      if (result.success) {
        fetchData();
      }
    } catch (err) {
      console.error('Delete instrument error:', err);
    }
  };

  // 1. IF NOT LOGGED IN: Showcase Login / Sign Up Landing Screen First!
  if (!currentUser) {
    return (
      <LoginPage
        onLogin={handleLogin}
        onSignup={handleSignup}
      />
    );
  }

  // 2. IF LOGGED IN: Show Main Application Workspace
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Navbar */}
      <Navbar
        currentUser={currentUser}
        onLogout={handleLogout}
        activeView={activeView}
        setActiveView={setActiveView}
      />

      {/* Main App Container */}
      <main style={{ maxWidth: '1300px', width: '100%', margin: '0 auto', padding: '2rem 1.5rem', flex: 1 }}>
        {activeView === 'checkout' && (
          <UserCheckout
            instruments={instruments}
            staffList={staffList}
            activeLogs={logs}
            currentUser={currentUser}
            onCheckout={handleCheckout}
            onCheckin={handleCheckin}
          />
        )}

        {activeView === 'admin' && (
          currentUser.role === 'admin' ? (
            <AdminDashboard
              instruments={instruments}
              logs={logs}
              stats={stats}
              onAddInstrument={handleAddInstrument}
              onUpdateInstrument={handleUpdateInstrument}
              onDeleteInstrument={handleDeleteInstrument}
              onCheckin={handleCheckin}
            />
          ) : (
            <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
              <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.5rem' }}>🛡️ Admin Authorization Required</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                Your current account ({currentUser.name}) is registered as a Shoot Crew member.
              </p>
              <button onClick={handleLogout} className="btn-primary">
                Switch to Admin Account
              </button>
            </div>
          )
        )}
      </main>

      {/* Footer */}
      <footer style={{
        textAlign: 'center',
        padding: '1.5rem',
        borderTop: '1px solid var(--border-color)',
        color: 'var(--text-dim)',
        fontSize: '0.8rem',
        background: 'rgba(10, 14, 23, 0.9)'
      }}>
        🎬 Studio Instrument & Equipment Management System
      </footer>

    </div>
  );
}
