// main.jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Nama from './Nama.js';
import Hello from './Hello.js';
import Login from './Login.js';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Nama />
    <Hello />
    <Login />
  </StrictMode>
);
