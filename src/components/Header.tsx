import type { CSSProperties } from 'react';
import { useTheme } from '../hooks/useTheme';

interface HeaderProps {
  title: string;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}

export const Header = ({ title, level = 1 }: HeaderProps) => {
  const { theme } = useTheme();
  
  const style: CSSProperties = {
    color: theme.colors.primary,
    marginBottom: theme.spacing.medium
  };

  switch (level) {
    case 1:
      return <h1 style={style}>{title}</h1>;
    case 2:
      return <h2 style={style}>{title}</h2>;
    case 3:
      return <h3 style={style}>{title}</h3>;
    case 4:
      return <h4 style={style}>{title}</h4>;
    case 5:
      return <h5 style={style}>{title}</h5>;
    case 6:
      return <h6 style={style}>{title}</h6>;
    default:
      return <h1 style={style}>{title}</h1>;
  }
};