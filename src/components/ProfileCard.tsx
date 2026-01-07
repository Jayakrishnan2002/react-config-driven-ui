interface ProfileCardProps {
  name: string;
  email: string;
  role: string;
  joined: string;
  bio?: string;
}

export const ProfileCard = ({ name, email, role, joined, bio }: ProfileCardProps) => {
  return (
    <div className="bg-slate-800 rounded-3xl p-10 max-w-2xl mx-auto shadow-2xl border-2 border-indigo-500">
      <div className="flex flex-col items-center">
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-600 to-pink-600 flex items-center justify-center text-6xl mb-6 shadow-lg shadow-indigo-500/50">
          👤
        </div>
        
        <h2 className="text-4xl font-bold text-white mb-2">{name}</h2>
        
        <span className="bg-indigo-500 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4">
          {role}
        </span>
        
        <p className="text-slate-400 text-lg mb-2">{email}</p>
        
        {bio && (
          <p className="text-slate-300 text-center mb-6 max-w-md leading-relaxed">
            {bio}
          </p>
        )}
        
        <div className="w-full mt-6 pt-6 border-t border-slate-700 grid grid-cols-2 gap-4">
          <div className="text-center">
            <p className="text-slate-500 text-sm mb-1">Member Since</p>
            <p className="text-white font-semibold">{joined}</p>
          </div>
          <div className="text-center">
            <p className="text-slate-500 text-sm mb-1">Status</p>
            <span className="inline-block bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              Active
            </span>
          </div>
        </div>

        <div className="flex gap-4 mt-8 w-full">
          <button className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg transition-all duration-300">
            Edit Profile
          </button>
          <button className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded-lg transition-all duration-300">
            Settings
          </button>
        </div>
      </div>
    </div>
  );
};