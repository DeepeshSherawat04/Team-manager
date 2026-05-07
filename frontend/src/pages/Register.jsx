// Register.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

/* ─── Fonts + global resets ─── */
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700;800&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    input::placeholder { color: #b0bec5; }
    .reg-btn { transition: background 0.2s, box-shadow 0.2s, transform 0.15s !important; }
    .reg-btn:hover { background: #155c58 !important; box-shadow: 0 8px 28px rgba(13,61,59,0.38) !important; transform: translateY(-1px); }
    .reg-btn:active { transform: translateY(0); }
    .signin-link:hover { opacity: 0.7; }
  `}</style>
);

/* ─── Icons ─── */
const IconTask = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
  </svg>
);
const IconUser = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
);
const IconMail = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2,4 12,13 22,4"/>
  </svg>
);
const IconLock = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);
const IconEye = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
  </svg>
);
const IconEyeOff = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
    <line x1="1" y1="1" x2="23" y2="23"/>
  </svg>
);

/* ─── Tokens ─── */
const C = { teal: '#0d3d3b', tealMid: '#155c58', tealAccent: '#0f7b74', tealLight: '#dff0ee', offWhite: '#f7f9f8' };
const FONT   = "'DM Sans', 'Segoe UI', sans-serif";
const SERIF  = "'Instrument Serif', Georgia, serif";

/* ─── Step component (right panel) ─── */
const Step = ({ n, title, body, last }) => (
  <div style={{ display: 'flex', gap: '20px' }}>
    {/* Timeline spine */}
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
      <div style={{
        width: '36px', height: '36px', borderRadius: '50%', flexShrink: 0,
        border: '1.5px solid rgba(15,123,116,0.7)',
        background: 'rgba(15,123,116,0.15)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#5ef0e0', fontWeight: 800, fontSize: '13px', fontFamily: FONT,
      }}>
        {n}
      </div>
      {!last && (
        <div style={{ flex: 1, width: '1px', background: 'rgba(255,255,255,0.1)', margin: '8px 0' }} />
      )}
    </div>
    {/* Content */}
    <div style={{ paddingBottom: last ? 0 : '28px' }}>
      <p style={{ color: '#fff', fontWeight: 700, fontSize: '14.5px', fontFamily: FONT, marginBottom: '5px' }}>{title}</p>
      <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px', fontFamily: FONT, lineHeight: 1.6 }}>{body}</p>
    </div>
  </div>
);

/* ─── Feature pill (right panel) ─── */
const Pill = ({ label }) => (
  <div style={{
    display: 'inline-flex', alignItems: 'center', gap: '7px',
    background: 'rgba(255,255,255,0.07)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '100px', padding: '7px 14px',
  }}>
    <span style={{ color: '#5ef0e0', fontSize: '12px' }}>✦</span>
    <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '12.5px', fontWeight: 500, fontFamily: FONT }}>{label}</span>
  </div>
);

/* ════════ REGISTER ════════ */
const Register = () => {
  const [formData, setFormData]    = useState({ name: '', email: '', password: '' });
  const [loading, setLoading]      = useState(false);
  const [showPw, setShowPw]        = useState(false);
  const [focused, setFocused]      = useState(null);
  const { register } = useAuth();
  const navigate      = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    try { await register(formData); toast.success('Registration successful!'); navigate('/dashboard'); }
    catch (err) { toast.error(err.response?.data?.message || 'Registration failed'); }
    finally { setLoading(false); }
  };

  const field = (name) => ({
    wrapper: {
      display: 'flex', alignItems: 'center', gap: '10px',
      background: focused === name ? '#fff' : C.offWhite,
      border: `1.5px solid ${focused === name ? C.tealAccent : 'transparent'}`,
      borderRadius: '12px', padding: '0 16px', height: '52px',
      transition: 'all 0.18s',
      boxShadow: focused === name ? `0 0 0 3px ${C.tealLight}` : 'none',
    },
    icon: { color: focused === name ? C.tealAccent : '#aab4be', display: 'flex', flexShrink: 0 },
    input: {
      flex: 1, border: 'none', outline: 'none', background: 'transparent',
      fontSize: '14px', color: '#1a202c', fontFamily: FONT, fontWeight: 500,
    },
  });

  return (
    <>
      <FontLoader />
      <div style={{ display: 'flex', minHeight: '100vh', fontFamily: FONT }}>

        {/* ════ LEFT: Form ════ */}
        <div style={{ flex: '0 0 48%', background: '#fff', display: 'flex', flexDirection: 'column', padding: '44px 60px' }}>

          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
            <div style={{ width: '36px', height: '36px', background: C.teal, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
              <IconTask />
            </div>
            <span style={{ fontWeight: 800, fontSize: '16.5px', color: '#0a1628', letterSpacing: '-0.3px' }}>TaskFlow</span>
          </div>

          {/* Form */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: '8px', paddingBottom: '36px' }}>

            {/* Eyebrow + heading */}
            <div style={{ marginBottom: '36px' }}>
              <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.tealAccent, marginBottom: '12px' }}>
                Get started free
              </p>
              <h1 style={{ fontFamily: SERIF, fontSize: '38px', fontWeight: 400, color: '#0a1628', lineHeight: 1.12, letterSpacing: '-0.5px', marginBottom: '12px' }}>
                Create your<br /><em>account.</em>
              </h1>
              <p style={{ fontSize: '14px', color: '#7a8899', lineHeight: 1.6, fontWeight: 400 }}>
                Join thousands of teams already shipping faster — no credit card needed.
              </p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>

              {/* Full name */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#4a5568', marginBottom: '8px' }}>
                  Full name
                </label>
                <div style={field('name').wrapper}>
                  <span style={field('name').icon}><IconUser /></span>
                  <input style={field('name').input} type="text" name="name"
                    value={formData.name} onChange={handleChange}
                    onFocus={() => setFocused('name')} onBlur={() => setFocused(null)}
                    placeholder="Jane Smith" required />
                </div>
              </div>

              {/* Email */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#4a5568', marginBottom: '8px' }}>
                  Work email
                </label>
                <div style={field('email').wrapper}>
                  <span style={field('email').icon}><IconMail /></span>
                  <input style={field('email').input} type="email" name="email"
                    value={formData.email} onChange={handleChange}
                    onFocus={() => setFocused('email')} onBlur={() => setFocused(null)}
                    placeholder="jane@company.com" required />
                </div>
              </div>

              {/* Password */}
              <div style={{ marginBottom: '32px' }}>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#4a5568', marginBottom: '8px' }}>
                  Password
                </label>
                <div style={field('password').wrapper}>
                  <span style={field('password').icon}><IconLock /></span>
                  <input style={field('password').input} type={showPw ? 'text' : 'password'} name="password"
                    value={formData.password} onChange={handleChange}
                    onFocus={() => setFocused('password')} onBlur={() => setFocused(null)}
                    placeholder="Min. 6 characters" required />
                  <button type="button" onClick={() => setShowPw(!showPw)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#aab4be', display: 'flex', padding: '2px', borderRadius: '4px' }}>
                    {showPw ? <IconEye /> : <IconEyeOff />}
                  </button>
                </div>
                <p style={{ marginTop: '7px', fontSize: '12px', color: '#a0aec0', fontWeight: 400 }}>
                  Must be at least 6 characters long.
                </p>
              </div>

              {/* CTA */}
              <button type="submit" disabled={loading} className="reg-btn"
                style={{
                  width: '100%', height: '52px', border: 'none', borderRadius: '12px',
                  background: C.teal, color: '#fff',
                  fontSize: '15px', fontWeight: 700, letterSpacing: '0.01em',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  boxShadow: '0 4px 18px rgba(13,61,59,0.28)',
                  opacity: loading ? 0.75 : 1, fontFamily: FONT,
                }}>
                {loading ? 'Creating account…' : 'Create account →'}
              </button>
            </form>

            {/* Terms */}
            <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '12px', color: '#a0aec0', lineHeight: 1.7 }}>
              By signing up you agree to our{' '}
              <span style={{ color: C.tealAccent, cursor: 'pointer', fontWeight: 500 }}>Terms</span>
              {' '}and{' '}
              <span style={{ color: C.tealAccent, cursor: 'pointer', fontWeight: 500 }}>Privacy Policy</span>.
            </p>

            <p style={{ marginTop: '20px', textAlign: 'center', fontSize: '13.5px', color: '#8a95a3' }}>
              Already have an account?{' '}
              <Link to="/login" className="signin-link"
                style={{ color: C.teal, fontWeight: 700, textDecoration: 'none', transition: 'opacity 0.15s' }}>
                Sign in
              </Link>
            </p>
          </div>
        </div>

        {/* ════ RIGHT: Hero ════ */}
        <div style={{ flex: 1, background: C.teal, position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', padding: '52px 56px 52px 60px' }}>

          {/* Decorative geometry */}
          <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '380px', height: '380px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.05)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', top: '-30px', right: '-30px', width: '220px', height: '220px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.08)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: '60px', left: '-80px', width: '280px', height: '280px', borderRadius: '50%', background: 'rgba(15,123,116,0.18)', filter: 'blur(70px)', pointerEvents: 'none' }} />

          {/* Heading */}
          <div style={{ position: 'relative', zIndex: 1, marginBottom: 'auto' }}>
            <h2 style={{ fontFamily: SERIF, fontSize: '48px', fontWeight: 400, color: '#fff', lineHeight: 1.12, letterSpacing: '-0.8px', maxWidth: '390px' }}>
              Your team's<br />command centre<br /><em style={{ color: 'rgba(255,255,255,0.6)' }}>starts here.</em>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '15px', marginTop: '16px', maxWidth: '320px', lineHeight: 1.65, fontFamily: FONT }}>
              Create tasks, assign work, and track progress — from your very first day.
            </p>
          </div>

          {/* Feature pills */}
          <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '48px' }}>
            <Pill label="Kanban & Sprint boards" />
            <Pill label="Real-time notifications" />
            <Pill label="GitHub & Slack integrations" />
            <Pill label="Team analytics" />
            <Pill label="Unlimited projects" />
          </div>

          {/* 3-step onboarding timeline */}
          <div style={{ position: 'relative', zIndex: 1 }}>
            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '24px', fontFamily: FONT }}>
              Up and running in minutes
            </p>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <Step n="1" title="Create your account" body="Sign up in under 30 seconds — no credit card required." />
              <Step n="2" title="Create project" body="Add teammates by email.." />
              <Step n="3" title="Start shipping" body="Create your first task, assign it, and watch your board come to life." last />
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Register;