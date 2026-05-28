import { useState } from 'react';
import Counter from './components/Counter';
import InputDisplay from './components/InputDisplay';
import TemperatureConverter from './components/TemperatureConverter';
import TodoInput from './components/TodoInput';

const App = () => {
  const [inputValue, setInputValue] = useState('');
  const [todoText, setTodoText] = useState('');
  const [todos, setTodos] = useState([]);

  const handleAddTodo = (text) => {
    setTodos(prev => [...prev, { id: Date.now(), text }]);
    setTodoText('');
  };

  return (
    <div className="app">
      <h1 className="title">Estado y Eventos</h1>
      <p className="subtitle">useState, eventos sintéticos, lifting state up</p>

      <div className="grid">
        <Counter />
        <InputDisplay value={inputValue} onChange={setInputValue} />
      </div>

      <TemperatureConverter />

      <div className="grid">
        <div className="todo-section">
          <TodoInput text={todoText} onChange={setTodoText} onAdd={handleAddTodo} />
          {todos.length > 0 && (
            <ul className="todo-list">
              {todos.map(t => (
                <li key={t.id} className="todo-item">{t.text}</li>
              ))}
            </ul>
          )}
          {todos.length === 0 && (
            <p className="empty-msg">No hay tareas aún. ¡Agrega una!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
