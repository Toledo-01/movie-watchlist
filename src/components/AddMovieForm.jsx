import { useState } from "react";

const AddMovieForm = ({ onAddMovie }) => {
  const [title, setTitle] = useState("");
  const [poster, setPoster] = useState("");
  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");
  const [rating, setRating] = useState(5);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Prevent submission if title is empty
    if (!title.trim()) return;

    onAddMovie({
      id: Date.now(),
      title,
      poster,
      genre,
      year: Number(year),
      rating: Number(rating),
      watched: false,
    });

    // TODO: reset all inputs back to their initial values
    setTitle("");
    setPoster("");
    setGenre("");
    setYear("");
    setRating(5);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-slate-800 p-6 rounded-lg shadow-md space-y-4">
      <h2 className="text-xl font-bold text-white">Add a New Movie</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
     
        <div>
          <label className="block text-sm text-slate-300 mb-1">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Movie title..."
            className="w-full bg-slate-700 text-white px-3 py-2 rounded border border-slate-600 focus:outline-none focus:border-blue-500"
            required
          />
        </div>

        
        <div>
          <label className="block text-sm text-slate-300 mb-1">Poster URL</label>
          <input
            type="text"
            value={poster}
            onChange={(e) => setPoster(e.target.value)}
            placeholder="https://image-url.com"
            className="w-full bg-slate-700 text-white px-3 py-2 rounded border border-slate-600 focus:outline-none focus:border-blue-500"
          />
        </div>

       
        <div>
          <label className="block text-sm text-slate-300 mb-1">Genre</label>
          <input
            type="text"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            placeholder="e.g., Action, Drama"
            className="w-full bg-slate-700 text-white px-3 py-2 rounded border border-slate-600 focus:outline-none focus:border-blue-500"
          />
        </div>

      
        <div>
          <label className="block text-sm text-slate-300 mb-1">Year</label>
          <input
            type="number"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            placeholder="e.g., 2024"
            className="w-full bg-slate-700 text-white px-3 py-2 rounded border border-slate-600 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

     
      <div>
        <label className="block text-sm text-slate-300 mb-1">
          Rating: <span className="font-bold text-blue-400">{rating}</span> / 10
        </label>
        <input
          type="range"
          min="1"
          max="10"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className="w-full accent-blue-500 cursor-pointer"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2 px-4 rounded transition duration-200"
      >
        Add Movie
      </button>
    </form>
  );
};

export default AddMovieForm;