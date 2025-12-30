import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const Input: React.FC<InputProps> = ({ label, className = '', ...props }) => {
  return (
    <div className="flex flex-col gap-2 mb-4">
      <label className="text-green-400 font-medium text-sm">{label}</label>
      <input 
        className={`bg-gray-800/50 border border-green-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-green-400 focus:shadow-[0_0_10px_rgba(74,222,128,0.3)] transition-all ${className}`}
        {...props}
      />
    </div>
  );
};
