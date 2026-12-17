import { setTheme } from '@ui5/webcomponents-base/dist/config/Theme.js';

export function prefersDark() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches;
}

export const themeName = (dark) => (dark ? 'sap_horizon_dark' : 'sap_horizon');

// Apply theme changes one at a time so a quick double toggle can't leave the wrong theme.
let themeQueue = Promise.resolve();
export function applyTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  themeQueue = themeQueue.then(() => setTheme(themeName(dark))).catch(() => {});
  return themeQueue;
}
