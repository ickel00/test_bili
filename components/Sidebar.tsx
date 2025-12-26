import React from 'react';
import { Home, Search, Film, Tv, Gamepad2, Heart, Settings, User } from 'lucide-react';
import { Category } from '../types';

interface SidebarProps {
  activeCategory: string;
  onSelectCategory: (id: string) => void;
  isExpanded: boolean;
  setIsExpanded: (expanded: boolean) => void;
}

export const CATEGORIES: Category[] = [
  { id: 'recommend', name: 'Recommended', icon: <Home size={24} /> },
  { id: 'anime', name: 'Anime', icon: <Film size={24} /> },
  { id: 'tech', name: 'Tech', icon: <Tv size={24} /> },
  { id: 'gaming', name: 'Gaming', icon: <Gamepad2 size={24} /> },
  { id: 'favorites', name: 'Favorites', icon: <Heart size={24} /> },
  { id: 'profile', name: 'Profile', icon: <User size={24} /> },
  { id: 'settings', name: 'Settings', icon: <Settings size={24} /> },
];

const Sidebar: React.FC<SidebarProps> = ({ activeCategory, onSelectCategory, isExpanded, setIsExpanded }) => {
  return (
    <div 
      className={`h-full bg-bilibili-card/90 backdrop-blur-md border-r border-white/5 transition-all duration-300 ease-in-out z-20 flex flex-col py-6 ${isExpanded ? 'w-64' : 'w-20'}`}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
    >
      <div className="flex items-center justify-center mb-10 overflow-hidden">
        {/* Logo Placeholder */}
        <div className="w-10 h-10 bg-bilibili-pink rounded-lg flex items-center justify-center shrink-0">
          <span className="font-bold text-white text-xl">B</span>
        </div>
        <span className={`ml-3 font-bold text-xl text-white transition-opacity duration-200 ${isExpanded ? 'opacity-100' : 'opacity-0 hidden'}`}>
          Bilibili TV
        </span>
      </div>

      <nav className="flex-1 flex flex-col gap-2 px-3">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`
              flex items-center p-3 rounded-xl transition-all duration-200 group
              ${activeCategory === cat.id 
                ? 'bg-bilibili-pink text-white shadow-lg shadow-bilibili-pink/30 scale-105' 
                : 'text-gray-400 hover:bg-bilibili-hover hover:text-white'}
            `}
          >
            <div className="shrink-0">{cat.icon}</div>
            <span className={`ml-4 font-medium whitespace-nowrap transition-opacity duration-200 ${isExpanded ? 'opacity-100' : 'opacity-0 hidden'}`}>
              {cat.name}
            </span>
            
            {/* Focus Indicator Dot for TV UX */}
            {activeCategory === cat.id && !isExpanded && (
               <div className="absolute right-2 w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            )}
          </button>
        ))}
      </nav>
      
      <div className="px-3">
        <div className={`text-xs text-gray-600 text-center ${isExpanded ? 'opacity-100' : 'opacity-0'} transition-opacity`}>
            v1.0.0 Lite
        </div>
      </div>
    </div>
  );
};

export default Sidebar;