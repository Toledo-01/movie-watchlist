import MovieCard from './MovieCard';

export default function MovieList({ movies, onToggleWatched, onDeleteMovie }) {
  if (!movies || movies.length === 0) {
    return <p style={{ color: '#666', textAlign: 'center' }}>No movies found in this view.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onToggleWatched={onToggleWatched}
          onDeleteMovie={onDeleteMovie}
        />
      ))}
    </div>
  );
}