import { useState } from "react";
import "./Todo.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all"); 

  
  function addTask() {
    if (task.trim() === "") return;

    setTodos([
      ...todos,
      { id: Date.now(), text: task, completed: false }
    ]);
    setTask("");
  }

  
  function deleteTask(id) {
    setTodos(todos.filter(todo => todo.id !== id));
  }

  
  function toggleTask(id) {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  }

  
  const filteredTodos = todos.filter(todo => {
    if (filter === "pending") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const completedCount = todos.filter(todo => todo.completed).length;
  const pendingCount = todos.length - completedCount;

  return (
    <div className="container">
      <h2>ToDo List</h2>

      
      <div className="input-box">
        <input
          type="text"
          value={task}
          placeholder="Enter task..."
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      
      <div className="count">
        <p>Completed: {completedCount}</p>
        <p>Pending: {pendingCount}</p>
      </div>

      
      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>

      
      <ul>
        {filteredTodos.map(todo => (
          <li key={todo.id} className={todo.completed ? "done" : ""}>
            <span onClick={() => toggleTask(todo.id)}>
              {todo.text}
            </span>
            <button onClick={() => deleteTask(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
