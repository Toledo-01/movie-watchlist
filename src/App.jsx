import { useState } from "react";
import Layout from "./layouts/Layout";
import MovieList from "./components/MovieList";
import moviesData from "./data/movies";

export default function App() {
  const [movies, setMovies] = useState(moviesData);

  const handleToggleWatched = (id) => {
    setMovies(
    movies.map((movie) =>
    movie.id === id ? { ...movie, watched: !movie.watched } : movie
    )
    );
    }

  return (
    <Layout>
      <MovieList movies={movies} onToggleWatched={handleToggleWatched} />
    </Layout>
  );
}