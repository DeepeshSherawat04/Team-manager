// components/auth/RegisterForm.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';
import { User, Mail, Lock, Eye, EyeOff } from 'lucide-react';

const iconStyle = {
  position: 'absolute', left: 14,
  top: '50%', transform: 'translateY(-50%)',
  color: '#9ca3af', pointerEvents: 'none',
};

const baseInput = {
  width: '100%', boxSizing: 'border-box',
  padding: '13px 14px 13px 42px',
  border: '1px solid #e5e7eb',
  borderRadius: 10, fontSize: 14,
  fontFamily: "'Inter', sans-serif",
  background: '#f9fafb', color: '#111827',
  outline: 'none', transition: 'border-color 0.15s, box-shadow 0.15s',
};

const focusedInput = {
  ...baseInput,
  borderColor: '#2d7a60',
  boxShadow: '0 0 0 3px rgba(45,122,96,0.1)',
  background: '#fff',
};

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading]   = useState(false);
  const [focused, setFocused]   = useState('');

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = e =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      toast.error('Please fill in all fields'); return;
    }
    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters'); return;
    }
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match'); return;
    }
    setLoading(true);
    try {
      await register({ name: formData.name, email: formData.email, password: formData.password });
      toast.success('Account created successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const s = (name) => focused === name ? focusedInput : baseInput;

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%' }}>

      {/* Full Name */}
      <div style={{ position: 'relative' }}>
        <User size={16} style={iconStyle} />
        <input
          type="text" name="name"
          value={formData.name} onChange={handleChange}
          onFocus={() => setFocused('name')} onBlur={() => setFocused('')}
          placeholder="Jane Smith" required
          style={s('name')}
        />
      </div>

      {/* Work Email */}
      <div style={{ position: 'relative' }}>
        <Mail size={16} style={iconStyle} />
        <input
          type="email" name="email"
          value={formData.email} onChange={handleChange}
          onFocus={() => setFocused('email')} onBlur={() => setFocused('')}
          placeholder="jane@company.com" required
          style={s('email')}
        />
      </div>

      {/* Password */}
      <div>
        <div style={{ position: 'relative' }}>
          <Lock size={16} style={iconStyle} />
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            value={formData.password} onChange={handleChange}
            onFocus={() => setFocused('password')} onBlur={() => setFocused('')}
            placeholder="Min. 6 characters" required minLength={6}
            style={{ ...s('password'), paddingRight: 44 }}
          />
          <button
            type="button"
            onClick={() => setShowPassword(s => !s)}
            style={{
              position: 'absolute', right: 13, top: '50%', transform: 'translateY(-50%)',
              background: 'none', border: 'none', cursor: 'pointer',
              color: '#9ca3af', padding: 0, display: 'flex',
            }}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        <p style={{ fontSize: 11.5, color: '#9ca3af', margin: '5px 0 0 2px' }}>
          Must be at least 6 characters long.
        </p>
      </div>

      {/* Confirm Password */}
      <div style={{ position: 'relative' }}>
        <Lock size={16} style={iconStyle} />
        <input
          type={showPassword ? 'text' : 'password'}
          name="confirmPassword"
          value={formData.confirmPassword} onChange={handleChange}
          onFocus={() => setFocused('confirm')} onBlur={() => setFocused('')}
          placeholder="Confirm password" required
          style={s('confirm')}
        />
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
          transition: 'background 0.15s', marginTop: 4,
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
            Creating account...
          </>
        ) : (
          'Create account →'
        )}
      </button>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </form>
  );
};

export default RegisterForm;