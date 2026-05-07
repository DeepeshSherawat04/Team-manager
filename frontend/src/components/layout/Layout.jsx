// components/layout/Layout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const Layout = () => {
  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb' }}>
      <Navbar />
      <main style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;