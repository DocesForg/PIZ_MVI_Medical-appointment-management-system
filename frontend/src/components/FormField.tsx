import type { ChangeEvent } from 'react';

interface Props {
  label: string;
  name: string;
  type?: string;
  value: string;
  error?: string;
  touched?: boolean;
  placeholder?: string;
  required?: boolean;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  onBlur?: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  children?: React.ReactNode;
  as?: 'input' | 'select' | 'textarea';
}

export function FormField({
  label, name, type = 'text', value, error, touched, placeholder,
  required, onChange, onBlur, children, as = 'input',
}: Props) {
  const showError = touched && error;
  const baseClasses = `w-full px-4 py-2.5 rounded-lg border transition-colors text-sm ${
    showError
      ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100'
      : 'border-gray-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-100'
  } outline-none`;

  return (
    <div className="space-y-1.5">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {as === 'select' ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className={baseClasses}
        >
          {children}
        </select>
      ) : as === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          rows={3}
          className={baseClasses + ' resize-none'}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          className={baseClasses}
        />
      )}
      {showError && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
