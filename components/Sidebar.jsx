"use client";

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Home, TrendingUp, Monitor, Film, Clock, Heart, LogOut, X } from 'lucide-react';

export default function Sidebar({ isOpen, setIsOpen }) {
  const searchParams = useSearchParams();
  const currentFilter = searchParams.get('filter');

  const menuItems = [
    { icon: <Home size={22}/>, label: 'Home', href: '/', active: !currentFilter },
    { icon: <TrendingUp size={22}/>, label: 'Trending', href: '/?filter=trending', active: currentFilter === 'trending' },
    { icon: <Monitor size={22}/>, label: 'TV Shows', href: '/?filter=tv', active: currentFilter === 'tv' },
    { icon: <Film size={22}/>, label: 'Movies', href: '/?filter=movie', active: currentFilter === 'movie' },
  ];

  const personalItems = [
    { icon: <Clock size={22}/>, label: 'Recent', href: '/?filter=recent', active: currentFilter === 'recent' },
    { icon: <Heart size={22}/>, label: 'Watchlist', href: '/?filter=watchlist', active: currentFilter === 'watchlist' },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar - Fixed Width at w-64 */}
      <aside className={`fixed left-0 top-0 h-full w-64 bg-[#050505] border-r border-white/10 flex flex-col z-[70] transition-transform duration-300 lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-8 flex items-center justify-between">
          <Link href="/" className="text-red-600 font-black text-2xl italic uppercase tracking-tighter">
            CINE<span className="text-white">View</span>
          </Link>
          <button onClick={() => setIsOpen(false)} className="lg:hidden text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        </div>
        
        <nav className="flex-1 px-6 flex flex-col gap-2 overflow-y-auto custom-scrollbar">
          <p className="text-gray-500 text-[10px] uppercase font-bold tracking-[2px] mb-4 px-2">Menu</p>
          {menuItems.map((item) => (
            <Link 
              key={item.label} 
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-4 p-3 rounded-xl transition-all duration-200 ${item.active ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
            >
              {item.icon}
              <span className="font-medium text-sm">{item.label}</span>
            </Link>
          ))}
          
          <div className="my-8 border-t border-white/5 mx-2" />
          
          <p className="text-gray-500 text-[10px] uppercase font-bold tracking-[2px] mb-4 px-2">Personal</p>
          {personalItems.map((item) => (
            <Link 
              key={item.label} 
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-4 p-3 rounded-xl transition-all duration-200 ${item.active ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
            >
              {item.icon}
              <span className="font-medium text-sm">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-6 border-t border-white/5">
          <button className="flex items-center gap-4 p-3 text-gray-500 hover:text-red-500 transition-colors w-full">
            <LogOut size={20} />
            <span className="font-medium text-sm">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}