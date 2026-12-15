
import { useEffect, useState } from "react";
import "./App.css";

const API = "/api";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

useEffect(() => {
  const controller = new AbortController();

  async function loadTasks() {
    try {
      const response = await fetch(`${API}/tasks`, {
        signal: controller.signal
      });

      if (!response.ok) {
        throw new Error("Failed to fetch tasks");
      }

      const data = await response.json();

      if (!controller.signal.aborted) {
        setTasks(data);
        setError("");
      }
    } catch (err) {
      if (err.name !== "AbortError" && !controller.signal.aborted) {
        setError(err.message);
      }
    }
  }

  loadTasks();

  return () => controller.abort();
}, []);

  async function addTask(e) {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      const response = await fetch(`${API}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description })
      });

      if (!response.ok) throw new Error("Failed to add task");

      setTitle("");
      setDescription("");
      fetchTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  async function toggleTask(task) {
    try {
      const response = await fetch(`${API}/tasks/${task.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...task,
          completed: !task.completed
        })
      });

      if (!response.ok) throw new Error("Failed to update task");

      fetchTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteTask(id) {
    try {
      const response = await fetch(`${API}/tasks/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) throw new Error("Failed to delete task");

      fetchTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="container">
      <h1>My Task Manager</h1>
      <p className="subtitle">End-to-End AWS 3-Tier Application</p>

      <form onSubmit={addTask}>
        <input
          placeholder="Enter task title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />

        <input
          placeholder="Enter description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />

        <button type="submit">Add Task</button>
      </form>

      {error && <p className="error">{error}</p>}

      <h2>My Tasks ({tasks.length})</h2>

      {tasks.map(task => (
        <div className="task" key={task.id}>
          <div>
            <h3 className={task.completed ? "done" : ""}>
              {task.title}
            </h3>
            <p>{task.description}</p>
            <small>
              {task.completed ? "Completed" : "Pending"}
            </small>
          </div>

          <div className="actions">
            <button onClick={() => toggleTask(task)}>
              {task.completed ? "Undo" : "Complete"}
            </button>

            <button
              className="delete"
              onClick={() => deleteTask(task.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </main>
  );
}

export default App;
