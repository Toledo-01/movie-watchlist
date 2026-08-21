export default function FilterBar({ currentFilter, onChangeFilter }) {
  return (
    <div className="flex gap-2 mb-6">
      <button
        onClick={() => onChangeFilter("all")}
        className={`px-4 py-2 rounded font-medium transition ${
          currentFilter === "all"
            ? "bg-blue-600 text-white"
            : "bg-slate-700 text-slate-300 hover:bg-slate-600"
        }`}
      >
        All
      </button>

      <button
        onClick={() => onChangeFilter("watched")}
        className={`px-4 py-2 rounded font-medium transition ${
          currentFilter === "watched"
            ? "bg-blue-600 text-white"
            : "bg-slate-700 text-slate-300 hover:bg-slate-600"
        }`}
      >
        Watched
      </button>

      <button
        onClick={() => onChangeFilter("unwatched")}
        className={`px-4 py-2 rounded font-medium transition ${
          currentFilter === "unwatched"
            ? "bg-blue-600 text-white"
            : "bg-slate-700 text-slate-300 hover:bg-slate-600"
        }`}
      >
        Unwatched
      </button>
    </div>
  );
}