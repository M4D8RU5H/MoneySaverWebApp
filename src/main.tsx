import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from "sonner";
import { NuqsAdapter } from 'nuqs/adapters/react'; 

import '@/lib/i18n'; 
import App from '@/App';
import '@/index.css';

const rootElement = document.documentElement;
const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
const applyTheme = (isDark: boolean) => {
  rootElement.classList.toggle('dark', isDark);
};
applyTheme(darkModeMediaQuery.matches);
darkModeMediaQuery.addEventListener('change', (e) => applyTheme(e.matches));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <NuqsAdapter>
        <App />
        <Toaster richColors closeButton position="top-right" />
      </NuqsAdapter>
    </QueryClientProvider>
  </React.StrictMode>
);