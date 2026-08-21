import { useState } from 'react';
import moviesData from './data/movies';
import AddMovieForm from './components/AddMovieForm';
import FilterBar from './components/FilterBar';
import MovieList from './components/MovieList';
import SummaryBar from './components/SummaryBar'; 

export default function App() {
  const [movies, setMovies] = useState(moviesData);
  const [filter, setFilter] = useState('all');

  const handleToggleWatched = (id) => {
    setMovies(
      movies.map((movie) =>
        movie.id === id ? { ...movie, watched: !movie.watched } : movie
      )
    );
  };

  const handleDeleteMovie = (id) => {
    setMovies(movies.filter((movie) => movie.id !== id));
  };

  const handleAddMovie = (newMovie) => {
    setMovies([newMovie, ...movies]);
  };

  const visibleMovies = movies.filter((movie) => {
    if (filter === 'watched') return movie.watched;
    if (filter === 'unwatched') return !movie.watched;
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold">Movie Watchlist</h1>
        
   
        <SummaryBar movies={movies} />

        <FilterBar currentFilter={filter} onChangeFilter={setFilter} />
        <AddMovieForm onAddMovie={handleAddMovie} />
        
        <MovieList 
          movies={visibleMovies} 
          onToggleWatched={handleToggleWatched} 
          onDeleteMovie={handleDeleteMovie} 
        />
      </div>
    </div>
  );
}