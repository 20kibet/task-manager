import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (input.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: input,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setInput("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const activeCount = tasks.filter((task) => !task.completed).length;

  return (
    <div className="app">
      <div className="container">
        <h1>
          ✨ TaskFlow
          <span className="gradient-text">Smart Task Manager</span>
        </h1>

        <div className="input-section">
          <div className="input-wrapper">
            <input
              type="text"
              placeholder="What needs to be done?"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && addTask()}
            />
            <button onClick={addTask} className="add-button">
              <span>+</span> Add Task
            </button>
          </div>
        </div>

        <div className="stats-section">
          <div className="stats-card">
            <span className="stats-label">Total Tasks</span>
            <span className="stats-number">{tasks.length}</span>
          </div>
          <div className="stats-card">
            <span className="stats-label">Completed</span>
            <span className="stats-number">
              {tasks.filter((task) => task.completed).length}
            </span>
          </div>
          <div className="stats-card">
            <span className="stats-label">Remaining</span>
            <span className="stats-number">{activeCount}</span>
          </div>
        </div>

        <div className="controls">
          <div className="filter-tabs">
            <button
              onClick={() => setFilter("all")}
              className={filter === "all" ? "active" : ""}
            >
              All
            </button>
            <button
              onClick={() => setFilter("active")}
              className={filter === "active" ? "active" : ""}
            >
              Active
            </button>
            <button
              onClick={() => setFilter("completed")}
              className={filter === "completed" ? "active" : ""}
            >
              Completed
            </button>
          </div>
        </div>

        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No tasks found</h3>
            <p>Add a new task to get started!</p>
          </div>
        ) : (
          <ul className="task-list">
            {filteredTasks.map((task) => (
              <li key={task.id} className="task-item">
                <div className="task-content">
                  <button
                    onClick={() => toggleTask(task.id)}
                    className={`checkbox ${task.completed ? "checked" : ""}`}
                  >
                    {task.completed && "✓"}
                  </button>
                  <span
                    className={`task-text ${task.completed ? "completed" : ""}`}
                  >
                    {task.text}
                  </span>
                </div>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="delete-button"
                  aria-label="Delete task"
                >
                  🗑️
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;