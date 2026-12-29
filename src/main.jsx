import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { applyFontConfig } from './config/fonts';
import { SITE_META } from './config/content';
import App from './App';
import './index.css';

// Load fonts dynamically from src/config/fonts.js
applyFontConfig();

// Apply document metadata from src/config/content.js
if (SITE_META.title) {
  document.title = SITE_META.title;
}
const metaDesc = document.querySelector('meta[name="description"]');
if (metaDesc && SITE_META.description) {
  metaDesc.setAttribute('content', SITE_META.description);
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
