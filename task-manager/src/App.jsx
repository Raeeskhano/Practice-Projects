import React, { useEffect, useState } from "react";
import "./App.css";

const App = () => {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [editingid, setEditingid] = useState(null);

  function handleClick(e) {
    e.preventDefault();

    if (task.trim() === "") return;

    // ADD
    if (editingid === null) {
      setTasks([
        ...tasks,
        {
          id: Date.now(),
          text: task.trim(),
          completed: false,
        },
      ]);
    }

    // UPDATE
    else {
      const updatedTasks = tasks.map((item) => {
        if (item.id === editingid) {
          return {
            ...item,
            text: task.trim(),
          };
        }

        return item;
      });

      setTasks(updatedTasks);
      setEditingid(null);
    }

    setTask("");
  }

  function handleDeleteClick(id) {
    const remainingTasks = tasks.filter((i) => i.id != id);
    setTasks(remainingTasks);
  }

  function handleUpdate(id) {
    const selectedTask = tasks.find((task) => task.id === id);
    if (!selectedTask) return;

    setTask(selectedTask.text);
    setEditingid(selectedTask.id);
  }

  function handleComplete(id) {
    const completedTask = tasks.map((task) => {
      if (task.id === id) {
        return {
          ...task,
          completed: !task.completed,
        };
      }
      console.log(task);
      return task;
    });

    setTasks(completedTask);
  }

  // useEffect(() => {
  //   const savedTasks = localStorage.getItem("tasks");

  //   if (savedTasks) {
  //     setTasks(JSON.parse(savedTasks));
  //   }
  // }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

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
        <input type="submit" value={editingid == null ? "ADD" : "Update"} />
      </form>

      {/* task list */}

      <div>
        {tasks.map((i, index) => (
          <div key={i.id} className="tasklist">
            <div className="singletask">
              <input
                type="checkbox"
                checked={i.completed}
                onChange={() => handleComplete(i.id)}
              />
              <p>{i.text}</p>
            </div>
            <div className="btns">
              <button type="button" onClick={() => handleDeleteClick(i.id)}>
                ❌
              </button>
              <button type="button" onClick={() => handleUpdate(i.id)}>
                ✏️
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default App;
