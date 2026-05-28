import { useState } from 'react';

export default function TodoList({ state, dispatch }) {
  const [text, setText] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const { todos } = state;

  const handleAdd = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    dispatch({ type: 'ADD', payload: text.trim() });
    setText('');
  };

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = (id) => {
    if (!editText.trim()) return;
    dispatch({ type: 'EDIT', payload: { id, text: editText.trim() } });
    setEditingId(null);
  };

  const activeTodos = todos.filter(t => !t.completed).length;

  return (
    <div className="demo-card">
      <h2>📋 Lista de Tareas</h2>
      <form onSubmit={handleAdd} className="row">
        <input
          placeholder="Nueva tarea..."
          value={text}
          onChange={e => setText(e.target.value)}
          style={{ flex: 1 }}
        />
        <button type="submit" className="btn btn-sm btn-success">Agregar</button>
      </form>

      {todos.length === 0 ? (
        <div className="empty-state">
          <p>No hay tareas. ¡Agrega una!</p>
        </div>
      ) : (
        <>
          <div className="row mb-1">
            <span className="badge badge-info">{activeTodos} pendientes</span>
            <span className="badge">{todos.length - activeTodos} completadas</span>
          </div>
          {todos.map(todo => (
            <div className="todo-item" key={todo.id}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => dispatch({ type: 'TOGGLE', payload: todo.id })}
              />
              {editingId === todo.id ? (
                <div className="row" style={{ flex: 1, marginBottom: 0 }}>
                  <input value={editText} onChange={e => setEditText(e.target.value)} style={{ flex: 1 }} />
                  <button className="btn btn-sm btn-success" onClick={() => saveEdit(todo.id)}>Guardar</button>
                  <button className="btn btn-sm btn-outline" onClick={() => setEditingId(null)}>Cancelar</button>
                </div>
              ) : (
                <>
                  <span
                    className={`todo-text ${todo.completed ? 'text-strike' : ''}`}
                    onClick={() => dispatch({ type: 'TOGGLE', payload: todo.id })}
                  >
                    {todo.text}
                  </span>
                  <button className="btn btn-sm btn-info" onClick={() => startEdit(todo)}>Editar</button>
                  <button className="btn btn-sm btn-danger" onClick={() => dispatch({ type: 'DELETE', payload: todo.id })}>✕</button>
                </>
              )}
            </div>
          ))}
          {todos.some(t => t.completed) && (
            <div className="row mt-1">
              <button className="btn btn-sm btn-warning" onClick={() => dispatch({ type: 'CLEAR_COMPLETED' })}>
                Borrar completadas
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
