import React from 'react';
import { View } from '../types';
import { Layers, PlusCircle, BarChart2, Library, Search } from 'lucide-react';

interface HeaderProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView }) => {
  const navItems: { id: View; label: string; icon: React.ReactNode }[] = [
    { id: 'decks', label: 'Decks', icon: <Library size={18} /> },
    { id: 'add', label: 'Add', icon: <PlusCircle size={18} /> },
    { id: 'browse', label: 'Browse', icon: <Search size={18} /> },
    { id: 'stats', label: 'Stats', icon: <BarChart2 size={18} /> },
  ];

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-2 font-bold text-xl text-slate-800 cursor-pointer" onClick={() => setCurrentView('decks')}>
            <Layers className="text-blue-600" />
            <span>Anki<span className="text-blue-600">Web</span></span>
          </div>

          <nav className="flex items-center gap-1 sm:gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors
                  ${currentView === item.id 
                    ? 'bg-blue-50 text-blue-700' 
                    : 'text-slate-600 hover:bg-gray-100 hover:text-slate-900'
                  }`}
              >
                {item.icon}
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-400 hover:text-slate-600">
              <span className="sr-only">Sync</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 21h5v-5"/></svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
