import React, { useState, useEffect } from 'react';
import { LogOut, LogIn, Search, CheckSquare, Square, Calendar, MapPin, User, PackageCheck, AlertCircle, Clock, Zap } from 'lucide-react';

const FALLBACK_INSTRUMENTS = [
  { id: '1', asset_id: 'AST-001', name: 'Sony camcorder 4k_PXWZ90_7006034', category: 'Camera', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '2', asset_id: 'AST-002', name: 'Sony camcorder 4k_battery_digitech', category: 'Accessory', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '3', asset_id: 'AST-003', name: 'Sony camcorder 4k_battery_sony_20180928WBA', category: 'Accessory', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '4', asset_id: 'AST-004', name: 'Sony camcorder 4k_charger_WIRE', category: 'Accessory', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '5', asset_id: 'AST-005', name: 'Sony Alpha M4_LENS_50MM_1.8_2643282', category: 'Lens', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '6', asset_id: 'AST-006', name: 'Sony Alpha M4_BODY_8509158', category: 'Camera', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '7', asset_id: 'AST-007', name: 'Sony alpha M4 DC CONNECTOR', category: 'Accessory', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '8', asset_id: 'AST-008', name: 'Sony Alpha M4_BATTERY_2025AAAWHB', category: 'Accessory', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '9', asset_id: 'AST-009', name: 'Sony Alpha M4_BATTERY_20250803WHB', category: 'Accessory', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '10', asset_id: 'AST-010', name: 'Sony Alpha M4_CHARGER_25105PA1018082', category: 'Accessory', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '11', asset_id: 'AST-011', name: 'OSMO', category: 'Camera', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '12', asset_id: 'AST-012', name: 'IPHONE_15PRO_1tb', category: 'Camera', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '13', asset_id: 'AST-013', name: 'IPHONE_16PRO_256gb', category: 'Camera', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '14', asset_id: 'AST-014', name: 'Lexsar professional_v30_256gb_l123898c0911731256b03250', category: 'Card', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '15', asset_id: 'AST-015', name: 'Lensar professional_silver_OSMO_sdcard_256GB', category: 'Card', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '16', asset_id: 'AST-016', name: 'Sony camcorder 4k_PRO GRADE Memory Card_64gb', category: 'Card', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '17', asset_id: 'AST-017', name: 'Heavy Tripod_SONY M4', category: 'Tripod', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '18', asset_id: 'AST-018', name: 'Heavy Tripod_Sony Camcorder', category: 'Tripod', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '19', asset_id: 'AST-019', name: 'Heavy Tripod_teleprompter', category: 'Tripod', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '20', asset_id: 'AST-020', name: 'camera bag_sony camcorder(1)', category: 'Accessory', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '21', asset_id: 'AST-021', name: 'camera bag_sony camcorder(2)', category: 'Accessory', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '22', asset_id: 'AST-022', name: 'camera bag_Sony Alpha M4', category: 'Accessory', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '23', asset_id: 'AST-023', name: 'samsung meomerycard_128gb_white color', category: 'Card', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '24', asset_id: 'AST-024', name: 'sandisk memoery card_128 gb_redblack color', category: 'Card', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '25', asset_id: 'AST-025', name: 'snoot_with_20 plates', category: 'Lights', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '26', asset_id: 'AST-026', name: 'reflector', category: 'Accessory', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '27', asset_id: 'AST-027', name: 'digitech tripod', category: 'Tripod', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '28', asset_id: 'AST-028', name: 'digitech mic', category: 'Mic', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '29', asset_id: 'AST-029', name: 'Holyland mic_reciever_transmitter_mobile and camera_eptoepcable(1)', category: 'Mic', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '30', asset_id: 'AST-030', name: 'Holyland mic_reciever_transmitter_mobile and camera_eptoepcable(2)', category: 'Mic', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '31', asset_id: 'AST-031', name: 'wipro rgb tube light(1)', category: 'Lights', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '32', asset_id: 'AST-032', name: 'wipro rgb tube light(2)', category: 'Lights', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '33', asset_id: 'AST-033', name: 'stand for wipro rgb (1)', category: 'Stand', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '34', asset_id: 'AST-034', name: 'stand for wipro rgb (2)', category: 'Stand', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '35', asset_id: 'AST-035', name: 'lc with cover (1)', category: 'Lights', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '36', asset_id: 'AST-036', name: 'lc with cover (2)', category: 'Lights', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '37', asset_id: 'AST-037', name: 'godox 200bi with honey comb(1) 85mm', category: 'Lights', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '38', asset_id: 'AST-038', name: 'godox 200bi with honey comb(2) 85mm', category: 'Lights', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '39', asset_id: 'AST-039', name: 'light stand for godox soft box (1)', category: 'Stand', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '40', asset_id: 'AST-040', name: 'light stand for godox soft box (2)', category: 'Stand', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '41', asset_id: 'AST-041', name: 'simpex 400bi with honey comb(1) 85mm', category: 'Lights', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '42', asset_id: 'AST-042', name: 'simpex 400bi with honey comb(2) 85mm', category: 'Lights', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '43', asset_id: 'AST-043', name: 'light stand for godox soft box (3)', category: 'Stand', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '44', asset_id: 'AST-044', name: 'light stand for godox soft box (4)', category: 'Stand', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '45', asset_id: 'AST-045', name: 'lc stand (1) stand_digitech', category: 'Stand', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '46', asset_id: 'AST-046', name: 'lc stand (2) stand_digitech', category: 'Stand', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '47', asset_id: 'AST-047', name: 'light stand for ring light', category: 'Stand', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '48', asset_id: 'AST-048', name: 'light stand A', category: 'Stand', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '49', asset_id: 'AST-049', name: 'light stand B', category: 'Stand', department: 'Production', condition: 'Good', status: 'Available' },
  { id: '50', asset_id: 'AST-050', name: 'ring light', category: 'Lights', department: 'Production', condition: 'Good', status: 'Available' }
];

