import { useState, useEffect } from 'react';

export default function TaskForm({ onAddTask, editingTask, onUpdateTask, onCancelEdit }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'media',
    dueDate: ''
  });
  
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title,
        description: editingTask.description,
        priority: editingTask.priority,
        dueDate: editingTask.dueDate
      });
    } else {
      setFormData({ title: '', description: '', priority: 'media', dueDate: '' });
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.dueDate) {
      setError('⚠️ El título y la fecha límite son requeridos.');
      return;
    }
    setError('');

    if (editingTask) {
      onUpdateTask({ ...editingTask, ...formData });
    } else {
      onAddTask(formData);
    }

    setFormData({ title: '', description: '', priority: 'media', dueDate: '' });
  };

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-xl transition-all">
      <h3 className="text-sm font-bold text-yellow-400 uppercase tracking-wider mb-4">
        {editingTask ? '📝 Editar Tarea Seleccionada' : '➕ Crear Nueva Tarea'}
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">Título de la tarea</label>
            <input
              type="text"
              placeholder="Ej: Configurar DNS"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full bg-slate-900 text-slate-100 border border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-yellow-400 transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">Fecha Límite</label>
            <input
              type="date"
              value={formData.dueDate}
              onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
              className="w-full bg-slate-900 text-slate-100 border border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-yellow-400 transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Descripción o detalles</label>
          <textarea
            placeholder="Añade especificaciones del requerimiento..."
            rows="2"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full bg-slate-900 text-slate-100 border border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-yellow-400 transition-colors resize-none"
          />
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-end justify-between gap-4 pt-2">
          <div className="w-full sm:max-w-xs">
            <label className="block text-xs font-semibold text-slate-400 mb-1">Prioridad del Requerimiento</label>
            <select
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              className="w-full bg-slate-900 text-slate-100 border border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-yellow-400 transition-colors cursor-pointer"
            >
              <option value="alta">🔴 Alta</option>
              <option value="media">🟡 Media</option>
              <option value="baja">🟢 Baja</option>
            </select>
          </div>

          <div className="flex gap-2 w-full sm:w-auto">
            {editingTask && (
              <button
                type="button"
                onClick={onCancelEdit}
                className="flex-1 sm:flex-none px-5 py-2.5 text-sm font-semibold bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-xl transition-all"
              >
                Cancelar
              </button>
            )}
            <button
              type="submit"
              className="flex-1 sm:flex-none px-6 py-2.5 text-sm font-bold bg-yellow-400 hover:bg-yellow-500 text-slate-950 rounded-xl shadow-lg shadow-yellow-400/10 transition-all"
            >
              {editingTask ? 'Guardar Cambios' : 'Añadir al Dashboard'}
            </button>
          </div>
        </div>

        {error && <p className="text-xs font-medium text-red-400 mt-2">{error}</p>}
      </form>
    </div>
  );
}