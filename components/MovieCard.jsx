"use client";
import Image from "next/image";
import { Heart, Star } from "lucide-react"; 
import { useState, useEffect } from "react";

export default function MovieCard({ movie }) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const watchlist = JSON.parse(localStorage.getItem("watchlist") || "[]");
    setIsFavorite(watchlist.some((m) => m.id === movie.id));
  }, [movie.id]);

  const toggleWatchlist = (e) => {
    e.preventDefault();
    e.stopPropagation(); 
    
    let watchlist = JSON.parse(localStorage.getItem("watchlist") || "[]");
    let message = "";
    
    if (isFavorite) {
      watchlist = watchlist.filter((m) => m.id !== movie.id);
      setIsFavorite(false);
      message = `Removed ${movie.title || movie.name} from Watchlist`;
    } else {
      watchlist = [movie, ...watchlist];
      setIsFavorite(true);
      message = `Added ${movie.title || movie.name} to Watchlist!`;
      
      const notifications = JSON.parse(localStorage.getItem("notifications") || "[]");
      const newNotif = {
        id: Date.now(),
        text: `You hearted ${movie.title || movie.name}`,
        time: "Just now"
      };
      localStorage.setItem("notifications", JSON.stringify([newNotif, ...notifications].slice(0, 5)));
    }
    
    localStorage.setItem("watchlist", JSON.stringify(watchlist));

    const toastEvent = new CustomEvent("showToast", { 
      detail: message,
      bubbles: true,
      composed: true 
    });
    
    window.dispatchEvent(toastEvent);
    window.dispatchEvent(new Event("syncNotifs"));
  };

  return (
    <div className="group relative bg-[#111] rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 cursor-pointer shadow-2xl">
      
      <div className="relative h-[250px] md:h-[350px] w-full">
        <Image 
          src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : `https://via.placeholder.com/500x750?text=No+Poster`} 
          alt={movie.title || movie.name} 
          fill 
          className="object-cover transition-transform duration-500 group-hover:scale-110" 
        />
        
        
        <button 
          onClick={toggleWatchlist}
          className={`absolute top-2 right-2 p-2 rounded-full backdrop-blur-md transition-all duration-300 z-10 
            ${isFavorite 
              ? "bg-red-600 text-white shadow-lg" 
              : "bg-black/40 text-white opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
            }`}
        >
          <Heart size={18} fill={isFavorite ? "currentColor" : "none"} strokeWidth={isFavorite ? 0 : 2.5} />
        </button>
      </div>

      
      <div className="p-3 md:p-4 text-center lg:text-left">
        <h3 className="font-bold text-[12px] md:text-sm truncate text-white mb-1">
          {movie.title || movie.name}
        </h3>
        
        <div className="flex items-center justify-center lg:justify-start gap-2">
         
          <div className="flex items-center gap-1 text-yellow-500">
            <Star size={12} fill="currentColor" />
            <span className="text-[11px] font-bold">
              {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
            </span>
          </div>
          <span className="text-gray-600 text-[10px]">|</span>
          
          <span className="text-gray-500 text-[11px]">
            {(movie.release_date || movie.first_air_date)?.split('-')[0] || "N/A"}
          </span>
        </div>
      </div>
    </div>
  );
}