export interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
  text: string;
}

export interface ThemeSpacing {
  small: string;
  medium: string;
  large: string;
}

export interface Theme {
  colors: ThemeColors;
  spacing: ThemeSpacing;
}

export interface Route {
  path: string;
  name: string;
}

export interface ComponentConfig {
  type: string;
  props: Record<string, any>;
}

export interface PageConfig {
  components: ComponentConfig[];
}

export interface AppConfig {
  theme: Theme;
  routes: Route[];
  pages: {
    [key: string]: PageConfig;
  };
}

export interface ConfigContextType {
  config: AppConfig;
  setConfig: (config: AppConfig) => void;
}