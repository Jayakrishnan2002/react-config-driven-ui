import type { CSSProperties } from 'react';
import { useTheme } from '../hooks/useTheme';

interface TextProps {
  content: string;
}

export const Text = ({ content }: TextProps) => {
  const { theme } = useTheme();
  
  const style: CSSProperties = {
    color: theme.colors.text,
    marginBottom: theme.spacing.small
  };

  return <p style={style}>{content}</p>;
};