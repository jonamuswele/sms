import React, { useState } from 'react';
import {
  Users,
  ShieldCheck,
  Crown,
  Server,
  Building2,
  Lock,
  UserPlus,
  AlertTriangle,
  CheckCircle2,
  Search,
  Key,
  Edit,
  X
} from 'lucide-react';
import { NIHSA_DEPARTMENTS } from '../services/nihsaData';

export default function NihsaStaffManagementPage({
  currentUser,
  users,
  onToggleUserStatus,
  onDeleteUser,
  onAddUser,
  onUpdateUser
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRoleFilter, setSelectedRoleFilter] = useState('ALL');

  // Edit Officer & Password Modal State
  const [editingUser, setEditingUser] = useState(null);
  const [editName, setEditName] = useState('');
  const [editTitle, setEditTitle] = useState('');
  const [editPassword, setEditPassword] = useState('');

  // Register New User State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserRole, setNewUserRole] = useState('DIRECTOR');
  const [newUserDept, setNewUserDept] = useState('HGIS');

  // Check if active user has supervisory authority over target user
  const canManageUser = (targetUser) => {
    if (!currentUser) return false;
    if (currentUser.id === targetUser.id) return true; // Can manage own profile

    // DG & ITC manage everyone agency-wide
    if (currentUser.role === 'DG' || currentUser.role === 'ITC') return true;

    // Directors manage everyone in their department
    if (currentUser.role === 'DIRECTOR' && currentUser.departmentId === targetUser.departmentId) {
      return targetUser.role !== 'DG' && targetUser.role !== 'ITC';
    }

    // Unit Heads manage desk officers in their unit
    if (currentUser.role === 'UNIT_HEAD' && currentUser.unitId === targetUser.unitId) {
      return targetUser.role === 'TABLE_OFFICER';
    }

    return false;
  };

  const handleSaveUserEdit = (e) => {
    e.preventDefault();
    if (!editingUser) return;

    if (onUpdateUser) {
      onUpdateUser(editingUser.id, {
        name: editName,
        title: editTitle,
        password: editPassword || 'NihsaSecure2026!'
      });
    }
    alert(`Account for ${editName} updated successfully! (Name & Password changed)`);
    setEditingUser(null);
  };

  const handleRegisterUser = (e) => {
    e.preventDefault();
    if (!newUserName) return;

    const deptObj = NIHSA_DEPARTMENTS.find(d => d.code === newUserDept) || NIHSA_DEPARTMENTS[0];

    const newUser = {
      id: `USER-${Date.now()}`,
      name: newUserName,
      role: newUserRole,
      title: `${newUserRole.replace('_', ' ')} Officer`,
      departmentId: deptObj.id,
      departmentName: deptObj.name,
      departmentCode: deptObj.code,
      email: `${newUserName.toLowerCase().replace(/\s+/g, '.')}@nihsa.gov.ng`,
      status: 'Active',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
    };

    onAddUser(newUser);
    setNewUserName('');
    setShowAddModal(false);
  };

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          u.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (u.departmentName && u.departmentName.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesRole = selectedRoleFilter === 'ALL' || u.role === selectedRoleFilter;

    // Filter by hierarchy scope if not DG/ITC
    if (currentUser.role === 'DIRECTOR') {
      return u.departmentId === currentUser.departmentId && matchesSearch && matchesRole;
    }
    if (currentUser.role === 'UNIT_HEAD') {
      return u.unitId === currentUser.unitId && matchesSearch && matchesRole;
    }

    return matchesSearch && matchesRole;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

      {/* HEADER BAR */}
      <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '20px 24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', fontFamily: 'var(--font-serif)', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Users size={24} color="#0284c7" /> Staff & User Account Administration
          </h1>
          <p style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '2px' }}>
            Hierarchical Authority Scope: <strong>{currentUser.name}</strong> ({currentUser.role})
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          style={{
            background: '#0f172a',
            color: '#ffffff',
            border: 'none',
            padding: '10px 16px',
            fontSize: '0.78rem',
            fontWeight: 800,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <UserPlus size={15} color="#38bdf8" /> Register New Agency Account
        </button>
      </div>

      {/* SEARCH AND ROLE FILTERS */}
      <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '14px 20px', display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ position: 'relative', flexGrow: 1, maxWidth: '400px' }}>
          <Search size={16} color="#94a3b8" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            placeholder="Search staff officer by name or department..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{ width: '100%', padding: '8px 12px 8px 36px', fontSize: '0.8rem', border: '1px solid #c7d9f5', background: '#f0f5ff' }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748b' }}>Filter Role:</span>
          <select
            value={selectedRoleFilter}
            onChange={e => setSelectedRoleFilter(e.target.value)}
            style={{ padding: '6px 12px', fontSize: '0.78rem', border: '1px solid #c7d9f5', background: '#ffffff' }}
          >
            <option value="ALL">All Roles</option>
            <option value="DG">Director General</option>
            <option value="ITC">ITC Admin</option>
            <option value="DIRECTOR">Directorate Director</option>
            <option value="UNIT_HEAD">Unit Head</option>
            <option value="TABLE_OFFICER">Desk Officer</option>
          </select>
        </div>
      </div>

      {/* STAFF LIST TABLE WITH EDIT OFFICER & CHANGE PASSWORD BUTTONS */}
      <div style={{ background: '#ffffff', border: '1px solid #c7d9f5', padding: '20px', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
          <thead>
            <tr style={{ background: '#f0f5ff', borderBottom: '2px solid #c7d9f5', textAlign: 'left', color: '#0f172a', fontWeight: 800 }}>
              <th style={{ padding: '10px 12px' }}>Officer Name</th>
              <th style={{ padding: '10px 12px' }}>Role</th>
              <th style={{ padding: '10px 12px' }}>Directorate</th>
              <th style={{ padding: '10px 12px' }}>Status</th>
              <th style={{ padding: '10px 12px', textAlign: 'right' }}>Hierarchical Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(userItem => {
              const isSuperior = canManageUser(userItem);

              return (
                <tr key={userItem.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <img src={userItem.avatar} alt={userItem.name} style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }} />
                    <div>
                      <div style={{ fontWeight: 800, color: '#0f172a' }}>{userItem.name}</div>
                      <div style={{ fontSize: '0.7rem', color: '#64748b' }}>{userItem.title}</div>
                    </div>
                  </td>

                  <td style={{ padding: '12px' }}>
                    <span style={{
                      background: userItem.role === 'DG' ? '#fef3c7' : userItem.role === 'ITC' ? '#e0f2fe' : '#f0f5ff',
                      color: userItem.role === 'DG' ? '#b45309' : userItem.role === 'ITC' ? '#0369a1' : '#334155',
                      padding: '2px 8px',
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      border: '1px solid #c7d9f5'
                    }}>
                      {userItem.role}
                    </span>
                  </td>

                  <td style={{ padding: '12px', color: '#334155', fontWeight: 600 }}>
                    {userItem.departmentName || 'Agency Executive'}
                  </td>

                  <td style={{ padding: '12px' }}>
                    <span style={{
                      background: userItem.status === 'Active' ? '#dcfce7' : '#fee2e2',
                      color: userItem.status === 'Active' ? '#15803d' : '#b91c1c',
                      padding: '2px 8px',
                      fontSize: '0.68rem',
                      fontWeight: 800
                    }}>
                      {userItem.status}
                    </span>
                  </td>

                  <td style={{ padding: '12px', textAlign: 'right' }}>
                    {isSuperior ? (
                      <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
                        {/* EDIT OFFICER & CHANGE PASSWORD BUTTON */}
                        <button
                          onClick={() => {
                            setEditingUser(userItem);
                            setEditName(userItem.name);
                            setEditTitle(userItem.title);
                            setEditPassword('NihsaSecure2026!');
                          }}
                          style={{
                            background: '#0284c7',
                            color: '#ffffff',
                            border: 'none',
                            padding: '4px 10px',
                            fontSize: '0.7rem',
                            fontWeight: 800,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px'
                          }}
                        >
                          <Edit size={12} /> Edit Name / Password
                        </button>

                        <button
                          onClick={() => onToggleUserStatus(userItem.id)}
                          style={{
                            background: userItem.status === 'Active' ? '#dc2626' : '#16a34a',
                            color: '#ffffff',
                            border: 'none',
                            padding: '4px 10px',
                            fontSize: '0.7rem',
                            fontWeight: 800,
                            cursor: 'pointer'
                          }}
                        >
                          {userItem.status === 'Active' ? 'Suspend' : 'Activate'}
                        </button>
                      </div>
                    ) : (
                      <span style={{ fontSize: '0.7rem', color: '#94a3b8' }}>🔒 Requires Higher Authority</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* EDIT OFFICER NAME & PASSWORD MODAL */}
      {editingUser && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(15, 23, 42, 0.7)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <form onSubmit={handleSaveUserEdit} style={{ background: '#ffffff', border: '2px solid #0f172a', maxWidth: '540px', width: '100%', padding: '24px', boxShadow: '0 20px 50px rgba(0,0,0,0.3)', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ borderBottom: '1px solid #c7d9f5', paddingBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Key size={18} color="#0284c7" /> Update Officer Credentials & Name
              </h3>
              <button type="button" onClick={() => setEditingUser(null)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}><X size={20} /></button>
            </div>

            <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
              Supervisory Authority: <strong>{currentUser.role} Scope</strong>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0f172a' }}>Officer Full Name:</label>
              <input type="text" value={editName} onChange={e => setEditName(e.target.value)} required style={{ padding: '8px', fontSize: '0.82rem', border: '1px solid #c7d9f5' }} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0f172a' }}>Official Job Title:</label>
              <input type="text" value={editTitle} onChange={e => setEditTitle(e.target.value)} required style={{ padding: '8px', fontSize: '0.82rem', border: '1px solid #c7d9f5' }} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 800, color: '#0f172a' }}>New Account Password:</label>
              <input type="password" value={editPassword} onChange={e => setEditPassword(e.target.value)} required style={{ padding: '8px', fontSize: '0.82rem', border: '1px solid #c7d9f5' }} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '8px' }}>
              <button type="button" onClick={() => setEditingUser(null)} style={{ background: '#f0f5ff', padding: '6px 14px', border: '1px solid #c7d9f5', cursor: 'pointer' }}>Cancel</button>
              <button type="submit" style={{ background: '#0f172a', color: '#fff', padding: '6px 14px', border: 'none', fontWeight: 800, cursor: 'pointer' }}>Save Changes & Update Password</button>
            </div>
          </form>
        </div>
      )}

      {/* REGISTER NEW USER MODAL */}
      {showAddModal && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(15, 23, 42, 0.7)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <form onSubmit={handleRegisterUser} style={{ background: '#ffffff', border: '2px solid #0f172a', maxWidth: '540px', width: '100%', padding: '24px', boxShadow: '0 20px 50px rgba(0,0,0,0.3)', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>Register New Agency Account</h3>
            <input type="text" placeholder="Officer Full Name" value={newUserName} onChange={e => setNewUserName(e.target.value)} required style={{ padding: '8px', fontSize: '0.82rem', border: '1px solid #c7d9f5' }} />
            <select value={newUserRole} onChange={e => setNewUserRole(e.target.value)} style={{ padding: '8px', fontSize: '0.82rem', border: '1px solid #c7d9f5' }}>
              <option value="DIRECTOR">Directorate Director</option>
              <option value="UNIT_HEAD">Unit Head</option>
              <option value="TABLE_OFFICER">Desk Officer</option>
            </select>
            <select value={newUserDept} onChange={e => setNewUserDept(e.target.value)} style={{ padding: '8px', fontSize: '0.82rem', border: '1px solid #c7d9f5' }}>
              {NIHSA_DEPARTMENTS.map(d => (
                <option key={d.id} value={d.code}>{d.code} — {d.name}</option>
              ))}
            </select>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '8px' }}>
              <button type="button" onClick={() => setShowAddModal(false)} style={{ background: '#f0f5ff', padding: '6px 14px', border: '1px solid #c7d9f5', cursor: 'pointer' }}>Cancel</button>
              <button type="submit" style={{ background: '#0f172a', color: '#fff', padding: '6px 14px', border: 'none', fontWeight: 800, cursor: 'pointer' }}>Register Account</button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
