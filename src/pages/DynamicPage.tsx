import { useConfig } from '../hooks/useConfig';
import { ComponentResolver } from '../components/ComponentResolver';

interface DynamicPageProps {
  pageName: string;
}

export const DynamicPage = ({ pageName }: DynamicPageProps) => {
  const { getPageConfig } = useConfig();
  const pageConfig = getPageConfig(pageName);

  return (
    <div className="py-8">
      {pageConfig.components.map((component, index) => (
        <ComponentResolver key={index} component={component} />
      ))}
    </div>
  );
};