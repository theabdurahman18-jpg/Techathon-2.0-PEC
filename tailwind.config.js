/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Hidden Leaf Twilight: Warm Obsidian, Torii Crimson, Molten Amber & Forest Jade
        eclipse: '#140E10',
        basalt: '#1B1316',
        obsidian: '#21161A',
        panel: '#2A1B20',
        purpledeep: '#24141D',
        navydeep: '#122620',
        jade: '#1F7A5B',
        flare: '#F59E0B',
        ember: '#EA580C',
        crimson: '#DC2626',
        chakra: '#38BDF8',
        indigoaccent: '#D97706',
        rice: '#F8F3EA',
        silver: '#C7B8AE',
        gold: '#F0BE59',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        kanji: ['var(--font-kanji)', 'serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
};
