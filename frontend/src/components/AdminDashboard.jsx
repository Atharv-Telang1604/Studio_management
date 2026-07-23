import React, { useState } from 'react';
import { ShieldCheck, Package, CheckCircle2, Clock, AlertTriangle, Download, Plus, Trash2, Edit3, Filter, Search } from 'lucide-react';

export default function AdminDashboard({ instruments, logs, stats, onAddInstrument, onUpdateInstrument, onDeleteInstrument, onCheckin }) {
  const [activeTab, setActiveTab] = useState('live'); // 'live', 'inventory', 'history'
  
  // New Instrument Modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [newAssetId, setNewAssetId] = useState('');
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('Camera');
  const [newCondition, setNewCondition] = useState('Good');

  // Filters
  const [invSearch, setInvSearch] = useState('');
  const [invCategory, setInvCategory] = useState('All');

  const handleCreateInstrument = (e) => {
    e.preventDefault();
    if (!newAssetId || !newName) return;

    onAddInstrument({
      asset_id: newAssetId,
      name: newName,
      category: newCategory,
      department: 'Production',
      condition: newCondition
    });

    setNewAssetId('');
    setNewName('');
    setShowAddModal(false);
  };

  // Export logs to CSV
  const exportToCSV = () => {
    if (!logs || logs.length === 0) return alert('No logs to export');
    
    let csvContent = 'data:text/csv;charset=utf-8,ID,User Name,Location/Purpose,Status,Out Time,Expected Return,Actual Return,Items\n';
    
    logs.forEach(log => {
      const itemsList = log.items.map(i => i.name).join(' | ');
      csvContent += `"${log.id}","${log.user_name}","${log.location_purpose}","${log.status}","${log.out_time}","${log.expected_in_time}","${log.actual_in_time || ''}","${itemsList}"\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Studio_Equipment_Log_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredInventory = instruments.filter(item => {
    const itemCat = (item.category || '').toLowerCase().trim();
    const targetCat = invCategory.toLowerCase().trim();
    const matchesCategory = invCategory === 'All' || itemCat.includes(targetCat) || targetCat.includes(itemCat);
    const matchesSearch = (item.name || '').toLowerCase().includes(invSearch.toLowerCase()) ||
                          (item.asset_id || '').toLowerCase().includes(invSearch.toLowerCase()) ||
                          (item.assigned_to && item.assigned_to.toLowerCase().includes(invSearch.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      
      {/* Overview Stat Metric Cards (Total Inventory, In Studio Available, Out on Shoot) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
        
        <div className="glass-panel" style={{ padding: '1.25rem', borderLeft: '4px solid #6366f1' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.5px' }}>TOTAL INVENTORY</span>
            <Package color="#6366f1" size={24} />
          </div>
          <p style={{ fontSize: '2rem', fontWeight: 800, marginTop: '0.4rem' }}>
            {instruments ? instruments.length : stats.totalInstruments}
          </p>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Master equipment catalog items</span>
        </div>

        <div className="glass-panel" style={{ padding: '1.25rem', borderLeft: '4px solid #10b981' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.5px' }}>IN STUDIO AVAILABLE</span>
            <CheckCircle2 color="#10b981" size={24} />
          </div>
          <p style={{ fontSize: '2rem', fontWeight: 800, marginTop: '0.4rem', color: '#34d399' }}>
            {instruments ? instruments.filter(i => {
              const st = (i.status || '').toLowerCase().trim();
              return st === 'available' || st === 'good';
            }).length : stats.available}
          </p>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Ready for outdoor shoot check-out</span>
        </div>

        <div className="glass-panel" style={{ padding: '1.25rem', borderLeft: '4px solid #f59e0b' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.5px' }}>OUT ON SHOOT</span>
            <Clock color="#f59e0b" size={24} />
          </div>
          <p style={{ fontSize: '2rem', fontWeight: 800, marginTop: '0.4rem', color: '#fbbf24' }}>
            {instruments ? instruments.filter(i => (i.status || '').toLowerCase().trim() === 'checked out').length : stats.checkedOut}
          </p>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Currently taken outdoor by shoot crew</span>
        </div>

      </div>

      {/* Admin Panel Sub-Navigation */}
      <div className="glass-panel" style={{ padding: '0.5rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            onClick={() => setActiveTab('live')}
            className={activeTab === 'live' ? 'btn-primary' : 'btn-secondary'}
            style={{ fontSize: '0.85rem' }}
          >
            🔥 Who Has What Right Now ({logs.filter(l => l.status === 'ACTIVE').length})
          </button>

          <button
            onClick={() => setActiveTab('inventory')}
            className={activeTab === 'inventory' ? 'btn-primary' : 'btn-secondary'}
            style={{ fontSize: '0.85rem' }}
          >
            📦 Master Equipment Catalog
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={activeTab === 'history' ? 'btn-primary' : 'btn-secondary'}
            style={{ fontSize: '0.85rem' }}
          >
            📜 Full Checkout History
          </button>
        </div>

        <button onClick={exportToCSV} className="btn-secondary" style={{ fontSize: '0.85rem' }}>
          <Download size={16} /> Export CSV Report
        </button>
      </div>

      {/* TAB 1: WHO HAS WHAT RIGHT NOW (LIVE BOARD) */}
      {activeTab === 'live' && (
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.25rem' }}>
            Current Active Outdoor Equipment Assignments
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
            Real-time breakdown showing exactly which crew member holds which equipment.
          </p>

          {stats.activeAssignments.length === 0 ? (
            <div style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              <CheckCircle2 size={40} color="var(--success)" style={{ marginBottom: '0.5rem' }} />
              <p style={{ fontSize: '1rem', fontWeight: 600 }}>All equipment is currently in studio!</p>
              <span style={{ fontSize: '0.8rem' }}>No active outdoor shoots at this moment.</span>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Staff / Crew Person</th>
                    <th>Shoot Location / Purpose</th>
                    <th>Equipment Assigned</th>
                    <th>Out Time</th>
                    <th>Expected Return</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.activeAssignments.map(log => (
                    <tr key={log.id}>
                      <td style={{ fontWeight: 700, color: '#60a5fa' }}>{log.user_name}</td>
                      <td style={{ color: 'var(--text-main)' }}>{log.location_purpose}</td>
                      <td>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                          {log.items.map((i, idx) => (
                            <span key={idx} style={{ fontSize: '0.8rem', background: 'rgba(255, 255, 255, 0.05)', padding: '2px 6px', borderRadius: '4px' }}>
                              • {i.name}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        {new Date(log.out_time).toLocaleString()}
                      </td>
                      <td style={{ fontSize: '0.8rem', color: 'var(--warning)' }}>
                        {new Date(log.expected_in_time).toLocaleString()}
                      </td>
                      <td>
                        <button
                          onClick={() => onCheckin(log.id, 'Returned via Admin Override')}
                          className="btn-success"
                          style={{ fontSize: '0.75rem', padding: '0.35rem 0.75rem' }}
                        >
                          Check IN / Return
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: MASTER INVENTORY CATALOG */}
      {activeTab === 'inventory' && (
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Master Equipment Inventory</h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Manage studio items, conditions, and stock status.</p>
            </div>
            <button onClick={() => setShowAddModal(true)} className="btn-primary">
              <Plus size={16} /> Add New Equipment
            </button>
          </div>

          {/* Filter Bar */}
          <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
              <Search size={16} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                className="form-control"
                style={{ paddingLeft: '2.2rem' }}
                placeholder="Search asset ID, name, or assigned person..."
                value={invSearch}
                onChange={(e) => setInvSearch(e.target.value)}
              />
            </div>
            <select
              className="form-control"
              style={{ width: '180px' }}
              value={invCategory}
              onChange={(e) => setInvCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Camera">Cameras</option>
              <option value="Lens">Lenses</option>
              <option value="Tripod">Tripods</option>
              <option value="Mic">Mics</option>
              <option value="Lights">Lights</option>
              <option value="Stand">Stands</option>
              <option value="Card">Memory Cards</option>
              <option value="Accessory">Accessories</option>
            </select>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Asset ID</th>
                  <th>Instrument Name</th>
                  <th>Category</th>
                  <th>Condition</th>
                  <th>Current Status</th>
                  <th>Assigned Person</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredInventory.map(item => (
                  <tr key={item.id}>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {item.asset_id}
                    </td>
                    <td style={{ fontWeight: 600 }}>{item.name}</td>
                    <td><span className="badge badge-inactive">{item.category}</span></td>
                    <td>
                      <select
                        style={{
                          background: 'rgba(0,0,0,0.4)',
                          color: 'var(--text-main)',
                          border: '1px solid var(--border-color)',
                          borderRadius: '6px',
                          padding: '2px 6px',
                          fontSize: '0.8rem'
                        }}
                        value={item.condition}
                        onChange={(e) => onUpdateInstrument(item.id, { condition: e.target.value })}
                      >
                        <option value="Good">Good</option>
                        <option value="Needs Repair">Needs Repair</option>
                        <option value="Under repair">Under repair</option>
                      </select>
                    </td>
                    <td>
                      {item.status === 'Available' && <span className="badge badge-available">In Studio</span>}
                      {item.status === 'Checked Out' && <span className="badge badge-checkedout">Checked Out</span>}
                      {item.status === 'Under repair' && <span className="badge badge-repair">Under repair</span>}
                      {item.status === 'Inactive' && <span className="badge badge-inactive">Inactive</span>}
                    </td>
                    <td style={{ fontSize: '0.85rem', color: item.assigned_to ? '#60a5fa' : 'var(--text-dim)' }}>
                      {item.assigned_to ? `👤 ${item.assigned_to}` : '—'}
                    </td>
                    <td>
                      <button
                        onClick={() => {
                          if (confirm(`Delete ${item.name}?`)) onDeleteInstrument(item.id);
                        }}
                        style={{ border: 'none', background: 'transparent', color: '#ef4444', cursor: 'pointer', padding: '4px' }}
                        title="Delete Equipment"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: FULL CHECKOUT HISTORY LOG */}
      {activeTab === 'history' && (
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.25rem' }}>Full Check-Out & Return History Audit</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Historical record of all studio equipment borrowing activities.</p>

          <div style={{ overflowX: 'auto' }}>
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Person Name</th>
                  <th>Location / Purpose</th>
                  <th>Items Checked Out</th>
                  <th>Out Time</th>
                  <th>Return Time</th>
                  <th>Status</th>
                  <th>Return Notes</th>
                </tr>
              </thead>
              <tbody>
                {logs.map(log => (
                  <tr key={log.id}>
                    <td style={{ fontWeight: 600, color: 'var(--text-main)' }}>{log.user_name}</td>
                    <td style={{ fontSize: '0.85rem' }}>{log.location_purpose}</td>
                    <td style={{ fontSize: '0.8rem' }}>
                      {log.items.map(i => i.name).join(', ')}
                    </td>
                    <td style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {new Date(log.out_time).toLocaleString()}
                    </td>
                    <td style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {log.actual_in_time ? new Date(log.actual_in_time).toLocaleString() : 'Not returned yet'}
                    </td>
                    <td>
                      {log.status === 'ACTIVE' ? (
                        <span className="badge badge-checkedout">OUT ON SHOOT</span>
                      ) : (
                        <span className="badge badge-available">RETURNED</span>
                      )}
                    </td>
                    <td style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                      {log.return_notes || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ADD INSTRUMENT MODAL */}
      {showAddModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
        }}>
          <div className="glass-panel" style={{ width: '90%', maxWidth: '450px', padding: '1.75rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1rem' }}>Add New Studio Instrument</h3>
            
            <form onSubmit={handleCreateInstrument} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label className="form-label">Asset ID / Code</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. AST-051 or SONY-M4-02"
                  value={newAssetId}
                  onChange={(e) => setNewAssetId(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="form-label">Instrument / Equipment Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Sony Alpha M5 Lens 85mm"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="form-label">Category</label>
                <select className="form-control" value={newCategory} onChange={(e) => setNewCategory(e.target.value)}>
                  <option value="Camera">Camera</option>
                  <option value="Lens">Lens</option>
                  <option value="Tripod">Tripod</option>
                  <option value="Mic">Mic</option>
                  <option value="Lights">Lights</option>
                  <option value="Stand">Stand</option>
                  <option value="Card">Memory Card</option>
                  <option value="Accessory">Accessory</option>
                </select>
              </div>

              <div>
                <label className="form-label">Initial Condition</label>
                <select className="form-control" value={newCondition} onChange={(e) => setNewCondition(e.target.value)}>
                  <option value="Good">Good</option>
                  <option value="Needs Repair">Needs Repair</option>
                  <option value="Under repair">Under repair</option>
                </select>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                <button type="button" className="btn-secondary" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Save to Inventory</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
