import type { CSSProperties } from 'react';
import { useTheme } from '../hooks/useTheme';

interface CardProps {
  title: string;
  description: string;
}

export const Card = ({ title, description }: CardProps) => {
  const { theme } = useTheme();
  
  const cardStyle: CSSProperties = {
    border: `1px solid ${theme.colors.primary}`,
    borderRadius: '8px',
    padding: theme.spacing.medium,
    backgroundColor: theme.colors.background
  };

  const titleStyle: CSSProperties = {
    color: theme.colors.primary,
    marginBottom: theme.spacing.small
  };

  const descStyle: CSSProperties = {
    color: theme.colors.text
  };

  return (
    <div style={cardStyle}>
      <h3 style={titleStyle}>{title}</h3>
      <p style={descStyle}>{description}</p>
    </div>
  );
};