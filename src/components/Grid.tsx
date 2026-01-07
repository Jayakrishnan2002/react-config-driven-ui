import { ComponentResolver } from './ComponentResolver';
import type { ComponentConfig } from '../types/config.types';

interface GridProps {
  columns?: number;
  items?: ComponentConfig[];
}

export const Grid = ({ columns = 3, items = [] }: GridProps) => {
  const gridCols = {
    1: 'grid-cols-1',
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-4'
  };

  return (
    <div className={`grid ${gridCols[columns as keyof typeof gridCols] || gridCols[3]} gap-6 mb-12`}>
      {items.map((item, index) => (
        <ComponentResolver key={index} component={item} />
      ))}
    </div>
  );
};