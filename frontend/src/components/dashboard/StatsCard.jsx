// components/dashboard/StatsCard.jsx
import React from 'react';

/**
 * Colour palette — each variant sets the icon box's
 * background, border, and icon tint.
 * Matches the coloured icon boxes visible on the dashboard.
 */
const palette = {
  // soft green  — used for "Total Tasks", "Recent"
  green: {
    bg: '#f0fdf4',
    border: '#bbf7d0',
    icon: '#16a34a',
  },
  // soft purple — used for "Total Projects"
  purple: {
    bg: '#faf5ff',
    border: '#e9d5ff',
    icon: '#9333ea',
  },
  // soft red    — used for "Overdue Tasks"
  red: {
    bg: '#fef2f2',
    border: '#fecaca',
    icon: '#dc2626',
  },
  // soft blue
  blue: {
    bg: '#eff6ff',
    border: '#bfdbfe',
    icon: '#2563eb',
  },
  // soft yellow
  yellow: {
    bg: '#fefce8',
    border: '#fde68a',
    icon: '#ca8a04',
  },
  // brand teal  — fallback / generic
  teal: {
    bg: '#f0fdf9',
    border: '#99f6e4',
    icon: '#162c24',
  },
};

/**
 * StatsCard
 *
 * Props
 *  title  {string}     Label shown in small caps above the value
 *  value  {string|number} Large prominent number / text
 *  icon   {ReactNode}  Icon element rendered inside the coloured box
 *  color  {string}     One of the palette keys above (default "teal")
 *  trend  {number}     Optional ±% change; positive = green ↑, negative = red ↓
 */
const StatsCard = ({ title, value, icon, color = 'teal', trend }) => {
  const c = palette[color] || palette.teal;

  return (
    <div
      style={{
        background: '#ffffff',
        border: '1px solid #e5e7eb',
        borderRadius: 12,
        padding: '20px 22px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
      }}
    >
      {/* ── Left: text content ── */}
      <div style={{ minWidth: 0 }}>
        {/* Title */}
        <p
          style={{
            fontSize: 11,
            fontWeight: 600,
            color: '#6b7280',
            marginBottom: 6,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {title}
        </p>

        {/* Value */}
        <p
          style={{
            fontSize: 32,
            fontWeight: 700,
            color: '#111827',
            lineHeight: 1,
            letterSpacing: '-0.02em',
          }}
        >
          {value}
        </p>

        {/* Optional trend indicator */}
        {trend !== undefined && trend !== null && (
          <p
            style={{
              fontSize: 11.5,
              fontWeight: 500,
              color: trend >= 0 ? '#16a34a' : '#dc2626',
              marginTop: 5,
              display: 'flex',
              alignItems: 'center',
              gap: 2,
            }}
          >
            {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}% this week
          </p>
        )}
      </div>

      {/* ── Right: coloured icon box ── */}
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 10,
          background: c.bg,
          border: `1px solid ${c.border}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: c.icon,
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
    </div>
  );
};

export default StatsCard;