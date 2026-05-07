// components/projects/MemberList.jsx
import React, { useState } from 'react';
import { Users, X, UserPlus, Send } from 'lucide-react';

const BRAND = '#162c24';

/* Role badge */
const RoleBadge = ({ role }) => {
  const isAdmin = role === 'admin';
  return (
    <span style={{
      display: 'inline-block',
      padding: '2px 9px', borderRadius: 99,
      fontSize: 10, fontWeight: 700, letterSpacing: '0.06em',
      background: isAdmin ? '#f3e8ff' : '#f3f4f6',
      color: isAdmin ? '#7e22ce' : '#4b5563',
    }}>
      {role.toUpperCase()}
    </span>
  );
};

/* Avatar circle */
const Avatar = ({ name }) => (
  <div style={{
    width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
    background: '#f0fdf4', border: '1px solid #bbf7d0',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 14, fontWeight: 700, color: BRAND,
  }}>
    {name?.charAt(0).toUpperCase() || '?'}
  </div>
);

const MemberList = ({ members, onAddMember, onRemoveMember, isAdmin }) => {
  const [email, setEmail] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [adding, setAdding] = useState(false);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setAdding(true);
    try {
      await onAddMember({ email: email.trim(), role: 'member' });
      setEmail('');
      setShowForm(false);
    } catch (err) {
      console.error('Add member error:', err);
    } finally {
      setAdding(false);
    }
  };

  return (
    <div style={{
      background: '#fff',
      border: '1px solid #e5e7eb',
      borderRadius: 12,
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
      overflow: 'hidden',
    }}>
      {/* ── Card header ── */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 24px',
        borderBottom: showForm || members.length > 0 ? '1px solid #f3f4f6' : 'none',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Users size={16} color={BRAND} />
          <span style={{ fontSize: 14, fontWeight: 700, color: '#111827' }}>
            Team Members
          </span>
          <span style={{
            width: 20, height: 20, borderRadius: '50%',
            background: '#f3f4f6', color: '#6b7280',
            fontSize: 11, fontWeight: 600,
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {members.length}
          </span>
        </div>

        {isAdmin && (
          <button
            onClick={() => setShowForm(!showForm)}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 5,
              padding: '6px 12px', borderRadius: 8,
              border: '1px solid #d1d5db',
              background: showForm ? '#f9fafb' : '#fff',
              color: '#374151', fontSize: 12, fontWeight: 600,
              cursor: 'pointer', fontFamily: 'inherit',
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#f3f4f6'}
            onMouseLeave={e => e.currentTarget.style.background = showForm ? '#f9fafb' : '#fff'}
          >
            <UserPlus size={13} /> Add Member
          </button>
        )}
      </div>

      {/* ── Add member form ── */}
      {showForm && (
        <form
          onSubmit={handleAdd}
          style={{
            padding: '12px 24px',
            background: '#f9fafb',
            borderBottom: '1px solid #f3f4f6',
            display: 'flex', gap: 8,
          }}
        >
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Enter member's email address"
            required
            style={{
              flex: 1,
              padding: '8px 12px',
              border: '1px solid #d1d5db',
              borderRadius: 8, fontSize: 13,
              color: '#111827', outline: 'none',
              fontFamily: 'inherit',
              transition: 'border-color 0.15s',
            }}
            onFocus={e => e.target.style.borderColor = BRAND}
            onBlur={e => e.target.style.borderColor = '#d1d5db'}
          />
          <button
            type="submit"
            disabled={adding}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 5,
              padding: '8px 14px', borderRadius: 8,
              background: adding ? '#4a7a68' : BRAND,
              color: '#fff', border: 'none',
              fontSize: 13, fontWeight: 600,
              cursor: adding ? 'not-allowed' : 'pointer',
              fontFamily: 'inherit',
            }}
          >
            <Send size={13} />
            {adding ? 'Adding…' : 'Add'}
          </button>
          <button
            type="button"
            onClick={() => { setShowForm(false); setEmail(''); }}
            style={{
              padding: '8px 12px', borderRadius: 8,
              border: '1px solid #d1d5db',
              background: '#fff', color: '#6b7280',
              fontSize: 13, cursor: 'pointer', fontFamily: 'inherit',
            }}
          >
            Cancel
          </button>
        </form>
      )}

      {/* ── Members list ── */}
      {members.length === 0 ? (
        <div style={{ padding: '32px 24px', textAlign: 'center', color: '#9ca3af', fontSize: 13 }}>
          No members yet. Add someone to get started.
        </div>
      ) : (
        <div>
          {members.map((member, i) => (
            <div
              key={member.user._id}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '12px 24px',
                borderBottom: i < members.length - 1 ? '1px solid #f9fafb' : 'none',
                transition: 'background 0.1s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#fafafa'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              {/* Left: avatar + info */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                <Avatar name={member.user.name} />
                <div style={{ minWidth: 0 }}>
                  <p style={{
                    fontSize: 13, fontWeight: 600, color: '#111827',
                    margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                  }}>
                    {member.user.name}
                  </p>
                  <p style={{
                    fontSize: 11.5, color: '#9ca3af',
                    margin: '2px 0 0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                  }}>
                    {member.user.email}
                  </p>
                </div>
              </div>

              {/* Right: role + remove */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
                <RoleBadge role={member.role} />
                {isAdmin && member.role !== 'admin' && (
                  <button
                    onClick={() => onRemoveMember(member.user._id)}
                    title="Remove member"
                    style={{
                      width: 26, height: 26, borderRadius: 6,
                      border: '1px solid #fecaca',
                      background: '#fef2f2', color: '#ef4444',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      cursor: 'pointer', transition: 'all 0.12s',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = '#fee2e2'; e.currentTarget.style.borderColor = '#fca5a5'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = '#fef2f2'; e.currentTarget.style.borderColor = '#fecaca'; }}
                  >
                    <X size={12} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MemberList;