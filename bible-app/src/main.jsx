import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles/base.css';
import './motion/motion.css';
import { installMotion } from './motion/motion';
import { getInitialTheme } from './lib/theme';

document.documentElement.dataset.theme = getInitialTheme();
installMotion();

const rootElement = document.getElementById('root');

if (!rootElement) {
  console.error("ERRO CRÍTICO: A div com id 'root' não foi encontrada no index.html!");
} else {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
