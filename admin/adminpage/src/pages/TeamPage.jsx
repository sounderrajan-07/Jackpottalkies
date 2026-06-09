import React, { useState } from 'react';
import '../App.css';

function TeamPage({ team, setTeam }) {
  const [showModal, setShowModal] = useState(false);
  const [newMember, setNewMember] = useState({ name: '', role: '', avatar: '' });

  const handleAddMember = (e) => {
    e.preventDefault();
    if (!newMember.name || !newMember.role) return;

    const memberToAdd = {
      ...newMember,
      id: Date.now(),
      avatar: newMember.avatar || `https://i.pravatar.cc/150?u=${Date.now()}`
    };

    setTeam([...team, memberToAdd]);
    setShowModal(false);
    setNewMember({ name: '', role: '', avatar: '' });
  };

  return (
    <main className="dashboard-main">
      <div className="card-header" style={{ marginBottom: '24px' }}>
        <h1 className="page-title" style={{ margin: 0 }}>Team Members</h1>
        <button className="btn-outline" onClick={() => setShowModal(true)} style={{ backgroundColor: 'var(--accent-color)', color: '#000', border: 'none', padding: '10px 20px', fontWeight: 'bold' }}>
          + Add Member
        </button>
      </div>

      <div className="gallery-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '24px' }}>
        {team.map(member => (
          <div key={member.id} className="card" style={{ textAlign: 'center', padding: '32px 16px' }}>
            <img 
              src={member.avatar} 
              alt={member.name} 
              style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', marginBottom: '16px' }} 
            />
            <h3 style={{ fontSize: '16px', marginBottom: '4px' }}>{member.name}</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{member.role}</p>
            
            <button 
              onClick={() => setTeam(team.filter(m => m.id !== member.id))}
              style={{ marginTop: '16px', padding: '6px 12px', background: 'transparent', border: '1px solid #ef4444', color: '#ef4444', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* Add Member Modal */}
      {showModal && (
        <div className="sidebar-overlay open" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999 }}>
          <div className="card" style={{ width: '100%', maxWidth: '400px', backgroundColor: 'var(--bg-color)' }}>
            <div className="card-header">
              <h2>Add Team Member</h2>
              <button className="icon-btn" onClick={() => setShowModal(false)}>✖</button>
            </div>
            <form onSubmit={handleAddMember} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-secondary)' }}>Name</label>
                <input 
                  type="text" 
                  value={newMember.name} 
                  onChange={e => setNewMember({...newMember, name: e.target.value})}
                  style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--sidebar-bg)', color: 'var(--text-primary)' }}
                  required
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-secondary)' }}>Role</label>
                <input 
                  type="text" 
                  value={newMember.role} 
                  onChange={e => setNewMember({...newMember, role: e.target.value})}
                  style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--sidebar-bg)', color: 'var(--text-primary)' }}
                  required
                />
              </div>
              <button type="submit" style={{ marginTop: '16px', padding: '12px', background: 'var(--accent-color)', color: '#000', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>
                Add Member
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

export default TeamPage;
