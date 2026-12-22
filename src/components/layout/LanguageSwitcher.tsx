import { useTranslation } from 'react-i18next';
import { Globe, Loader2 } from 'lucide-react';

import { useEffect, useRef, useState } from 'react';
import { translateDOM, resetDOM } from '../../lib/dom-translator';

export function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [isTranslating, setIsTranslating] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleOutside = (event: Event) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleOutside);
    return () => document.removeEventListener('pointerdown', handleOutside);
  }, [isOpen]);

  const changeLanguage = async (lng: string) => {
    setIsOpen(false);
    const current = i18n.language.split('-')[0];
    if (lng === current) return;
    setIsTranslating(true);
    try {
      resetDOM();
      await i18n.changeLanguage(lng);
      document.documentElement.dir = i18n.dir();

      setTimeout(async () => {
        try {
          await translateDOM(lng);
        } catch (e) {
          console.error('DOM translation error:', e);
        } finally {
          setIsTranslating(false);
        }
      }, 100);
    } catch {
      setIsTranslating(false);
    }
  };

  const languages = [
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'fr', label: 'Français', flag: '🇫🇷' },
    { code: 'ar', label: 'العربية', flag: '🇲🇦' },
    { code: 'es', label: 'Español', flag: '🇪🇸' },
    { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
    { code: 'it', label: 'Italiano', flag: '🇮🇹' },
    { code: 'pt', label: 'Português', flag: '🇵🇹' },
    { code: 'zh', label: '中文', flag: '🇨🇳' },
    { code: 'ja', label: '日本語', flag: '🇯🇵' },
    { code: 'ru', label: 'Русский', flag: '🇷🇺' },
    { code: 'tr', label: 'Türkçe', flag: '🇹🇷' }
  ];

  return (
    <div ref={ref} className="relative" data-no-translate="true">
      <button
        type="button"
        disabled={isTranslating}
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-label="Change language"
        className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-2 text-sm font-medium text-gray-300 hover:text-morocco-red transition-colors focus:outline-none focus:ring-2 focus:ring-morocco-red rounded-md disabled:opacity-50"
      >
        {isTranslating ? <Loader2 className="w-4 h-4 animate-spin text-morocco-red" /> : <Globe className="w-4 h-4" />}
        <span className="uppercase">{i18n.language.split('-')[0]}</span>
      </button>

      <div
        className={`absolute right-0 mt-2 w-48 bg-white dark:bg-gray-950 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 transition-all duration-200 z-50 overflow-hidden ${
          isOpen ? 'opacity-100 visible pointer-events-auto' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <div className="p-2 border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Select Language</span>
        </div>
        <div className="py-2 max-h-72 overflow-y-auto scrollbar-hide">
          {languages.map(lang => (
            <button
              key={lang.code}
              type="button"
              onClick={() => changeLanguage(lang.code)}
              className={`flex items-center gap-3 px-4 py-3 text-sm w-full text-left hover:bg-morocco-red/5 transition-colors ${
                i18n.language.startsWith(lang.code)
                  ? 'text-morocco-red font-black bg-morocco-red/5'
                  : 'text-gray-700 dark:text-gray-300 font-bold'
              }`}
            >
              <span className="text-lg leading-none">{lang.flag}</span>
              <span>{lang.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
