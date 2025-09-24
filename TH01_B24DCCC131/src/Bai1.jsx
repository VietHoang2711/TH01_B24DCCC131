import React from 'react';
import './App.css';

function TodoList() {
  const [todos, setTodos] = React.useState([]);
  const [input, setInput] = React.useState('');

  const handleAdd = () => {
    if (input.trim() === '') return;
    setTodos([...todos, { id: Date.now(), text: input }]);
    setInput('');
  };

  const handleDelete = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleAdd();
  };

  return (
    <div className="App">
      <h2>Bai 1:To-do List</h2>
      <div style={{ marginBottom: 16 }}>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Nhập công việc"
          style={{ padding: 6, width: 220 }}
        />
        <button onClick={handleAdd} style={{ marginLeft: 8, padding: '6px 16px' }}>Thêm</button>
      </div>
      <ul>
        {todos.map(todo => (
          <li key={todo.id} style={{ marginBottom: 8 }}>
            {todo.text} <button onClick={() => handleDelete(todo.id)}>Xóa</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;