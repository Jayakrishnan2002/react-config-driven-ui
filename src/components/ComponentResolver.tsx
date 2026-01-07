import type { ComponentType } from 'react';
import { Hero } from './Hero';
import { PageHeader } from './PageHeader';
import { FeatureCard } from './FeatureCard';
import { ProductCard } from './ProductCard';
import { ProfileCard } from './ProfileCard';
import { Grid } from './Grid';
import type { ComponentConfig } from '../types/config.types';

const componentMap: Record<string, ComponentType<any>> = {
  Hero,
  PageHeader,
  FeatureCard,
  ProductCard,
  ProfileCard,
  Grid
};

interface ComponentResolverProps {
  component: ComponentConfig;
}

export const ComponentResolver = ({ component }: ComponentResolverProps) => {
  const { type, props } = component;
  
  const Component = componentMap[type];
  
  if (!Component) {
    console.warn(`Component type "${type}" not found`);
    return null;
  }

  return <Component {...props} />;
};