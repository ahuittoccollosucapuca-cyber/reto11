export default function TaskCard({ task, onDeleteTask, onEditClick, onMoveTask }) {
  
  const priorityColors = {
    alta: 'bg-red-500/10 text-red-400 border-red-500/20',
    media: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    baja: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
  };

  return (
    <div className={`border rounded-xl p-4 flex flex-col justify-between transition-all duration-200 bg-slate-800 border-slate-700 shadow-md hover:border-slate-600 ${
      task.status === 'finalizado' ? 'bg-slate-800/40 border-slate-800/80 opacity-50' : ''
    }`}>
      <div>
        {/* Header de la Tarjeta */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <h4 className={`font-semibold text-slate-100 text-sm sm:text-base leading-tight ${task.status === 'finalizado' ? 'line-through text-slate-500' : ''}`}>
            {task.title}
          </h4>
          <span className={`text-[10px] font-bold px-2 py-0.5 border rounded-md uppercase tracking-wider ${priorityColors[task.priority]}`}>
            {task.priority}
          </span>
        </div>

        {/* Descripción */}
        <p className={`text-xs text-slate-400 mb-4 line-clamp-2 ${task.status === 'finalizado' ? 'text-slate-600 line-through' : ''}`}>
          {task.description || <em className="text-slate-600">Sin descripción...</em>}
        </p>
      </div>

      {/* Footer e Interacciones */}
      <div className="border-t border-slate-700/50 pt-3 mt-auto">
        <div className="text-[11px] text-slate-500 mb-3 flex justify-between font-mono">
          <span>📅 {task.createdAt}</span>
          <span className={task.priority === 'alta' && task.status !== 'finalizado' ? 'text-red-400 font-bold' : ''}>
            🚨 {task.dueDate}
          </span>
        </div>

        <div className="flex items-center justify-between gap-1">
          {/* Operaciones CRUD */}
          <div className="flex gap-1">
            <button onClick={() => onEditClick(task)} className="p-1.5 text-xs bg-slate-700 hover:bg-slate-600 rounded-md text-slate-300 transition-colors" title="Editar">✏️</button>
            <button onClick={() => onDeleteTask(task.id)} className="p-1.5 text-xs bg-red-950/30 hover:bg-red-900/40 text-red-400 rounded-md transition-colors" title="Eliminar">🗑️</button>
          </div>
          
          {/* Controles de Flujo Kanban */}
          <div className="flex gap-1">
            {task.status !== 'pendiente' && (
              <button 
                onClick={() => onMoveTask(task.id, task.status === 'finalizado' ? 'en_proceso' : 'pendiente')}
                className="px-2.5 py-1 text-xs bg-slate-700 hover:bg-slate-600 rounded-md text-slate-300 font-bold transition-colors"
              >
                ◀
              </button>
            )}
            {task.status !== 'finalizado' && (
              <button 
                onClick={() => onMoveTask(task.id, task.status === 'pendiente' ? 'en_proceso' : 'finalizado')}
                className="px-2.5 py-1 text-xs bg-yellow-400 hover:bg-yellow-500 rounded-md text-slate-950 font-bold transition-colors"
              >
                ▶
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}