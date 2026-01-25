import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
// Importujemy bazę z wygenerowanego folderu
import { OpenAPI } from './api';

// Ustawiamy adres Twojego backendu
OpenAPI.BASE = 'https://localhost:7101'; 
// Jeśli masz już system logowania, tu będziesz wpisywał token:
// OpenAPI.TOKEN = localStorage.getItem('token') || '';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)