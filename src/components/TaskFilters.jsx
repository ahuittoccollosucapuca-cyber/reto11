export default function TaskFilters({ search, setSearch, priorityFilter, setPriorityFilter, sortBy, setSortBy }) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-4 shadow-md flex flex-col md:flex-row items-center justify-between gap-4">
      
      {/* Buscador de Texto */}
      <div className="relative w-full md:max-w-md">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500 text-xs">🔍</span>
        <input
          type="text"
          placeholder="Buscar tarea por título..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-slate-900 text-slate-100 border border-slate-700 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-yellow-400 transition-colors"
        />
      </div>

      {/* Selectores de Filtrado */}
      <div className="flex flex-wrap items-center justify-end gap-4 w-full md:w-auto text-xs font-medium text-slate-400">
        <div className="flex items-center gap-2">
          <span>PRIORIDAD:</span>
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="bg-slate-900 text-slate-200 border border-slate-700 rounded-lg px-3 py-1.5 focus:outline-none focus:border-yellow-400 cursor-pointer"
          >
            <option value="todas">Todas</option>
            <option value="alta">Alta</option>
            <option value="media">Media</option>
            <option value="baja">Baja</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <span>ORDENAR POR:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-slate-900 text-slate-200 border border-slate-700 rounded-lg px-3 py-1.5 focus:outline-none focus:border-yellow-400 cursor-pointer"
          >
            <option value="fechaCreacion">Fecha de Creación</option>
            <option value="fechaLimite">Fecha Límite</option>
          </select>
        </div>
      </div>

    </div>
  );
}