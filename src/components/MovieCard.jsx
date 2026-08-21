export default function MovieCard({ movie, onToggleWatched, onDeleteMovie }) {
  return (
    <div className="movie-card bg-slate-800 p-4 rounded-lg shadow-md space-y-3">
      <h3 className="text-xl font-semibold">{movie.title} ({movie.year})</h3>
      <p className="text-sm text-slate-400">Genre: {movie.genre}</p>
      
      <span 
        onClick={() => onToggleWatched(movie.id)} 
        className={`cursor-pointer px-3 py-1 rounded-full text-xs font-bold inline-block ${
          movie.watched ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
        }`}
      >
        {movie.watched ? '✓ Watched' : 'Unwatched'}
      </span>

      <div>
        <button 
          onClick={() => onDeleteMovie(movie.id)}
          className="text-sm text-red-400 hover:text-red-300"
        >
          Delete
        </button>
      </div>
    </div>
  );
}