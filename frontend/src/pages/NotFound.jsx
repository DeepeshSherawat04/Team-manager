// NotFound.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Home, FolderKanban } from 'lucide-react';
import Button from '../components/common/Button';

const HEADER_BG = '#162c24';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-sm w-full text-center">
        {/* Icon block */}
        <div
          className="mx-auto mb-6 h-20 w-20 rounded-2xl flex items-center justify-center shadow-lg"
          style={{ backgroundColor: HEADER_BG }}
        >
          <FolderKanban className="h-10 w-10 text-green-300" />
        </div>

        {/* 404 */}
        <p className="text-xs font-semibold tracking-widest uppercase text-green-700 mb-2">
          Error 404
        </p>
        <h1 className="text-5xl font-extrabold text-gray-900 mb-3 tracking-tight">
          Page not found
        </h1>
        <p className="text-gray-500 text-sm leading-relaxed mb-8">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
          <br />
          Let&apos;s get you back on track.
        </p>

        {/* CTA */}
        <Link to="/">
          <Button variant="primary" size="lg">
            <Home className="h-4 w-4" />
            Go to Dashboard
          </Button>
        </Link>

        {/* Divider + secondary link */}
        <div className="mt-5">
          <Link
            to="/projects"
            className="text-sm font-medium transition-colors hover:underline"
            style={{ color: HEADER_BG }}
          >
            Browse projects →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;