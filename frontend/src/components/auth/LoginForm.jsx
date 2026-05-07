// components/auth/LoginForm.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';

/* ── Shared field wrapper ── */
const Field = ({ children }) => (
  <div style={{ position: 'relative', width: '100%' }}>
    {children}
  </div>
);

const iconStyle = {
  position: 'absolute', left: 14,
  top: '50%', transform: 'translateY(-50%)',
  color: '#9ca3af', pointerEvents: 'none',
};

const inputStyle = {
  width: '100%', boxSizing: 'border-box',
  padding: '13px 14px 13px 42px',
  border: '1px solid #e5e7eb',
  borderRadius: 10, fontSize: 14,
  fontFamily: "'Inter', sans-serif",
  background: '#f9fafb', color: '#111827',
  outline: 'none', transition: 'border-color 0.15s, box-shadow 0.15s',
};

const LoginForm = () => {
  const [formData, setFormData]       = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading]         = useState(false);
  const [focused, setFocused]         = useState('');

  const { login } = useAuth();

  const handleChange = e =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      toast.error('Please fill in all fields'); return;
    }
    setLoading(true);
    try {
      await login(formData);
      toast.success('Welcome back!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  const getFocusStyle = (name) =>
    focused === name
      ? { ...inputStyle, borderColor: '#2d7a60', boxShadow: '0 0 0 3px rgba(45,122,96,0.1)', background: '#fff' }
      : inputStyle;

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16, width: '100%' }}>

      {/* Email */}
      <Field>
        <Mail size={16} style={iconStyle} />
        <input
          type="email" name="email"
          value={formData.email}
          onChange={handleChange}
          onFocus={() => setFocused('email')}
          onBlur={() => setFocused('')}
          placeholder="you@company.com"
          required
          style={getFocusStyle('email')}
        />
      </Field>

      {/* Password */}
      <Field>
        <Lock size={16} style={iconStyle} />
        <input
          type={showPassword ? 'text' : 'password'}
          name="password"
          value={formData.password}
          onChange={handleChange}
          onFocus={() => setFocused('password')}
          onBlur={() => setFocused('')}
          placeholder="••••••••"
          required
          style={{ ...getFocusStyle('password'), paddingRight: 44 }}
        />
        <button
          type="button"
          onClick={() => setShowPassword(s => !s)}
          style={{
            position: 'absolute', right: 13,
            top: '50%', transform: 'translateY(-50%)',
            background: 'none', border: 'none',
            cursor: 'pointer', color: '#9ca3af', padding: 0,
            display: 'flex', alignItems: 'center',
          }}
        >
          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </Field>

      {/* Remember + Forgot */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 7, cursor: 'pointer' }}>
          <input
            type="checkbox"
            style={{
              width: 15, height: 15, accentColor: '#0d2b25',
              borderRadius: 4, cursor: 'pointer',
            }}
          />
          <span style={{ fontSize: 13, color: '#6b7280' }}>Remember me</span>
        </label>
        <Link
          to="/forgot-password"
          style={{ fontSize: 13, color: '#2d7a60', textDecoration: 'none', fontWeight: 500 }}
        >
          Forgot password?
        </Link>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        style={{
          width: '100%', padding: '13px',
          background: loading ? '#1a4a3a' : '#0d2b25',
          color: 'white', border: 'none', borderRadius: 10,
          fontSize: 15, fontWeight: 600,
          fontFamily: "'Inter', sans-serif",
          cursor: loading ? 'not-allowed' : 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          transition: 'background 0.15s',
          marginTop: 4,
        }}
        onMouseEnter={e => { if (!loading) e.currentTarget.style.background = '#123528'; }}
        onMouseLeave={e => { if (!loading) e.currentTarget.style.background = '#0d2b25'; }}
      >
        {loading ? (
          <>
            <svg style={{ animation: 'spin 1s linear infinite', width: 18, height: 18 }} viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)" strokeWidth="3" />
              <path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="3" strokeLinecap="round" />
            </svg>
            Signing in...
          </>
        ) : (
          'Sign in →'
        )}
      </button>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </form>
  );
};

export default LoginForm;