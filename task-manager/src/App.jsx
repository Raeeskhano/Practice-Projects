import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  function handleClick(e) {
    e.preventDefault();
    if (task.trim() == "") return;
    setTasks([
      ...tasks,
      { id: Date.now(), text: task.trim(), completed: false },
    ]);
    setTask("");
  }

  function handleDeleteClick(id) {
    const remainingTasks = tasks.filter((i) => i.id != id);
    setTasks(remainingTasks);
  }

  return (
    <section>
      <h1>Task Manager 🧰</h1>

      {/* add task */}

      <form onSubmit={handleClick} className="task">
        <input
          type="text"
          placeholder="Type your tasks here..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="taskfield"
        />
        <input type="submit" value="ADD" />
      </form>

      {/* task list */}

      <div>
        {tasks.map((i, index) => (
          <div key={i.id} className="tasklist">
            <div className="singletask">
              <input type="checkbox" />
              <p>{i.text}</p>
            </div>
            <div className="btns">
              <button>✏️</button>
              <button onClick={() => handleDeleteClick(i.id)}>❌</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default App;
