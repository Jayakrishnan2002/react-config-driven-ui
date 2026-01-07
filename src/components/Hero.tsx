interface HeroProps {
  title: string;
  subtitle: string;
}

export const Hero = ({ title, subtitle }: HeroProps) => {
  return (
    <div className="bg-gradient-to-r from-indigo-600 to-pink-600 rounded-3xl p-12 mb-12 text-center shadow-2xl">
      <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
        {title}
      </h1>
      <p className="text-xl text-white/90 max-w-2xl mx-auto">
        {subtitle}
      </p>
    </div>
  );
};