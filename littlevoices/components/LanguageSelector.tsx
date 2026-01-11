'use client';

import { LANGUAGE_OPTIONS, Language } from '@/lib/constants';

interface LanguageSelectorProps {
  value: Language;
  onChange: (value: Language) => void;
}

export default function LanguageSelector({ value, onChange }: LanguageSelectorProps) {
  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Language
      </label>
      <div className="flex gap-2 flex-wrap">
        {LANGUAGE_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium
              transition-all duration-200 ease-in-out
              ${value === option.value
                ? 'bg-indigo-400 text-white shadow-md scale-105'
                : 'bg-white text-gray-700 border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50'
              }
            `}
          >
            <span className="text-lg">{option.flag}</span>
            <span>{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
