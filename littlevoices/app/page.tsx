'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import LanguageSelector from '@/components/LanguageSelector';
import AgeSelector from '@/components/AgeSelector';
import { Language, AgeGroup } from '@/lib/constants';

export default function Home() {
  const [language, setLanguage] = useState<Language>('en');
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('infant');
  const [userInput, setUserInput] = useState('');
  const [generatedContent, setGeneratedContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSingAndSoothe = async () => {
    if (!userInput.trim()) {
      setError('Please enter a request for LittleVoices');
      return;
    }

    setIsLoading(true);
    setError('');
    setGeneratedContent('');

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: userInput,
          language,
          ageGroup,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setGeneratedContent(data.content);
      } else {
        setError(data.error || 'Failed to generate content');
      }
    } catch {
      setError('Failed to connect to the AI service');
    } finally {
      setIsLoading(false);
    }
  };

  const placeholderExamples: Record<Language, string[]> = {
    'en': ['A gentle lullaby about stars', 'Teach the word "love"', 'A playful song about a puppy'],
    'yo': ['Orin ìbílẹ̀ nípa oṣùpá', 'Kọ́ ọmọ ọ̀rọ̀ "ìfẹ́"', 'Orin ayọ̀ nípa adìẹ'],
    'pt-PT': ['Uma canção de embalar sobre o mar', 'Ensinar a palavra "amor"', 'Uma canção sobre as estrelas'],
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-indigo-50">
      {/* Header */}
      <header className="py-6 px-4 text-center border-b border-indigo-100 bg-white/50 backdrop-blur-sm">
        <h1 className="text-3xl md:text-4xl font-bold text-indigo-600 tracking-tight">
          🎵 LittleVoices
        </h1>
        <p className="text-gray-500 mt-2 text-sm md:text-base">
          Your AI companion for singing, soothing, and engaging with your little one
        </p>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Interaction Panel */}
        <section className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-8 border border-indigo-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
            <span className="text-2xl">✨</span>
            Create Something Special
          </h2>

          <div className="space-y-6">
            {/* Language Selector */}
            <LanguageSelector value={language} onChange={setLanguage} />

            {/* Age Selector */}
            <AgeSelector value={ageGroup} onChange={setAgeGroup} />

            {/* Prompt Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What would you like LittleVoices to create?
              </label>
              <textarea
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder={`Try: "${placeholderExamples[language][Math.floor(Math.random() * 3)]}"`}
                className="w-full h-32 px-4 py-3 rounded-xl border border-gray-200 
                         focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 
                         transition-all duration-200 resize-none
                         placeholder:text-gray-400 text-gray-700"
              />
              <p className="text-xs text-gray-400 mt-2">
                Examples: &quot;A song about the moon&quot;, &quot;A gentle lullaby&quot;, &quot;Teach the word blue&quot;
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                {error}
              </div>
            )}

            {/* Generate Button */}
            <button
              onClick={handleSingAndSoothe}
              disabled={isLoading}
              className={`
                w-full py-4 px-6 rounded-xl font-semibold text-lg
                transition-all duration-200 ease-in-out
                flex items-center justify-center gap-3
                ${isLoading
                  ? 'bg-gray-300 cursor-not-allowed text-gray-500'
                  : 'bg-gradient-to-r from-indigo-400 to-pink-400 hover:from-indigo-500 hover:to-pink-500 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
                }
              `}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Creating magic...</span>
                </>
              ) : (
                <>
                  <span className="text-xl">🎤</span>
                  <span>Sing &amp; Soothe</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* Output Panel - The "Stage" */}
        {generatedContent && (
          <section className="bg-white rounded-2xl shadow-lg border border-indigo-100 overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-100 to-pink-100 px-6 py-4 border-b border-indigo-100">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                <span className="text-2xl">🎭</span>
                The Stage
              </h2>
            </div>
            <div className="p-6 md:p-8 bg-gradient-to-b from-amber-50/30 to-white">
              {/* Paper texture effect */}
              <div className="prose prose-gray max-w-none 
                            prose-headings:text-indigo-700 
                            prose-h2:text-xl prose-h2:border-b prose-h2:border-indigo-100 prose-h2:pb-2
                            prose-h3:text-lg prose-h3:text-pink-600
                            prose-strong:text-gray-800
                            prose-em:text-gray-600
                            prose-code:bg-indigo-50 prose-code:text-indigo-700 prose-code:px-1 prose-code:rounded
                            prose-ul:list-disc prose-li:text-gray-700">
                <ReactMarkdown>{generatedContent}</ReactMarkdown>
              </div>
            </div>
          </section>
        )}

        {/* Empty State */}
        {!generatedContent && !isLoading && (
          <section className="text-center py-16">
            <div className="text-6xl mb-4">🌟</div>
            <h3 className="text-xl font-medium text-gray-600 mb-2">
              Ready to create something beautiful
            </h3>
            <p className="text-gray-400">
              Tell LittleVoices what you&apos;d like, and watch the magic happen
            </p>
          </section>
        )}
      </div>

      {/* Footer */}
      <footer className="py-6 px-4 text-center text-gray-400 text-sm border-t border-indigo-100">
        <p>Made with 💜 for little ones everywhere</p>
      </footer>
    </main>
  );
}
