import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useConfig } from './hooks/useConfig';
import { DynamicPage } from './pages/DynamicPage';

function Navigation() {
  const { getRoutes } = useConfig();
  const routes = getRoutes();
  const location = useLocation();

  return (
    <nav className="bg-slate-800 p-6 mb-12 shadow-xl">
      <div className="max-w-7xl mx-auto flex justify-center gap-4">
        {routes.map((route) => (
          <Link
            key={route.path}
            to={route.path}
            className={`
              px-6 py-3 rounded-lg font-semibold
              transition-all duration-300
              ${location.pathname === route.path
                ? 'bg-gradient-to-r from-indigo-600 to-pink-600 text-white shadow-lg shadow-indigo-500/50'
                : 'text-slate-300 hover:bg-slate-700 hover:text-white'
              }
            `}
          >
            {route.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <BrowserRouter>
        <Navigation />
        <div className="max-w-7xl mx-auto px-6">
          <Routes>
            <Route path="/" element={<DynamicPage pageName="home" />} />
            <Route path="/products" element={<DynamicPage pageName="products" />} />
            <Route path="/profile" element={<DynamicPage pageName="profile" />} />
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
}

export default App;