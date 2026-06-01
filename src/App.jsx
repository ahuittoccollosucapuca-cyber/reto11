import { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskFilters from './components/TaskFilters';
import TaskStats from './components/TaskStats';
import TaskCard from './components/TaskCard';

export default function App() {
  // --- PERSISTENCIA LOCAL ---
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('kanban_tasks');
    if (savedTasks) return JSON.parse(savedTasks);
    
    return [
      { 
        id: 1, 
        title: 'Configurar Nginx en Debian 12', 
        description: 'Montar el proxy inverso para servir la app compila en la VPS de Elastic.', 
        priority: 'alta', 
        createdAt: '2026-06-01', 
        dueDate: '2026-06-05', 
        status: 'pendiente' 
      },
      { 
        id: 2, 
        title: 'Maquetar Reto 1', 
        description: 'Validar la entrega inicial del organizador visual con el docente.', 
        priority: 'baja', 
        createdAt: '2026-05-28', 
        dueDate: '2026-06-02', 
        status: 'finalizado' 
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('kanban_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('todas');
  const [sortBy, setSortBy] = useState('fechaCreacion');
  const [editingTask, setEditingTask] = useState(null);

  const mappedTasksForStats = tasks.map(t => ({ 
    ...t, 
    completed: t.status === 'finalizado' 
  }));

  const handleAddTask = (formData) => {
    const today = new Date().toISOString().split('T')[0];
    const newTask = {
      id: Date.now(),
      ...formData,
      createdAt: today,
      status: 'pendiente'
    };
    setTasks([...tasks, newTask]);
  };

  const handleUpdateTask = (updatedTask) => {
    setTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t));
    setEditingTask(null);
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const handleMoveTask = (id, newStatus) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));
  };

  const filteredAndSortedTasks = tasks
    .filter(task => {
      const matchSearch = task.title.toLowerCase().includes(search.toLowerCase());
      const matchPriority = priorityFilter === 'todas' || task.priority === priorityFilter;
      return matchSearch && matchPriority;
    })
    .sort((a, b) => {
      if (sortBy === 'fechaLimite') {
        return new Date(a.dueDate) - new Date(b.dueDate);
      }
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

  const columns = {
    pendiente: {
      name: '📥 Pendiente',
      styles: 'bg-slate-800/80 border-slate-700 text-slate-200',
      items: filteredAndSortedTasks.filter(t => t.status === 'pendiente' || !t.status)
    },
    en_proceso: {
      name: '⚡ En Proceso',
      styles: 'bg-slate-800/80 border-slate-700 text-yellow-400',
      items: filteredAndSortedTasks.filter(t => t.status === 'en_proceso')
    },
    finalizado: {
      name: '✅ Finalizado',
      styles: 'bg-slate-800/80 border-slate-700 text-emerald-400',
      items: filteredAndSortedTasks.filter(t => t.status === 'finalizado')
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 py-8 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Encabezado con corrección de contraste absoluto */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-800 pb-5">
          <div>
            {/* Se usa inline-style para asegurar que el color amarillo (#facc15) se imponga sobre cualquier otra directiva de CSS */}
            <h1 
              className="text-4xl font-black tracking-tight" 
              style={{ color: '#facc15' }}
            >
              Sistema Profesional Kanban
            </h1>
            <p className="text-sm text-slate-400 mt-1">Nivel THREE — Sincronización Dinámica y Persistencia en VPS</p>
          </div>
          <div className="mt-3 sm:mt-0 bg-slate-800 border border-slate-700 px-4 py-1.5 rounded-xl text-xs font-bold text-yellow-400 shadow-sm">
            💾 LocalStorage Activado
          </div>
        </header>

        <TaskStats tasks={mappedTasksForStats} />

        <TaskForm 
          onAddTask={handleAddTask} 
          editingTask={editingTask}
          onUpdateTask={handleUpdateTask}
          onCancelEdit={() => setEditingTask(null)}
        />

        <TaskFilters 
          search={search} 
          setSearch={setSearch}
          priorityFilter={priorityFilter}
          setPriorityFilter={setPriorityFilter}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        {/* Tablero Kanban */}
        <div>
          <h3 className="text-xs font-bold text-slate-400 mb-4 uppercase tracking-wider">Tablero de Flujo</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.entries(columns).map(([colId, col]) => (
              <div key={colId} className="bg-slate-850 border border-slate-800 rounded-2xl p-4 flex flex-col min-h-[450px] shadow-inner">
                
                <div className={`flex justify-between items-center px-4 py-2.5 rounded-xl border font-bold text-sm mb-4 ${col.styles}`}>
                  <span>{col.name}</span>
                  <span className="bg-slate-900 border border-slate-700 text-yellow-400 px-2.5 py-0.5 rounded-md text-xs font-bold">
                    {col.items.length}
                  </span>
                </div>

                <div className="space-y-4 flex-1">
                  {col.items.length === 0 ? (
                    <p className="text-center text-slate-400 text-xs py-12 border border-dashed border-slate-700 rounded-xl bg-slate-800/20">
                      Columna vacía
                    </p>
                  ) : (
                    col.items.map(task => (
                      <TaskCard 
                        key={task.id}
                        task={task}
                        onDeleteTask={handleDeleteTask}
                        onEditClick={(t) => setEditingTask(t)}
                        onMoveTask={handleMoveTask}
                      />
                    ))
                  )}
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}