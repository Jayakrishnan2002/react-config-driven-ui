import { useState } from 'react';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  color?: string;
}

export const FeatureCard = ({ icon, title, description, color = 'indigo' }: FeatureCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const colorClasses = {
    blue: 'hover:border-blue-500 hover:shadow-blue-500/50',
    pink: 'hover:border-pink-500 hover:shadow-pink-500/50',
    yellow: 'hover:border-yellow-500 hover:shadow-yellow-500/50',
    purple: 'hover:border-purple-500 hover:shadow-purple-500/50'
  };

  return (
    <div 
      className={`
        bg-slate-800 rounded-2xl p-8 text-center
        border-2 border-transparent
        transition-all duration-300 ease-in-out
        cursor-pointer
        ${isHovered ? '-translate-y-2 shadow-2xl' : 'shadow-lg'}
        ${colorClasses[color as keyof typeof colorClasses] || colorClasses.blue}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="text-6xl mb-4">{icon}</div>
      <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </div>
  );
};