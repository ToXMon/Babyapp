'use client';

import { AGE_OPTIONS, AgeGroup } from '@/lib/constants';

interface AgeSelectorProps {
  value: AgeGroup;
  onChange: (value: AgeGroup) => void;
}

export default function AgeSelector({ value, onChange }: AgeSelectorProps) {
  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Age Group
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {AGE_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`
              p-3 rounded-xl text-left transition-all duration-200 ease-in-out
              ${value === option.value
                ? 'bg-pink-300 text-white shadow-md'
                : 'bg-white text-gray-700 border border-gray-200 hover:border-pink-300 hover:bg-pink-50'
              }
            `}
          >
            <div className="font-medium text-sm">{option.label}</div>
            <div className={`text-xs mt-1 ${value === option.value ? 'text-pink-100' : 'text-gray-500'}`}>
              {option.description}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
