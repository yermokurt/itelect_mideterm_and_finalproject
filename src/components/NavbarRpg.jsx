import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, PlusSquare, ShieldAlert, TrendingUp, BarChart, ChevronDown, User, ShieldCheck } from 'lucide-react';

const NavbarRpg = ({ mode, setMode }) => {
  const location = useLocation();
  const [showDropdown, setShowDropdown] = useState(false);

  const mainLinks = [
    { path: '/', label: 'WALL', icon: <Home size={16} /> },
    { path: '/submit', label: 'SUBMIT', icon: <PlusSquare size={16} /> },
    { path: '/admin', label: 'MODERATE', icon: <ShieldAlert size={16} /> },
  ];

  const reportLinks = [
    { path: '/admin/reports/trending-topics', label: 'TRENDING REPORT' },
    { path: '/admin/reports/top-posts', label: 'TOP POSTS' },
    { path: '/admin/analytics', label: 'ANALYTICS' },
  ];

  const toggleMode = () => {
    setMode(prev => prev === 'User' ? 'Admin' : 'User');
  };

  return (
    <nav className="mb-8 border-b-4 border-black bg-emerald-900 sticky top-0 z-40 shadow-[0_4px_10px_rgba(0,0,0,0.5)]">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 h-16">
        <Link to="/" className="text-lg font-bold tracking-tighter flex items-center gap-2 group">
          <div className="w-8 h-8 bg-black flex items-center justify-center border-2 border-emerald-500 group-hover:bg-emerald-800 transition-colors">
             <span className="text-emerald-500 text-xs shadow-glow">PP</span>
          </div>
          <span className="hidden sm:inline">POST PAL</span>
        </Link>
        
        <div className="flex items-center gap-1 md:gap-4">
          <div className="flex gap-1 md:gap-2 mr-2 md:mr-6 border-r-2 border-black/30 pr-2 md:pr-6">
            {mainLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-2 px-3 py-2 text-[10px] md:text-xs transition-colors border-2 ${
                  location.pathname === link.path 
                  ? 'bg-black text-emerald-500 border-emerald-500' 
                  : 'bg-emerald-950/20 border-transparent hover:bg-emerald-800'
                }`}
              >
                {link.icon}
                <span className="hidden lg:inline">{link.label}</span>
              </Link>
            ))}

            <div className="relative">
              <button 
                onClick={() => setShowDropdown(!showDropdown)}
                className={`flex items-center gap-2 px-3 py-2 text-[10px] md:text-xs transition-colors border-2 ${
                  location.pathname.startsWith('/admin/') || location.pathname === '/admin/analytics'
                  ? 'bg-black text-emerald-500 border-emerald-500' 
                  : 'bg-emerald-950/20 border-transparent hover:bg-emerald-800'
                }`}
              >
                <BarChart size={16} />
                <span className="hidden lg:inline">REPORTS</span>
                <ChevronDown size={12} className={`transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
              </button>
              
              {showDropdown && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-emerald-900 border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex flex-col z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  {reportLinks.map(link => (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setShowDropdown(false)}
                      className="p-3 text-[10px] hover:bg-emerald-800 border-b-2 border-black/30 text-left transition-colors font-bold uppercase"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          <button 
            onClick={toggleMode}
            className={`flex items-center gap-2 px-3 py-2 border-2 border-black transition-all ${
              mode === 'Admin' ? 'bg-emerald-500 text-black shadow-[inset_0_0_8px_rgba(0,0,0,0.5)]' : 'bg-black text-white'
            }`}
          >
            {mode === 'Admin' ? <ShieldCheck size={14} /> : <User size={14} />}
            <div className="flex flex-col items-start leading-none">
              <span className="text-[6px] opacity-70 uppercase">LEVEL: {mode === 'Admin' ? 'GOD' : 'GUEST'}</span>
              <span className="text-[10px] font-bold uppercase">{mode}</span>
            </div>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default NavbarRpg;
