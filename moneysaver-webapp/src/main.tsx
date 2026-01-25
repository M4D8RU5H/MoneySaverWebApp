import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// USUNIĘTO: import { OpenAPI } from './api';
// USUNIĘTO: OpenAPI.BASE = '...'; 

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)