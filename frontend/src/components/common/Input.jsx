// Input.jsx
import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, User, Search } from 'lucide-react';

const ICONS = { mail: Mail, lock: Lock, user: User, search: Search };

const Input = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder = '',
  required = false,
  error = '',
  icon,
  showPasswordToggle = false,
  rightLink,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const Icon = icon ? ICONS[icon] : null;
  const inputType = type === 'password' && showPassword ? 'text' : type;

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        {label && (
          <label htmlFor={name} className="block text-sm font-medium text-gray-700">
            {label} {required && <span className="text-red-500">*</span>}
          </label>
        )}
        {rightLink}
      </div>
      <div className="relative">
        {Icon && (
          <Icon
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
        )}
        <input
          type={inputType}
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={`w-full py-2.5 text-sm text-gray-900 bg-gray-50 border rounded-lg
            focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
            transition-all duration-150 placeholder:text-gray-400
            ${Icon ? 'pl-9' : 'pl-3'}
            ${showPasswordToggle ? 'pr-10' : 'pr-3'}
            ${error ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-gray-300'}`}
        />
        {showPasswordToggle && (
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            tabIndex={-1}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
};

export default Input;