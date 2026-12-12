import React, { Suspense, lazy } from 'react';
import Landing from './landing/Landing';
import { useLocation } from './lib/router';
import { useTheme } from './lib/theme';

// O leitor (e as versões da Bíblia) só são baixados ao abrir /biblia.
const Reader = lazy(() => import('./reader/Reader'));

export default function App() {
  const { path } = useLocation();
  const [theme, toggleTheme] = useTheme();

  if (path.replace(/\/+$/, '') === '/biblia') {
    return (
      <Suspense fallback={<div className="page-loading" role="status">Abrindo a Bíblia…</div>}>
        <Reader theme={theme} onToggleTheme={toggleTheme} />
      </Suspense>
    );
  }
  return <Landing theme={theme} onToggleTheme={toggleTheme} />;
}
