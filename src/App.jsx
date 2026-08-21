import { useState } from "react";
import Layout from "./layouts/Layout";
import MovieList from "./components/MovieList";
import moviesData from "./data/movies";

export default function App() {
  const [movies, setMovies] = useState(moviesData);

  return (
    <Layout>
      <MovieList movies={movies} />
    </Layout>
  );
}