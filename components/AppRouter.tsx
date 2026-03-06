'use client';

import React, { useEffect, useState } from 'react';
import { 
  BrowserRouter, 
  HashRouter, 
  Routes, 
  Route, 
  Navigate 
} from 'react-router-dom';
import Sitemap from './Sitemap';
import LPVideo from './LPVideo';

import CinematicExperience from './CinematicExperience';

/**
 * Detecção de Ambiente
 * Retorna true se o hostname ou href conter indicadores de proxy/preview.
 */
export const checkPreviewEnvironment = (): boolean => {
  if (typeof window === 'undefined') return false;
  const { hostname, href } = window.location;
  const indicators = [
    'googleusercontent',
    'webcontainer',
    'shim',
    '.goog',
    'scf.usercontent',
    'stackblitz',
    'codesandbox',
    'run.app' // Adicionado para o ambiente atual
  ];
  return indicators.some(indicator => hostname.includes(indicator) || href.includes(indicator));
};

const AppRouter: React.FC = () => {
  const [isMounted, setIsMounted] = useState(false);
  const isPreview = checkPreviewEnvironment();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  // Seleção de Roteador baseada no ambiente
  const Router = isPreview ? HashRouter : BrowserRouter;

  return (
    <Router>
      <Routes>
        {/* Redirecionamento Inteligente da Rota Raiz */}
        <Route 
          path="/" 
          element={<Navigate to={isPreview ? "/sitemap" : "/lp-video"} replace />} 
        />
        
        {/* Definição das Rotas */}
        <Route path="/sitemap" element={<Sitemap />} />
        <Route path="/lp-video" element={<LPVideo />} />
        <Route path="/carta" element={<CinematicExperience />} />
        
        {/* Fallback para Sitemap em Preview ou LP em Produção */}
        <Route 
          path="*" 
          element={<Navigate to={isPreview ? "/sitemap" : "/lp-video"} replace />} 
        />
      </Routes>
    </Router>
  );
};

export default AppRouter;
