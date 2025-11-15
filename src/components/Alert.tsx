import React from 'react';

interface AlertProps {
  type?: 'success' | 'error' | 'info';
  children: React.ReactNode;
  onClose?: () => void;
}

const baseStyles = 'rounded-md p-3 text-sm flex items-start gap-2 shadow-sm';
const variants: Record<string, string> = {
  success: 'bg-green-50 text-green-700 border border-green-200',
  error: 'bg-red-50 text-red-700 border border-red-200',
  info: 'bg-blue-50 text-blue-700 border border-blue-200'
};

export function Alert({ type = 'info', children, onClose }: AlertProps) {
  return (
    <div className={`${baseStyles} ${variants[type]}`}> 
      <div className="flex-1">{children}</div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="text-xs font-medium hover:underline"
        >
          Cerrar
        </button>
      )}
    </div>
  );
}