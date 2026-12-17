import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from '@ui5/webcomponents-react';
// Bundles themes, translations and locale data so nothing loads from a CDN at runtime.
import '@ui5/webcomponents-react/dist/Assets.js';
import './index.css';
import { setTheme } from '@ui5/webcomponents-base/dist/config/Theme.js';
import App from './App.jsx';
import { prefersDark, themeName } from './theme.js';

const startDark = prefersDark();
document.documentElement.dataset.theme = startDark ? 'dark' : 'light';
await setTheme(themeName(startDark));

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
);
