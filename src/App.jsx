import { useState } from "react";
import Layout from "./layouts/Layout";
import MovieList from "./components/MovieList";
import moviesData from "./data/movies";

export default function App() {
  const [movies, setMovies] = useState(moviesData);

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

  return (
    <Layout>
      <MovieList
        movies={movies}
        onToggleWatched={handleToggleWatched}
        onDeleteMovie={handleDeleteMovie}
      />
    </Layout>
  );
}