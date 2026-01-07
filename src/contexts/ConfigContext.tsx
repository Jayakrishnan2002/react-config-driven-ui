import { createContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { AppConfig, ConfigContextType } from '../types/config.types';
import { appConfig } from '../config/appConfig';

export const ConfigContext = createContext<ConfigContextType | undefined>(undefined);

interface ConfigProviderProps {
  children: ReactNode;
}

export const ConfigProvider = ({ children }: ConfigProviderProps) => {
  const [config, setConfig] = useState<AppConfig>(appConfig);

  return (
    <ConfigContext.Provider value={{ config, setConfig }}>
      {children}
    </ConfigContext.Provider>
  );
};