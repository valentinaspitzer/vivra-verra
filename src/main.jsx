import React from 'react';
import { createRoot } from 'react-dom/client';
import Rack from './components/Rack.jsx';
import './styles/rack.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Rack />
  </React.StrictMode>
);
