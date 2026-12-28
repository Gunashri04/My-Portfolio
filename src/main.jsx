import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

// Disable browser scroll restoration so fresh loads and refreshes start at the top
if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

// Clear any leftover #section hash on browser refresh so the page starts cleanly at Home
const navEntry = performance.getEntriesByType('navigation')[0];
if (navEntry?.type === 'reload' && window.location.hash) {
  window.history.replaceState(null, '', window.location.pathname);
}

window.scrollTo(0, 0);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
