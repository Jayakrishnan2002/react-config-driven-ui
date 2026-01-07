import { useContext } from 'react';
import type { CSSProperties } from 'react';
import { ConfigContext } from '../contexts/ConfigContext';
import type { Theme } from '../types/config.types';

interface StyleKeys {
  color?: string;
  backgroundColor?: string;
  padding?: 'small' | 'medium' | 'large';
}

export const useTheme = () => {
  const context = useContext(ConfigContext);
  
  if (!context) {
    throw new Error('useTheme must be used within ConfigProvider');
  }

  const { config } = context;
  const theme: Theme = config.theme;

  const getStyles = (styleKeys: StyleKeys): CSSProperties => {
    const styles: CSSProperties = {};
    
    if (styleKeys.color) {
      styles.color = theme.colors[styleKeys.color as keyof typeof theme.colors] || styleKeys.color;
    }
    
    if (styleKeys.backgroundColor) {
      styles.backgroundColor = theme.colors[styleKeys.backgroundColor as keyof typeof theme.colors];
    }
    
    if (styleKeys.padding) {
      styles.padding = theme.spacing[styleKeys.padding];
    }
    
    return styles;
  };

  return {
    theme,
    getStyles
  };
};