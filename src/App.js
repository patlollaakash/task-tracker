import { useState } from "react";
import "./App.css";

function App() {
  const [taskInput, setTaskInput] = useState("");
  const [taskList, setTaskList] = useState([]);
  const [error, setError] = useState("");

  const handleAddTask = () => {
    if (!taskInput.trim()) {
      setError("Task cannot be empty");
      return;
    };


    const newTask = {
      id: Date.now(),
      title: taskInput.trim(),
      completed: false,
    };

    setTaskList([...taskList, newTask]);
    setTaskInput("");
    setError("");
  };

  const handleToggleTask = (taskId) => {
    const updatedTasks = taskList.map((task) =>
      task.id === taskId
        ? { ...task, completed: !task.completed }
        : task
    );

    setTaskList(updatedTasks);
  };

  return (
    <div className="container">
      <h2 className="title">Task Tracker</h2>

      <div className="input-box">
        <input
          type="text"
          value={taskInput}
          placeholder="Enter a task"
          onChange={(e) => setTaskInput(e.target.value)}
        />
        <button onClick={handleAddTask}>Add Task</button>
      </div>

      {error && <p className="error">{error}</p>}
      <ul className="task-list">
        {taskList.map((task) => (
          <li
            key={task.id}
            className={`task-item ${task.completed ? "completed" : ""
              }`}
          >
            <span>{task.title}</span>
            <button onClick={() => handleToggleTask(task.id)} className={`${task.completed ? "Completed" : "Pending"}`}>
              {task.completed ? "Completed" : "Pending"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
