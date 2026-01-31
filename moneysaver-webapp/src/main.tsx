import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from "sonner";

import App from './App';
import './index.css';

// Inicjalizacja QueryClient - serca TanStack Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Profesjonalne ustawienie: nie odświeżaj danych przy każdym kliknięciu w okno
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
        {/* Toaster z sonner musi być w drzewie, aby widzieć powiadomienia */}
        <Toaster position="top-right" richColors closeButton />
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
);