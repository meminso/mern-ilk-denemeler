// frontend/src/App.js
import React, { useState, useEffect } from 'react';

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  // Backend'den verileri çek
  useEffect(() => {
    fetch('http://localhost:5000/api/todos')
      .then(res => res.json())
      .then(data => setTodos(data));
  }, []);

  // Yeni görev ekle
  const addTodo = async () => {
    if(!text) return; // Boşsa ekleme
    const res = await fetch('http://localhost:5000/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: text })
    });
    const data = await res.json();
    setTodos([...todos, data]); // Listeyi güncelle
    setText(""); // Input'u temizle
  };

  return (
    <div style={{ padding: "50px" }}>
      <h1>MERN To-Do Listesi</h1>
      <div style={{ display: "flex", gap: "10px" }}>
        <input 
          value={text}
          onChange={(e) => setText(e.target.value)} 
          placeholder="Yapılacak bir şey yaz..."
          style={{ padding: "10px", fontSize: "16px" }}
        />
        <button onClick={addTodo} style={{ padding: "10px" }}>Ekle</button>
      </div>

      <ul style={{ marginTop: "20px" }}>
        {todos.map(todo => (
          <li key={todo._id} style={{ fontSize: "18px", margin: "5px 0" }}>
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;