
const originalTextMap = new Map<Text, string>();

const translationCache = new Map<string, string>();



export async function translateDOM(targetLang: string) {
  const textNodes: Text[] = [];

  const collect = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.nodeValue?.trim() || '';
      if (text.length > 1 && /[a-zA-Z\u00C0-\u024F\u0600-\u06FF]/.test(text)) {
        textNodes.push(node as Text);
      }
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node as HTMLElement;
      if (
        el.tagName !== 'SCRIPT' &&
        el.tagName !== 'STYLE' &&
        el.tagName !== 'NOSCRIPT' &&
        !el.hasAttribute('data-no-translate') &&
        el.getAttribute('contenteditable') !== 'true'
      ) {
        node.childNodes.forEach(collect);
      }
    }
  };

  collect(document.body);

  const BATCH_SIZE = 20;
  for (let i = 0; i < textNodes.length; i += BATCH_SIZE) {
    const batch = textNodes.slice(i, i + BATCH_SIZE);
    await Promise.all(batch.map(async (node) => {
      
      if (!originalTextMap.has(node)) {
        originalTextMap.set(node, node.nodeValue!);
      }
      const original = originalTextMap.get(node)!.trim();
      if (!original) return;

      const cacheKey = `${original}__${targetLang}`;
      try {
        let translated = translationCache.get(cacheKey);

        if (!translated) {
          const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(original)}`;
          const res = await fetch(url);
          if (!res.ok) return;
          const data = await res.json();
          if (data?.[0]) {
            translated = data[0]
              .filter((x: any) => x?.[0])
              .map((x: any) => x[0])
              .join('');
            if (translated) {
              translationCache.set(cacheKey, translated);
            }
          }
        }

        if (translated && node.parentNode) {
          const raw = originalTextMap.get(node)!;
          const leading = raw.match(/^\s*/)?.[0] ?? '';
          const trailing = raw.match(/\s*$/)?.[0] ?? '';
          node.nodeValue = leading + translated + trailing;
        }
      } catch (e) {
        console.warn('[dom-translator] Failed for:', original, e);
      }
    }));
  }
}

export function resetDOM() {
  originalTextMap.forEach((original: string, node: Text) => {
    if (node.parentNode) {
      node.nodeValue = original;
    }
  });
}
