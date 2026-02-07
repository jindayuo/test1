import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const BottomNav: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;

  // Only show nav on main screens
  const showNav = ['/', '/favorites', '/messages', '/profile'].includes(currentPath);

  if (!showNav) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-background-dark/95 backdrop-blur-lg border-t border-gray-200 dark:border-white/5 pb-8 pt-3 px-6 z-50 max-w-[480px] mx-auto">
      <div className="flex items-center justify-between">
        <button 
            onClick={() => navigate('/')}
            className={`flex flex-col items-center gap-1 ${currentPath === '/' ? 'text-primary' : 'text-slate-400'}`}>
          <span className={`material-symbols-outlined ${currentPath === '/' ? 'fill-1' : ''}`}>explore</span>
          <span className="text-[10px] font-semibold tracking-wide">Explore</span>
        </button>
        
        <button 
            onClick={() => navigate('/favorites')}
            className={`flex flex-col items-center gap-1 ${currentPath === '/favorites' ? 'text-primary' : 'text-slate-400'}`}>
          <span className={`material-symbols-outlined ${currentPath === '/favorites' ? 'fill-1' : ''}`}>favorite</span>
          <span className="text-[10px] font-semibold tracking-wide">Favorites</span>
        </button>
        
        <button 
            onClick={() => navigate('/messages')}
            className={`flex flex-col items-center gap-1 ${currentPath === '/messages' ? 'text-primary' : 'text-slate-400'}`}>
          <div className="relative">
            <span className={`material-symbols-outlined ${currentPath === '/messages' ? 'fill-1' : ''}`}>chat_bubble</span>
            <span className="absolute -top-1 -right-1 size-3 bg-primary rounded-full border-2 border-white dark:border-background-dark"></span>
          </div>
          <span className="text-[10px] font-semibold tracking-wide">Messages</span>
        </button>
        
        <button 
            onClick={() => navigate('/profile')}
            className={`flex flex-col items-center gap-1 ${currentPath === '/profile' ? 'text-primary' : 'text-slate-400'}`}>
          <span className={`material-symbols-outlined ${currentPath === '/profile' ? 'fill-1' : ''}`}>person</span>
          <span className="text-[10px] font-semibold tracking-wide">Profile</span>
        </button>
      </div>
    </nav>
  );
};

export default BottomNav;