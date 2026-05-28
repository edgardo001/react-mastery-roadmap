const TodoInput = ({ text, onChange, onAdd }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text);
    }
  };

  return (
    <div className="component-card">
      <h3>Lista de Tareas (Lifting State Up)</h3>
      <form onSubmit={handleSubmit} className="todo-form">
        <input
          type="text"
          value={text}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Nueva tarea..."
          className="text-input"
        />
        <button type="submit" className="add-btn">Agregar</button>
      </form>
    </div>
  );
};

export default TodoInput;
