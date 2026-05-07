// components/common/Modal.jsx
import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

const HEADER_BG = '#162c24';

/**
 * Renders via React portal directly into document.body so it is NEVER
 * clipped or mis-positioned by a parent's overflow / transform / z-index.
 *
 * Props
 *  isOpen    {boolean}
 *  onClose   {() => void}
 *  title     {string}       — bold white text in the dark header
 *  subtitle  {string}       — optional small-caps chip above title (e.g. "NEW TASK")
 *  icon      {ReactNode}    — optional icon beside the title block
 *  children  {ReactNode}    — modal body
 *  maxWidth  {string}       — Tailwind max-w-* class  (default 'max-w-md')
 */
const Modal = ({
  isOpen,
  onClose,
  title,
  subtitle,
  icon,
  children,
  maxWidth = 'max-w-md',
}) => {
  // Create a stable portal container that lives on document.body
  const portalEl = useRef(null);
  if (!portalEl.current) {
    portalEl.current = document.createElement('div');
    portalEl.current.setAttribute('data-modal-portal', 'true');
  }

  useEffect(() => {
    const el = portalEl.current;
    document.body.appendChild(el);
    return () => {
      if (document.body.contains(el)) document.body.removeChild(el);
    };
  }, []);

  // Lock body scroll while open
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [isOpen]);

  if (!isOpen) return null;

  const dialog = (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        fontFamily: 'inherit',
      }}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(2px)',
        }}
      />

      {/* Panel */}
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'relative',
          background: '#fff',
          borderRadius: 12,
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          width: '100%',
          maxWidth: 480,
          overflow: 'hidden',
        }}
      >
        {/* ── Dark teal header ── */}
        <div
          style={{
            background: HEADER_BG,
            padding: '16px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
            {icon && (
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: 'rgba(255,255,255,0.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                {icon}
              </div>
            )}
            <div style={{ minWidth: 0 }}>
              {subtitle && (
                <p style={{
                  fontSize: 10, fontWeight: 700,
                  letterSpacing: '0.15em', textTransform: 'uppercase',
                  color: '#86efac', margin: '0 0 2px',
                }}>
                  {subtitle}
                </p>
              )}
              <h3 style={{
                fontSize: 18, fontWeight: 700, color: '#fff',
                margin: 0, lineHeight: 1.2,
              }}>
                {title}
              </h3>
            </div>
          </div>

          {/* × close */}
          <button
            onClick={onClose}
            style={{
              flexShrink: 0,
              width: 28, height: 28, borderRadius: 6,
              background: 'rgba(255,255,255,0.1)',
              border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'rgba(255,255,255,0.7)',
              transition: 'background 0.15s, color 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.2)'; e.currentTarget.style.color = '#fff'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; }}
          >
            <X size={15} />
          </button>
        </div>

        {/* ── White body ── */}
        <div style={{ padding: '20px 24px' }}>
          {children}
        </div>
      </div>
    </div>
  );

  return createPortal(dialog, portalEl.current);
};

export default Modal;