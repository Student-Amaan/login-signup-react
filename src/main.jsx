import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from 'react-router-dom';
import Render from './AppRouter';
import AppRouter from './AppRouter';




createRoot(document.getElementById("root")).render(
  
      <BrowserRouter>
        <AppRouter/>
      </BrowserRouter>
  
);
