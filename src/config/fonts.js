/**
 * ============================================================
 *  FONTS CONFIGURATION — Edit all website fonts in one file!
 * ============================================================
 *  Cinema display: Anton + Outfit + Noto Serif JP + JetBrains Mono
 */

export const FONT_CONFIG = {
  googleFontsUrl:
    'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Noto+Serif+JP:wght@600;900&family=Oswald:wght@600;700&family=Outfit:wght@300;400;500;600;700;800&display=swap',

  families: {
    display: "'Oswald', Impact, system-ui, sans-serif",
    body: "'Outfit', system-ui, -apple-system, 'Segoe UI', sans-serif",
    kanji: "'Noto Serif JP', Georgia, serif",
    mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
  },

  letterSpacing: {
    display: '0.055em',
  },
};

export function applyFontConfig() {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--font-display', FONT_CONFIG.families.display);
  root.style.setProperty('--font-body', FONT_CONFIG.families.body);
  root.style.setProperty('--font-kanji', FONT_CONFIG.families.kanji);
  root.style.setProperty('--font-mono', FONT_CONFIG.families.mono);
  root.style.setProperty('--tracking-display', FONT_CONFIG.letterSpacing.display);

  if (FONT_CONFIG.googleFontsUrl) {
    const existing = document.getElementById('techathon-fonts-link');
    if (existing) {
      existing.setAttribute('href', FONT_CONFIG.googleFontsUrl);
    } else {
      const link = document.createElement('link');
      link.id = 'techathon-fonts-link';
      link.rel = 'stylesheet';
      link.href = FONT_CONFIG.googleFontsUrl;
      document.head.appendChild(link);
    }
  }
}
