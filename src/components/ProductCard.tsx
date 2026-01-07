import { useState } from 'react';

interface ProductCardProps {
  title: string;
  description: string;
  price: string;
  features?: string[];
  badge?: string;
  badgeColor?: string;
}

export const ProductCard = ({ 
  title, 
  description, 
  price, 
  features = [],
  badge,
  badgeColor = 'blue'
}: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const badgeColors = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    purple: 'bg-purple-500',
    pink: 'bg-pink-500'
  };

  return (
    <div 
      className={`
        bg-slate-800 rounded-2xl p-8 
        border-2 border-transparent hover:border-indigo-500
        transition-all duration-300 ease-in-out
        cursor-pointer relative overflow-hidden
        ${isHovered ? 'scale-105 shadow-2xl shadow-indigo-500/30' : 'shadow-lg'}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {badge && (
        <span className={`
          absolute top-4 right-4 
          ${badgeColors[badgeColor as keyof typeof badgeColors] || badgeColors.blue}
          text-white px-4 py-1 rounded-full text-sm font-bold
        `}>
          {badge}
        </span>
      )}
      
      <h3 className="text-3xl font-bold text-white mb-3">{title}</h3>
      <p className="text-slate-400 mb-6">{description}</p>
      
      <div className="text-5xl font-bold bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent mb-6">
        {price}
      </div>

      {features.length > 0 && (
        <ul className="space-y-3 mb-6">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center text-slate-300">
              <span className="text-green-500 mr-2">✓</span>
              {feature}
            </li>
          ))}
        </ul>
      )}

      <button className="w-full bg-gradient-to-r from-indigo-600 to-pink-600 hover:from-indigo-700 hover:to-pink-700 text-white font-bold py-3 rounded-lg transition-all duration-300">
        Choose Plan
      </button>
    </div>
  );
};