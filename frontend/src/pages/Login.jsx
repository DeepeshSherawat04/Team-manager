// Login.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

/* ─── Google Font: Instrument Serif + DM Sans ─── */
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;600;700;800&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    input::placeholder { color: #b0bec5; }
    input::-webkit-input-placeholder { color: #b0bec5; }
    .sign-btn:hover { background: #155c58 !important; box-shadow: 0 8px 28px rgba(13,61,59,0.38) !important; transform: translateY(-1px); }
    .sign-btn:active { transform: translateY(0); }
    .sign-btn { transition: background 0.2s, box-shadow 0.2s, transform 0.15s !important; }
    .forgot-link:hover { color: #0d3d3b !important; }
    .signup-link:hover { opacity: 0.75; }
  `}</style>
);

/* ─── Icons ─── */
const IconTask = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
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
const FONT = "'DM Sans', 'Segoe UI', sans-serif";
const SERIF = "'Instrument Serif', Georgia, serif";

/* ─── Stat pill ─── */
const Stat = ({ value, label }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
    <span style={{ color: '#fff', fontSize: '26px', fontWeight: 800, fontFamily: FONT, letterSpacing: '-1px', lineHeight: 1 }}>{value}</span>
    <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: '11.5px', fontWeight: 500, fontFamily: FONT, letterSpacing: '0.02em' }}>{label}</span>
  </div>
);

/* ════════ LOGIN ════════ */
const Login = () => {
  const [formData, setFormData]    = useState({ email: '', password: '' });
  const [loading, setLoading]      = useState(false);
  const [showPw, setShowPw]        = useState(false);
  const [focused, setFocused]      = useState(null);
  const { login }  = useAuth();
  const navigate   = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true);
    try { await login(formData); toast.success('Login successful!'); navigate('/dashboard'); }
    catch (err) { toast.error(err.response?.data?.message || 'Login failed'); }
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

        {/* ════ LEFT ════ */}
        <div style={{ flex: '0 0 48%', background: '#fff', display: 'flex', flexDirection: 'column', padding: '44px 60px 44px 60px', position: 'relative' }}>

          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
            <div style={{ width: '36px', height: '36px', background: C.teal, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', flexShrink: 0 }}>
              <IconTask />
            </div>
            <span style={{ fontWeight: 800, fontSize: '16.5px', color: '#0a1628', letterSpacing: '-0.3px' }}>TaskFlow</span>
          </div>

          {/* Form — push down from logo with deliberate space */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: '8px', paddingBottom: '40px' }}>

            {/* Eyebrow + heading */}
            <div style={{ marginBottom: '40px' }}>
              <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.tealAccent, marginBottom: '12px' }}>
                Welcome back
              </p>
              <h1 style={{ fontFamily: SERIF, fontSize: '38px', fontWeight: 400, color: '#0a1628', lineHeight: 1.12, letterSpacing: '-0.5px', marginBottom: '12px' }}>
                Sign in to your<br /><em>workspace.</em>
              </h1>
              <p style={{ fontSize: '14px', color: '#7a8899', lineHeight: 1.6, fontWeight: 400 }}>
                Pick up right where your team left off.
              </p>
            </div>

            {/* Fields */}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
              {/* Email group */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#4a5568', marginBottom: '8px' }}>
                  Email address
                </label>
                <div style={field('email').wrapper}>
                  <span style={field('email').icon}><IconMail /></span>
                  <input style={field('email').input} type="email" name="email"
                    value={formData.email} onChange={handleChange}
                    onFocus={() => setFocused('email')} onBlur={() => setFocused(null)}
                    placeholder="you@company.com" required />
                </div>
              </div>

              {/* Password group */}
              <div style={{ marginBottom: '10px' }}>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#4a5568', marginBottom: '8px' }}>
                  Password
                </label>
                <div style={field('password').wrapper}>
                  <span style={field('password').icon}><IconLock /></span>
                  <input style={field('password').input} type={showPw ? 'text' : 'password'} name="password"
                    value={formData.password} onChange={handleChange}
                    onFocus={() => setFocused('password')} onBlur={() => setFocused(null)}
                    placeholder="••••••••" required />
                  <button type="button" onClick={() => setShowPw(!showPw)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#aab4be', display: 'flex', padding: '2px', borderRadius: '4px' }}>
                    {showPw ? <IconEye /> : <IconEyeOff />}
                  </button>
                </div>
              </div>

              {/* Forgot — right-aligned, generous space */}
              <div style={{ textAlign: 'right', marginBottom: '32px' }}>
                <Link to="/forgot-password" className="forgot-link"
                  style={{ fontSize: '12.5px', color: C.tealAccent, fontWeight: 600, textDecoration: 'none', transition: 'color 0.15s' }}>
                  Forgot password?
                </Link>
              </div>

              {/* CTA */}
              <button type="submit" disabled={loading} className="sign-btn"
                style={{
                  width: '100%', height: '52px', border: 'none', borderRadius: '12px',
                  background: C.teal, color: '#fff',
                  fontSize: '15px', fontWeight: 700, letterSpacing: '0.01em',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  boxShadow: '0 4px 18px rgba(13,61,59,0.28)',
                  opacity: loading ? 0.75 : 1,
                  fontFamily: FONT,
                }}>
                {loading ? 'Signing in…' : 'Sign in →'}
              </button>
            </form>

            {/* Footer */}
            <p style={{ marginTop: '28px', textAlign: 'center', fontSize: '13.5px', color: '#8a95a3' }}>
              No account yet?{' '}
              <Link to="/register" className="signup-link"
                style={{ color: C.teal, fontWeight: 700, textDecoration: 'none', transition: 'opacity 0.15s' }}>
                Create one free
              </Link>
            </p>
          </div>
        </div>

        {/* ════ RIGHT ════ */}
        <div style={{ flex: 1, background: C.teal, position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', padding: '52px 56px 52px 60px' }}>

          {/* ── Decorative geometry ── */}
          <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '340px', height: '340px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.06)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '200px', height: '200px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.08)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: '80px', left: '-60px', width: '240px', height: '240px', borderRadius: '50%', background: 'rgba(15,123,116,0.2)', filter: 'blur(60px)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', top: '30%', right: '-40px', width: '180px', height: '180px', borderRadius: '50%', background: 'rgba(15,123,116,0.15)', filter: 'blur(50px)', pointerEvents: 'none' }} />

          {/* ── Top: Stats row ── */}
          <div style={{ position: 'relative', zIndex: 1, display: 'flex', gap: '0', marginBottom: 'auto' }}>
            {[
              { value: '10k+', label: 'Teams worldwide' },
              { value: '98%', label: 'On-time rate' },
              { value: '3×', label: 'Faster delivery' },
            ].map((s, i) => (
              <React.Fragment key={s.value}>
                <Stat value={s.value} label={s.label} />
                {i < 2 && (
                  <div style={{ width: '1px', background: 'rgba(255,255,255,0.12)', margin: '0 32px', flexShrink: 0 }} />
                )}
              </React.Fragment>
            ))}
          </div>

          {/* ── Centre: Main headline ── */}
          <div style={{ position: 'relative', zIndex: 1, flex: 1, display: 'flex', alignItems: 'center' }}>
            <div>
              <h2 style={{
                fontFamily: SERIF, fontSize: '52px', fontWeight: 400,
                color: '#ffffff', lineHeight: 1.1, letterSpacing: '-1px',
                marginBottom: '20px', maxWidth: '400px',
              }}>
                Manage your team,<br /><em style={{ color: 'rgba(255,255,255,0.65)' }}>ship faster.</em>
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '15px', lineHeight: 1.65, maxWidth: '340px', fontFamily: FONT }}>
                Everything your team needs to stay aligned, hit deadlines, and deliver great work — all in one place.
              </p>
            </div>
          </div>

          {/* ── Bottom: Testimonial card ── */}
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{
              background: 'rgba(255,255,255,0.07)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '18px', padding: '28px 28px 24px',
              backdropFilter: 'blur(12px)',
            }}>
              {/* Quote mark */}
              <div style={{ marginBottom: '14px' }}>
                <span style={{ fontFamily: SERIF, fontSize: '56px', lineHeight: 0.6, color: C.tealAccent, display: 'block' }}>"</span>
              </div>
              <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: '15px', lineHeight: 1.7, fontFamily: FONT, marginBottom: '20px', fontStyle: 'italic' }}>
                TaskFlow completely changed how our team collaborates. Deadlines are met, priorities are clear, and nothing slips through the cracks.
              </p>
              {/* Author row */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'linear-gradient(135deg, #0f7b74, #155c58)', border: '2px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '15px', flexShrink: 0 }}>
                  👤
                </div>
                <div>
                  <p style={{ color: '#fff', fontWeight: 700, fontSize: '13.5px', fontFamily: FONT }}>Sarah Mitchell</p>
                  <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '12px', fontFamily: FONT, marginTop: '1px' }}>Engineering Manager · Stripe</p>
                </div>
                {/* Star rating */}
                <div style={{ marginLeft: 'auto', display: 'flex', gap: '2px' }}>
                  {[...Array(5)].map((_, i) => (
                    <span key={i} style={{ color: '#fbbf24', fontSize: '13px' }}>★</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Login;