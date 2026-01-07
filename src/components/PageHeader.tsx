interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export const PageHeader = ({ title, subtitle }: PageHeaderProps) => {
  return (
    <div className="mb-12 pb-6 border-b-2 border-indigo-500">
      <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent mb-3">
        {title}
      </h1>
      {subtitle && (
        <p className="text-lg text-slate-400">{subtitle}</p>
      )}
    </div>
  );
};