import { useEffect, useState } from "react";
import Layout from "./layouts/Layout";
import MovieList from "./components/MovieList";
import AddMovieForm from "./components/AddMovieForm";
import FilterBar from "./components/FilterBar";
import SummaryBar from "./components/SummaryBar";
import SearchBar from "./components/SearchBar";
import SearchResults from "./components/SearchResults";
import moviesData from "./data/movies";
import { searchMovies, toWatchlistMovie } from "./api/tmdb";

// Task 1 Lab-4
export default function App() {
  const [movies, setMovies] = useState(() => {
    const saved = localStorage.getItem("movies");
    return saved ? JSON.parse(saved) : moviesData;
  });

  const [filter, setFilter] = useState(() => {
    return localStorage.getItem("filter") || "all";
  });

  //  state — for TMDB search
  const [results, setResults] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // TMDB search effect
  useEffect(() => {
    if (!searchTerm) return;

    let isCancelled = false;

    const fetchResults = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const movies = await searchMovies(searchTerm);

        if (!isCancelled) {
          setResults(movies);
        }
      } catch (err) {
        if (!isCancelled) {
          setError("Failed to fetch movies. Try again.");
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    fetchResults();

    return () => {
      isCancelled = true;
    };
  }, [searchTerm]);

  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(movies));
  }, [movies]);

  // Task 2 Lab-4
  useEffect(() => {
    document.title = `Movie Watchlist (${movies.length})`;
  }, [movies.length]);

  // Task 3 Lab-4
  useEffect(() => {
    localStorage.setItem("filter", filter);
  }, [filter]);

  // Task 2
  const handleToggleWatched = (id) => {
    setMovies(
      movies.map((movie) =>
        movie.id === id
          ? { ...movie, watched: !movie.watched }
          : movie
      )
    );
  };

  // Task 3
  const handleDeleteMovie = (id) => {
    setMovies(
      movies.filter((movie) => movie.id !== id)
    );
  };

  // Task 4
  const handleAddMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  //  Add TMDB movie to watchlist
  const handleAddFromSearch = (tmdbMovie) => {
   
    if (movies.some((m) => m.id === tmdbMovie.id)) return;

    const watchlistMovie = toWatchlistMovie(tmdbMovie);

    setMovies([...movies, watchlistMovie]);
  };

  // Task 4 Lab-4
  const handleClearAll = () => {
    if (confirm("Clear your entire watchlist? This cannot be undone.")) {
      setMovies([]);
    }
  };

  // Task 5
  const filteredMovies = movies.filter((movie) => {
    if (filter === "watched") {
      return movie.watched;
    }

    if (filter === "unwatched") {
      return !movie.watched;
    }

    return true;
  });

  return (
    <Layout>

     
      <SearchBar
        onSearch={setSearchTerm} />

      <SearchResults
        results={results}
        onAdd={handleAddFromSearch}
        isLoading={isLoading}
        error={error}
      />

      <AddMovieForm onAddMovie={handleAddMovie} />

      <SummaryBar movies={movies} />

      <div className="flex items-center gap-2 mb-4">
        <FilterBar
          currentFilter={filter}
          onChangeFilter={setFilter}
        />

        <button
          className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-4 py-2 rounded-lg shadow-md transition"
          onClick={handleClearAll}
        >
          Clear All
        </button>
      </div>

      <MovieList
        movies={filteredMovies}
        onToggleWatched={handleToggleWatched}
        onDeleteMovie={handleDeleteMovie}
      />

    </Layout>
  );
}