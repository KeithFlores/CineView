"use client";

import { Search, Bell, User, Menu, Trash2 } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function Header({ onMenuClick }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('search') || "");
  const [showNotifs, setShowNotifs] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const dropdownRef = useRef(null);

  const loadData = () => {
    try {
      const saved = JSON.parse(localStorage.getItem("notifications") || "[]");
      setNotifications(saved);
    } catch (e) {
      console.error("Error loading notifications", e);
    }
  };

  useEffect(() => {
    loadData();
    window.addEventListener("syncNotifs", loadData);
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowNotifs(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("syncNotifs", loadData);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    router.push(query.trim() ? `/?search=${encodeURIComponent(query)}` : '/');
  };

  const clearAll = () => {
    localStorage.setItem("notifications", "[]");
    setNotifications([]);
  };

  return (
    <header className="fixed top-0 right-0 left-0 lg:left-64 h-20 bg-black/80 backdrop-blur-xl border-b border-white/10 z-[100]">
      <div className="h-full px-4 md:px-12 flex items-center justify-between gap-2 md:gap-8">
        
        {/* Mobile Menu Button */}
        <button onClick={onMenuClick} className="lg:hidden p-2 text-gray-400 shrink-0">
          <Menu className="w-6 h-6" />
        </button>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex-1 max-w-2xl min-w-[100px]">
          <div className="relative group">
            <Search className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4 md:w-5 md:h-5" />
            <input 
              type="text"
              placeholder="Search..."
              className="w-full bg-white/5 border border-white/10 rounded-xl md:rounded-2xl py-2 pl-9 md:pl-12 pr-2 text-xs md:text-sm text-white focus:outline-none focus:ring-1 focus:ring-red-600 transition-all"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </form>

        {/* Icons Section */}
        <div className="flex items-center gap-1 md:gap-4 shrink-0">
          
          <div className="relative" ref={dropdownRef}>
            <button 
              onClick={() => setShowNotifs(!showNotifs)} 
              className="p-2 text-gray-400 hover:text-white transition-all relative"
            >
              <Bell className="w-5 h-5 md:w-6 md:h-6" />
              {notifications.length > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-600 rounded-full border border-black animate-pulse"></span>
              )}
            </button>

            {/* Dropdown */}
            {showNotifs && (
              <div className="absolute top-full mt-3 right-[-10px] md:right-0 w-[280px] md:w-80 bg-[#0f0f0f] border border-white/10 rounded-2xl shadow-2xl z-[110] animate-in fade-in zoom-in-95">
                <div className="p-4 border-b border-white/5 flex justify-between items-center bg-white/5">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Activity</h3>
                  {notifications.length > 0 && (
                    <button onClick={clearAll} className="text-[10px] text-red-500 font-bold">Clear All</button>
                  )}
                </div>
                <div className="max-h-[300px] overflow-y-auto">
                  {notifications.length > 0 ? (
                    notifications.map((n) => (
                      <div key={n.id} className="p-4 border-b border-white/5 hover:bg-white/5 transition-colors">
                        <p className="text-[11px] text-white leading-tight">{n.text}</p>
                        <p className="text-[9px] text-gray-500 mt-1">{n.time}</p>
                      </div>
                    ))
                  ) : (
                    <p className="p-8 text-center text-gray-500 text-xs italic">No new activity</p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Icon Container */}
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-gradient-to-tr from-red-600 to-red-900 flex items-center justify-center border border-white/10 shrink-0 ml-1 md:ml-0">
            <User className="w-4 h-4 md:w-5 md:h-5 text-white" />
          </div>
        </div>
      </div>
    </header>
  );
}