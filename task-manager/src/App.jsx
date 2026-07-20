import React, { useState } from "react";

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
  console.log(task);
  return (
    <section>
      <h1>Task Manager 🧰</h1>

      {/* add task */}

      <form onSubmit={handleClick}>
        <input
          type="text"
          placeholder="Type your tasks here..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <input type="submit" value="ADD" />
      </form>

      {/* task list */}

      <div>
        {tasks.map((i, index) => (
          <p key={i.id}>{i.text}</p>
        ))}
      </div>
    </section>
  );
};

export default App;
