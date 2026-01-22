"use client";

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import MovieCard from "../components/MovieCard";
import { ArrowLeft, Star, Calendar, Play, Info } from 'lucide-react';
import Image from 'next/image';

function MovieGrid() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);
  
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('search');
  const filter = searchParams.get('filter');

  const API_KEY = "b8d34a4bf513c4e06a8818e4152db7a9";

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      setSelectedMovie(null); 

      if (filter === 'watchlist' || filter === 'recent') {
        const savedData = JSON.parse(localStorage.getItem(filter) || "[]");
        setMovies(savedData);
        setLoading(false);
        return; 
      }

      let url = "";
      if (searchQuery) {
        url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(searchQuery)}`;
      } else if (filter === 'trending') {
        url = `https://api.themoviedb.org/3/trending/all/day?api_key=${API_KEY}`;
      } else if (filter === 'tv') {
        url = `https://api.themoviedb.org/3/discover/tv?api_key=${API_KEY}`;
      } else if (filter === 'movie') {
        url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}`;
      } else {
        url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&sort_by=popularity.desc`;
      }
      
      try {
        const res = await fetch(url);
        const data = await res.json();
        setMovies(data.results || []);
      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [searchQuery, filter]); 

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
    const recent = JSON.parse(localStorage.getItem("recent") || "[]");
    const filtered = recent.filter(m => m.id !== movie.id);
    const updated = [movie, ...filtered].slice(0, 15);
    localStorage.setItem("recent", JSON.stringify(updated));
  };

  // --- DETAIL VIEW (Now Responsive) ---
  if (selectedMovie) {
    return (
      <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
        <button 
          onClick={() => setSelectedMovie(null)}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 lg:mb-8 transition-colors group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform"/>
          Back to Browse
        </button>

        {/* This is the responsive grid you asked about */}
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8 lg:gap-12">
          <div className="relative h-[400px] md:h-[550px] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
            <Image 
              src={`https://image.tmdb.org/t/p/w500${selectedMovie.poster_path}`} 
              alt={selectedMovie.title} 
              fill 
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center text-center lg:text-left">
            <h1 className="text-3xl md:text-5xl font-black mb-4 leading-tight text-white italic tracking-tighter">
              {selectedMovie.title || selectedMovie.name}
            </h1>
            
            <div className="flex items-center justify-center lg:justify-start gap-6 mb-8 text-sm">
              <div className="flex items-center gap-2 text-yellow-500 font-bold bg-yellow-500/10 px-3 py-1 rounded-full border border-yellow-500/20">
                <Star size={16} fill="currentColor"/>
                {selectedMovie.vote_average?.toFixed(1)}
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Calendar size={18}/>
                {(selectedMovie.release_date || selectedMovie.first_air_date)?.split('-')[0]}
              </div>
            </div>

            <p className="text-lg text-gray-400 leading-relaxed mb-10 max-w-2xl mx-auto lg:mx-0">
              {selectedMovie.overview || "No plot summary available for this title."}
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center lg:justify-start">
              <button className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-10 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-red-600/20 active:scale-95">
                <Play size={20} fill="currentColor"/> Watch Now
              </button>
              <button className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white px-10 py-4 rounded-2xl font-bold transition-all border border-white/10 active:scale-95">
                <Info size={20}/> View Trailer
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- GRID VIEW ---
  return (
    <div className="max-w-7xl mx-auto pb-20">
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
          {searchQuery ? `Results for: ${searchQuery}` : 
           filter === 'watchlist' ? 'My Watchlist' :
           filter === 'recent' ? 'Recently Viewed' :
           filter === 'trending' ? 'Trending Now' :
           filter === 'tv' ? 'Popular Series' :
           filter === 'movie' ? 'Blockbuster Movies' : 'Recommended For You'}
          <div className="h-1 w-12 bg-red-600 rounded-full"></div>
        </h2>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-red-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-8">
          {movies.length > 0 ? (
            movies.map((m) => (
              <div key={m.id} onClick={() => handleMovieClick(m)}>
                <MovieCard movie={m} />
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20 bg-white/5 rounded-[40px] border border-dashed border-white/10">
              <p className="text-gray-500 italic text-lg">Nothing found here yet.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="p-10 text-gray-500">Syncing with CineView...</div>}>
      <MovieGrid />
    </Suspense>
  );
}