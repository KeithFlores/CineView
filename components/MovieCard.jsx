"use client";
import Image from "next/image";
import { Heart } from "lucide-react";
import { useState, useEffect } from "react";

export default function MovieCard({ movie }) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    // Check if movie is already in watchlist on load
    const watchlist = JSON.parse(localStorage.getItem("watchlist") || "[]");
    setIsFavorite(watchlist.some((m) => m.id === movie.id));
  }, [movie.id]);

  const toggleWatchlist = (e) => {
    e.preventDefault();
    e.stopPropagation(); // Prevents clicking the heart from opening the movie details
    
    let watchlist = JSON.parse(localStorage.getItem("watchlist") || "[]");
    let message = "";
    
    if (isFavorite) {
      // Remove from logic
      watchlist = watchlist.filter((m) => m.id !== movie.id);
      setIsFavorite(false);
      message = `Removed ${movie.title || movie.name} from Watchlist`;
    } else {
      // Add to logic
      watchlist = [movie, ...watchlist];
      setIsFavorite(true);
      message = `Added ${movie.title || movie.name} to Watchlist!`;
      
      // Save to Notifications list for the Bell
      const notifications = JSON.parse(localStorage.getItem("notifications") || "[]");
      const newNotif = {
        id: Date.now(),
        text: `You hearted ${movie.title || movie.name}`,
        time: "Just now"
      };
      localStorage.setItem("notifications", JSON.stringify([newNotif, ...notifications].slice(0, 5)));
    }
    
    // Update LocalStorage
    localStorage.setItem("watchlist", JSON.stringify(watchlist));

    // --- TRIGGER EVENTS (The "Loud" Dispatch) ---
    const toastEvent = new CustomEvent("showToast", { 
      detail: message,
      bubbles: true,
      composed: true 
    });
    
    window.dispatchEvent(toastEvent); // Triggers Toast
    window.dispatchEvent(new Event("syncNotifs")); // Triggers Header Bell
  };

  return (
    <div className="group relative bg-[#111] rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 cursor-pointer shadow-2xl">
      {/* Poster Image Area */}
      <div className="relative h-[250px] md:h-[350px] w-full">
        <Image 
          src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : `https://via.placeholder.com/500x750?text=No+Poster`} 
          alt={movie.title || movie.name} 
          fill 
          className="object-cover transition-transform duration-500 group-hover:scale-110" 
        />
        
        {/* Heart Button */}
        <button 
          onClick={toggleWatchlist}
          className={`absolute top-2 right-2 p-2 rounded-full backdrop-blur-md transition-all duration-300 z-10 
            ${isFavorite 
              ? "bg-red-600 text-white shadow-lg" 
              : "bg-black/40 text-white opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
            }`}
        >
          <Heart 
            size={18} 
            fill={isFavorite ? "currentColor" : "none"} 
            strokeWidth={isFavorite ? 0 : 2.5} 
          />
        </button>
      </div>

      {/* Movie Info Area */}
      <div className="p-3 md:p-4 text-center lg:text-left">
        <h3 className="font-bold text-[12px] md:text-sm truncate text-white">
          {movie.title || movie.name}
        </h3>
      </div>
    </div>
  );
}