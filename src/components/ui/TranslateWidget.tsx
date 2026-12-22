import { useState } from 'react';
import { Languages, X, Check, Loader2 } from 'lucide-react';

const supportedLangs = [
  { code: 'en', name: 'English' },
  { code: 'fr', name: 'Français' },
  { code: 'ar', name: 'العربية' },
  { code: 'es', name: 'Español' },
  { code: 'pt', name: 'Português' },
  { code: 'de', name: 'Deutsch' },
];

const translationCache = new Map<string, string>();

async function translateText(text: string, targetLang: string): Promise<string> {
  const key = `${text}__${targetLang}`;
  if (translationCache.has(key)) return translationCache.get(key)!;

  try {

    const res = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|${targetLang}`
    );
    const data = await res.json();
    const translated: string = data?.responseData?.translatedText || text;
    translationCache.set(key, translated);
    return translated;
  } catch {
    return text; 
  }
}

export function TranslateWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLang, setActiveLang] = useState('en');
  const [isTranslating, setIsTranslating] = useState(false);

  const handleTranslate = async (targetLang: string) => {
    if (targetLang === activeLang) { setIsOpen(false); return; }
    setIsTranslating(true);

    const collectTextNodes = (root: Node): Text[] => {
      const nodes: Text[] = [];
      const walk = (node: Node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const val = node.nodeValue?.trim() ?? '';
          if (val.length > 1 && /[a-zA-Z\u0600-\u06FF]/.test(val)) {
            nodes.push(node as Text);
          }
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          const el = node as HTMLElement;
          const skip = ['SCRIPT', 'STYLE', 'INPUT', 'TEXTAREA', 'CODE', 'PRE'];
          if (!skip.includes(el.tagName) && el.id !== 'translate-widget') {
            node.childNodes.forEach(walk);
          }
        }
      };
      walk(root);
      return nodes;
    };

    const nodes = collectTextNodes(document.body);
    const BATCH = 10;

    for (let i = 0; i < nodes.length; i += BATCH) {
      await Promise.all(
        nodes.slice(i, i + BATCH).map(async (textNode) => {
          const original = textNode.nodeValue!.trim();
          const translated = await translateText(original, targetLang);
          if (translated && translated !== original) {
            textNode.nodeValue = textNode.nodeValue!.replace(original, translated);
          }
        })
      );
    }

    setActiveLang(targetLang);
    setIsTranslating(false);
    setIsOpen(false);
  };

  return (
    <div id="translate-widget" className="fixed bottom-6 left-6 z-[9999]">
      {isOpen && (
        <div className="absolute bottom-16 left-0 w-48 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 overflow-hidden mb-2 animate-in slide-in-from-bottom-2">
          <div className="p-3 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-gray-50 dark:bg-gray-800/50">
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Translate</span>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-morocco-red transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-2 space-y-1 relative">
            {isTranslating && (
              <div className="absolute inset-0 z-10 bg-white/80 dark:bg-gray-900/80 flex flex-col items-center justify-center backdrop-blur-sm rounded-b-2xl">
                <Loader2 className="w-6 h-6 text-morocco-red animate-spin mb-2" />
                <span className="text-[10px] font-black uppercase tracking-widest text-morocco-red">Translating...</span>
              </div>
            )}
            {supportedLangs.map(lang => (
              <button
                key={lang.code}
                onClick={() => handleTranslate(lang.code)}
                disabled={isTranslating}
                className={`w-full text-left px-3 py-2 rounded-xl text-sm font-bold flex items-center justify-between transition-colors ${
                  activeLang === lang.code
                    ? 'bg-morocco-red/10 text-morocco-red'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                {lang.name}
                {activeLang === lang.code && <Check className="w-4 h-4" />}
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        title={`Translate (${supportedLangs.find(l => l.code === activeLang)?.name})`}
        className="w-14 h-14 rounded-full bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-xl hover:shadow-2xl border border-gray-100 dark:border-gray-800 flex items-center justify-center transition-all hover:scale-110 active:scale-95 group relative"
      >
        <Languages className="w-6 h-6 group-hover:text-morocco-red transition-colors" />
        {activeLang !== 'en' && (
          <span className="absolute -top-1 -right-1 bg-morocco-red text-white text-[9px] font-black px-1.5 py-0.5 rounded-full uppercase">
            {activeLang}
          </span>
        )}
      </button>
    </div>
  );
}
