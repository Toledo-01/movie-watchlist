export default function SummaryBar({ movies }) {
  const total = movies.length;
  const watched = movies.filter((m) => m.watched).length;
  const unwatched = movies.filter((m) => !m.watched).length;

  return (
    <div className="grid grid-cols-3 gap-4 bg-slate-800 p-4 rounded-lg shadow-md text-center">
      <div>
        <p className="text-slate-400 text-sm">Total</p>
        <p className="text-xl font-bold text-white">{total}</p>
      </div>
      <div>
        <p className="text-slate-400 text-sm">Watched</p>
        <p className="text-xl font-bold text-green-400">{watched}</p>
      </div>
      <div>
        <p className="text-slate-400 text-sm">Unwatched</p>
        <p className="text-xl font-bold text-red-400">{unwatched}</p>
      </div>
    </div>
  );
}