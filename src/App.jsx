import { useEffect, useState } from "react";
import Layout from "./layouts/Layout";
import MovieList from "./components/MovieList";
import AddMovieForm from "./components/AddMovieForm";
import FilterBar from "./components/FilterBar";
import SummaryBar from "./components/SummaryBar";
import moviesData from "./data/movies";

   //Task 1 Lab-4
export default function App() {
 const [movies, setMovies] = useState(() => {
  const saved = localStorage.getItem("movies");
  return saved ? JSON.parse(saved) : moviesData;
});
  
const [filter, setFilter] = useState(() => {
  return localStorage.getItem("filter") || "all";
});

  useEffect(() => {
  localStorage.setItem("movies", JSON.stringify(movies));
}, [movies]);

    //Task 2 Lab-4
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
      <AddMovieForm onAddMovie={handleAddMovie} />

     
      <SummaryBar movies={movies} />

      <FilterBar
        currentFilter={filter}
        onChangeFilter={setFilter}
      />

      <MovieList
        movies={filteredMovies}
        onToggleWatched={handleToggleWatched}
        onDeleteMovie={handleDeleteMovie}
      />
    </Layout>
  );
}