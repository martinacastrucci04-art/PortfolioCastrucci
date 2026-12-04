// Entry point of the site
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Global styles
import './index.css';
import App from './App.tsx';

// Starts the app inside the root div from index.html
createRoot(document.getElementById('root')!).render(
  // StrictMode shows extra warnings while I work on the site
  <StrictMode>
    <App />
  </StrictMode>,
);