export default function UserCheckout({ instruments = [], staffList = [], activeLogs = [], currentUser, onCheckout, onCheckin, onOpenAuth }) {
  // Use passed instruments if non-empty, otherwise use FALLBACK_INSTRUMENTS
  const rawList = (Array.isArray(instruments) && instruments.length > 0) ? instruments : FALLBACK_INSTRUMENTS;

  // Helper to format date for datetime-local input (YYYY-MM-DDTHH:MM)
  const getFormattedNow = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };

  // Helper for expected return (default +8 hours same day)
  const getFormattedReturnDefault = () => {
    const returnTime = new Date(Date.now() + 8 * 3600000);
    const year = returnTime.getFullYear();
    const month = String(returnTime.getMonth() + 1).padStart(2, '0');
    const day = String(returnTime.getDate()).padStart(2, '0');
    const hours = String(returnTime.getHours()).padStart(2, '0');
    const minutes = String(returnTime.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };

  const [userName, setUserName] = useState('');
  const [customUser, setCustomUser] = useState('');
  const [purpose, setPurpose] = useState('');
  
  // Date & Time states with Calendar same-day defaults
  const [outDate, setOutDate] = useState(getFormattedNow());
  const [expectedReturn, setExpectedReturn] = useState(getFormattedReturnDefault());
  
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);
  
  // Return Modal State
  const [returnModalLog, setReturnModalLog] = useState(null);
  const [returnNotes, setReturnNotes] = useState('');

  // Auto-fill logged-in user name if available
  useEffect(() => {
    if (currentUser) {
      setUserName(currentUser.name);
    }
  }, [currentUser]);

  // Available instruments list (Any instrument not checked out, under repair, or inactive)
  const availableInstruments = rawList.filter(inst => {
    const status = (inst.status || '').toLowerCase().trim();
    return status === 'available' || status === 'good' || (status !== 'checked out' && status !== 'under repair' && status !== 'inactive');
  });

  // Categories list
  const categories = ['All', 'Camera', 'Lens', 'Tripod', 'Mic', 'Lights', 'Stand', 'Card', 'Accessory'];

  // Filter instruments by search & category
  const filteredInstruments = availableInstruments.filter(inst => {
    const itemCat = (inst.category || '').toLowerCase().trim();
    const targetCat = selectedCategory.toLowerCase().trim();
    const matchesCategory = selectedCategory === 'All' || itemCat.includes(targetCat) || targetCat.includes(itemCat);
    const matchesSearch = (inst.name || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (inst.asset_id || '').toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleItemSelection = (item) => {
    if (selectedItems.find(i => i.id === item.id)) {
      setSelectedItems(selectedItems.filter(i => i.id !== item.id));
    } else {
      setSelectedItems([...selectedItems, item]);
    }
  };

  // Preset Date Selection Handlers (Same Day, Tomorrow, etc.)
  const setQuickTimeSlot = (hoursFromNow) => {
    const now = new Date();
    setOutDate(getFormattedNow());

    const returnDateObj = new Date(now.getTime() + hoursFromNow * 3600000);
    const year = returnDateObj.getFullYear();
    const month = String(returnDateObj.getMonth() + 1).padStart(2, '0');
    const day = String(returnDateObj.getDate()).padStart(2, '0');
    const hours = String(returnDateObj.getHours()).padStart(2, '0');
    const minutes = String(returnDateObj.getMinutes()).padStart(2, '0');
    setExpectedReturn(`${year}-${month}-${day}T${hours}:${minutes}`);
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    const finalUserName = (currentUser && currentUser.name) ? currentUser.name : (userName || '').trim();
    if (!finalUserName || !purpose || selectedItems.length === 0) {
      alert('Please enter your name, shoot location/purpose, and click on at least 1 instrument to select it.');
      return;
    }

    onCheckout({
      user_name: finalUserName,
      location_purpose: purpose,
      out_time: outDate ? new Date(outDate).toISOString() : new Date().toISOString(),
      expected_in_time: expectedReturn ? new Date(expectedReturn).toISOString() : new Date(Date.now() + 8 * 3600000).toISOString(),
      items: selectedItems.map(item => ({ id: item.id, name: item.name, category: item.category, asset_id: item.asset_id }))
    });

    // Reset Form
    setPurpose('');
    setSelectedItems([]);
  };

  const handleConfirmReturn = () => {
    if (!returnModalLog) return;
    onCheckin(returnModalLog.id, returnNotes);
    setReturnModalLog(null);
    setReturnNotes('');
  };

  // Filter all active outdoor shoot logs (items currently out)
  const activeOutdoorLogs = activeLogs.filter(log => log.status === 'ACTIVE');

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Active Borrowings & Check-IN Section - ALWAYS VISIBLE WHEN ITEMS ARE OUT ON SHOOT */}
      {activeOutdoorLogs.length > 0 ? (
        <section className="glass-panel" style={{ padding: '1.5rem', borderLeft: '4px solid var(--warning)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <PackageCheck color="var(--warning)" size={24} />
              <div>
                <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)' }}>
                  ⚡ Items Currently Out on Outdoor Shoot ({activeOutdoorLogs.length} Active Shoots)
                </h2>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Click <strong>Check IN / Return</strong> when equipment is brought back to studio stock.
                </p>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1rem' }}>
            {activeOutdoorLogs.map(log => (
              <div key={log.id} style={{
                background: 'rgba(10, 14, 23, 0.6)',
                border: '1px solid var(--border-color-glow)',
                borderRadius: '12px',
                padding: '1.1rem',
                display: 'flex',
                flexDirection: 'column',
                justify: 'space-between'
              }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#60a5fa', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <User size={14} /> {log.user_name}
                    </span>
                    <span className="badge badge-checkedout">OUT ON SHOOT</span>
                  </div>

                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <MapPin size={14} color="var(--accent-secondary)" /> {log.location_purpose}
                  </p>

                  <div style={{ background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', padding: '0.6rem', marginBottom: '0.75rem' }}>
                    <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-dim)', marginBottom: '0.3rem' }}>
                      EQUIPMENT TAKEN ({log.items.length}):
                    </p>
                    <ul style={{ listStyle: 'none', fontSize: '0.8rem', color: 'var(--text-main)' }}>
                      {log.items.map((item, idx) => (
                        <li key={idx} style={{ padding: '2px 0', display: 'flex', justifyContent: 'space-between' }}>
                          <span>• {item.name}</span>
                          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{item.category}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.5rem', borderTop: '1px solid var(--border-color)' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={13} /> Out: {new Date(log.out_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  <button
                    onClick={() => setReturnModalLog(log)}
                    className="btn-success"
                    style={{ fontSize: '0.85rem', fontWeight: 700, padding: '0.5rem 1rem' }}
                  >
                    <LogIn size={15} /> Check IN / Return
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <section className="glass-panel" style={{ padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', borderLeft: '4px solid var(--success)', background: 'rgba(16, 185, 129, 0.05)' }}>
          <PackageCheck color="var(--success)" size={22} />
          <div>
            <p style={{ fontSize: '0.88rem', fontWeight: 700, color: '#34d399' }}>All Equipment is Currently IN Studio</p>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>No outdoor shoots active right now. Submit a check-out entry below when taking instruments outside.</p>
          </div>
        </section>
      )}

      {/* Main Outdoor Check-Out Entry Form */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '1.5rem' }}>
        
        {/* Left Form: Details */}
        <div className="glass-panel" style={{ padding: '1.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
            <div>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <LogOut color="var(--accent-primary)" size={20} /> Outdoor Shoot Check-Out Entry
              </h2>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Make entry when taking instruments outside the studio.
              </p>
            </div>
          </div>

          <form onSubmit={handleCheckoutSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            
            {/* Person Name */}
            <div>
              <label className="form-label">Person / Crew Member Name</label>
              {currentUser ? (
                <div className="form-control" style={{ background: 'rgba(99, 102, 241, 0.1)', color: '#60a5fa', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <User size={16} /> {currentUser.name} ({currentUser.department || 'Crew'})
                </div>
              ) : (
                <div style={{ position: 'relative' }}>
                  <User size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    className="form-control"
                    style={{ paddingLeft: '2.4rem' }}
                    placeholder="Type crew member name manually..."
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    required
                  />
                </div>
              )}
            </div>

            {/* Shoot Purpose & Location */}
            <div>
              <label className="form-label">Shoot Location / Project Details</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Outdoor Video Shoot at Connaught Place"
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                required
              />
            </div>

            {/* CALENDAR & DATE SELECTOR FOR ANY DATE */}
            <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Calendar color="var(--accent-primary)" size={18} />
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>
                    Shoot Date & Time (Select Any Date)
                  </span>
                </div>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  📅 Pick any past, present, or future date
                </span>
              </div>

              {/* Quick Date Selector Pills */}
              <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => {
                    const now = new Date();
                    setOutDate(now.toISOString().slice(0, 16));
                  }}
                  style={{ fontSize: '0.72rem', padding: '4px 10px', borderRadius: '12px', border: '1px solid var(--border-color)', background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)', cursor: 'pointer' }}
                >
                  Today
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const tmr = new Date(Date.now() + 24 * 3600000);
                    setOutDate(tmr.toISOString().slice(0, 16));
                  }}
                  style={{ fontSize: '0.72rem', padding: '4px 10px', borderRadius: '12px', border: '1px solid var(--border-color)', background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)', cursor: 'pointer' }}
                >
                  Tomorrow
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const d2 = new Date(Date.now() + 2 * 24 * 3600000);
                    setOutDate(d2.toISOString().slice(0, 16));
                  }}
                  style={{ fontSize: '0.72rem', padding: '4px 10px', borderRadius: '12px', border: '1px solid var(--border-color)', background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)', cursor: 'pointer' }}
                >
                  +2 Days
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const d7 = new Date(Date.now() + 7 * 24 * 3600000);
                    setOutDate(d7.toISOString().slice(0, 16));
                  }}
                  style={{ fontSize: '0.72rem', padding: '4px 10px', borderRadius: '12px', border: '1px solid var(--border-color)', background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)', cursor: 'pointer' }}
                >
                  +7 Days (Next Week)
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label className="form-label" style={{ fontSize: '0.75rem' }}>Shoot Out Date & Time</label>
                  <div style={{ position: 'relative' }}>
                    <Calendar size={15} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--accent-primary)' }} />
                    <input
                      type="datetime-local"
                      className="form-control"
                      style={{ paddingLeft: '2.2rem', fontSize: '0.82rem', colorScheme: 'dark' }}
                      value={outDate}
                      onChange={(e) => setOutDate(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="form-label" style={{ fontSize: '0.75rem' }}>Expected Return Date & Time</label>
                  <div style={{ position: 'relative' }}>
                    <Calendar size={15} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--warning)' }} />
                    <input
                      type="datetime-local"
                      className="form-control"
                      style={{ paddingLeft: '2.2rem', fontSize: '0.82rem', colorScheme: 'dark' }}
                      value={expectedReturn}
                      onChange={(e) => setExpectedReturn(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Selected Instruments Count */}
            <div style={{
              background: 'rgba(99, 102, 241, 0.1)',
              border: '1px solid var(--border-color-glow)',
              borderRadius: '12px',
              padding: '1rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Selected Instruments:</span>
                <span style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--accent-primary)' }}>
                  {selectedItems.length} Items
                </span>
              </div>
              {selectedItems.length > 0 && (
                <div style={{ marginTop: '0.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {selectedItems.map(item => (
                    <span key={item.id} style={{
                      fontSize: '0.75rem',
                      background: 'rgba(255, 255, 255, 0.1)',
                      padding: '2px 8px',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      {item.name}
                      <button
                        type="button"
                        onClick={() => toggleItemSelection(item)}
                        style={{ border: 'none', background: 'transparent', color: '#ef4444', cursor: 'pointer', fontWeight: 700 }}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <button type="submit" className="btn-primary" style={{ justifyContent: 'center', padding: '0.85rem' }}>
              <LogOut size={18} /> Submit Outdoor Check-Out Entry
            </button>
          </form>
        </div>

        {/* Right Panel: Instrument Selector */}
        <div className="glass-panel" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Select Instruments from Master List</h3>
            <span style={{ fontSize: '0.8rem', color: 'var(--success)', fontWeight: 600 }}>
              {availableInstruments.length} Available in Studio
            </span>
          </div>

          {/* Search & Category Filters */}
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', flex: 1, minWidth: '180px' }}>
              <Search size={16} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                className="form-control"
                style={{ paddingLeft: '2.2rem', fontSize: '0.85rem' }}
                placeholder="Search instrument name or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div style={{ display: 'flex', gap: '0.4rem', overflowX: 'auto', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
            {categories.map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '0.35rem 0.75rem',
                  borderRadius: '20px',
                  border: '1px solid var(--border-color)',
                  background: selectedCategory === cat ? 'var(--accent-primary)' : 'rgba(255, 255, 255, 0.03)',
                  color: selectedCategory === cat ? '#fff' : 'var(--text-muted)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Available Equipment List */}
          <div style={{ flex: 1, overflowY: 'auto', maxHeight: '430px', paddingRight: '4px' }}>
            {filteredInstruments.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                <AlertCircle size={32} style={{ marginBottom: '0.5rem', opacity: 0.5 }} />
                <p>No available instruments match your filter.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {filteredInstruments.map(item => {
                  const isSelected = selectedItems.some(i => i.id === item.id);
                  return (
                    <div
                      key={item.id}
                      onClick={() => toggleItemSelection(item)}
                      style={{
                        padding: '0.75rem 1rem',
                        borderRadius: '10px',
                        border: isSelected ? '1px solid var(--accent-primary)' : '1px solid var(--border-color)',
                        background: isSelected ? 'rgba(99, 102, 241, 0.12)' : 'rgba(255, 255, 255, 0.02)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        {isSelected ? (
                          <CheckSquare size={18} color="var(--accent-primary)" />
                        ) : (
                          <Square size={18} color="var(--text-dim)" />
                        )}
                        <div>
                          <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-main)' }}>{item.name}</p>
                          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                            {item.asset_id} • {item.category}
                          </span>
                        </div>
                      </div>
                      <span className="badge badge-available">In Studio</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Returned Equipment History for Logged-In User */}
      {currentUser && (
        <section className="glass-panel" style={{ padding: '1.5rem', marginTop: '1rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            📜 My Equipment Return History
          </h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
            Record of equipment returned by <strong>{currentUser.name}</strong>.
          </p>

          {activeLogs.filter(l => l.status === 'RETURNED' && l.user_name.toLowerCase().includes(currentUser.name.toLowerCase())).length === 0 ? (
            <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontStyle: 'italic' }}>
              No returned equipment history yet. When you check IN equipment, your returned logs will appear here.
            </p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Shoot Location / Purpose</th>
                    <th>Returned Equipment</th>
                    <th>Out Time</th>
                    <th>Actual Return Time</th>
                    <th>Status</th>
                    <th>Return Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {activeLogs.filter(l => l.status === 'RETURNED' && l.user_name.toLowerCase().includes(currentUser.name.toLowerCase())).map(log => (
                    <tr key={log.id}>
                      <td style={{ fontWeight: 600 }}>{log.location_purpose}</td>
                      <td style={{ fontSize: '0.8rem' }}>{log.items.map(i => i.name).join(', ')}</td>
                      <td style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{new Date(log.out_time).toLocaleString()}</td>
                      <td style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{log.actual_in_time ? new Date(log.actual_in_time).toLocaleString() : 'Returned'}</td>
                      <td><span className="badge badge-available">RETURNED</span></td>
                      <td style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>{log.return_notes || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* Return Modal Dialog */}
      {returnModalLog && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.75)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div className="glass-panel" style={{ width: '90%', maxWidth: '480px', padding: '1.75rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <LogIn color="var(--success)" size={20} /> Check IN / Return Entry
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              Confirm return for <strong>{returnModalLog.user_name}</strong>
            </p>

            <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '10px', padding: '0.75rem', marginBottom: '1rem' }}>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>RETURNING ITEMS:</p>
              <ul style={{ fontSize: '0.85rem', paddingLeft: '1rem', marginTop: '0.3rem' }}>
                {returnModalLog.items.map((i, idx) => (
                  <li key={idx}>{i.name}</li>
                ))}
              </ul>
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label className="form-label">Condition Notes / Remarks (Optional)</label>
              <textarea
                className="form-control"
                rows="3"
                placeholder="e.g. Returned clean in original case. Lens cap intact."
                value={returnNotes}
                onChange={(e) => setReturnNotes(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
              <button
                className="btn-secondary"
                onClick={() => setReturnModalLog(null)}
              >
                Cancel
              </button>
              <button
                className="btn-success"
                onClick={handleConfirmReturn}
              >
                Confirm Return Entry
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
