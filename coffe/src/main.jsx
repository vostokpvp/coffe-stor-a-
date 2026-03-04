import React, { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { CartProvider } from './companent/Coffe/CartContext'; 
import './index.css';
import './18n.js';

ReactDOM.createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
      <App />
    </CartProvider>
  </StrictMode>
);