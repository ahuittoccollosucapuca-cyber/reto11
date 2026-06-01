export default function TaskStats({ tasks }) {
  const total = tasks.length;
  const completadas = tasks.filter(t => t.completed).length;
  const pendientes = total - completadas;
  const urgentes = tasks.filter(t => t.priority === 'alta' && !t.completed).length;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
      
      {/* Tarjeta: Total Tareas */}
      <div className="bg-slate-800/60 border border-slate-700/80 p-4 rounded-xl text-center shadow-md">
        <p className="text-[10px] sm:text-xs text-blue-400 font-bold uppercase tracking-wider">Total Tareas</p>
        <p className="text-2xl sm:text-3xl font-black text-white mt-1">{total}</p>
      </div>
      
      {/* Tarjeta: Completadas */}
      <div className="bg-slate-800/60 border border-slate-700/80 p-4 rounded-xl text-center shadow-md">
        <p className="text-[10px] sm:text-xs text-emerald-400 font-bold uppercase tracking-wider">Completadas</p>
        <p className="text-2xl sm:text-3xl font-black text-white mt-1">{completadas}</p>
      </div>
      
      {/* Tarjeta: Pendientes */}
      <div className="bg-slate-800/60 border border-slate-700/80 p-4 rounded-xl text-center shadow-md">
        <p className="text-[10px] sm:text-xs text-yellow-400 font-bold uppercase tracking-wider">Pendientes</p>
        <p className="text-2xl sm:text-3xl font-black text-white mt-1">{pendientes}</p>
      </div>
      
      {/* Tarjeta: Urgentes */}
      <div className="bg-slate-800/60 border border-slate-700/80 p-4 rounded-xl text-center shadow-md">
        <p className="text-[10px] sm:text-xs text-red-400 font-bold uppercase tracking-wider">Urgentes 🔥</p>
        <p className="text-2xl sm:text-3xl font-black text-white mt-1">{urgentes}</p>
      </div>

    </div>
  );
}