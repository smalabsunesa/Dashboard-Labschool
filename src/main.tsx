import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import App from './App';
import DetailPage from './pages/DetailPage';
import AdminApp from './admin/index';
import './index.css';
import { queryClient } from './lib/react-query/queryClient';
import { Analytics } from '@vercel/analytics/react';
const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element with id "root" was not found.');
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/detail/:type/:id" element={<DetailPage />} />
          {/* Admin CMS — no links from public site, only accessible via /admin URL */}
          <Route path="/admin/*" element={<AdminApp />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      <Analytics />
    </QueryClientProvider>
  </React.StrictMode>,
);
