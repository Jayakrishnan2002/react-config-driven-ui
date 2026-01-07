import { useContext } from 'react';
import { ConfigContext } from '../contexts/ConfigContext';
import type { PageConfig, Route } from '../types/config.types';

export const useConfig = () => {
  const context = useContext(ConfigContext);
  
  if (!context) {
    throw new Error('useConfig must be used within ConfigProvider');
  }

  const { config } = context;

  const getPageConfig = (pageName: string): PageConfig => {
    return config.pages[pageName] || { components: [] };
  };

  const getRoutes = (): Route[] => {
    return config.routes || [];
  };

  return {
    config,
    getPageConfig,
    getRoutes
  };
};