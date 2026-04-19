
import { useState } from "react";

function SmartTodo() {
  const [taskInput, setTaskInput] = useState("");
  const [tasks, setTasks] = useState([]);

  const getErrorMessage = () => {
    if (taskInput === "") {
      return "Input is empty ";
    }
    if (taskInput.length < 3) {
      return "Task must be at least 3 characters";
    }
    return "";
  };

  const errorMessage = getErrorMessage();
  const isValid = taskInput.length >= 3;

  const addTask = () => {
    if (!isValid) return;
    setTasks([...tasks, taskInput]);
    setTaskInput("");
  };

  const deleteTask = (indexToDelete) => {
    const updatedTasks = tasks.filter((_, index) => index !== indexToDelete);
    setTasks(updatedTasks);
  };

  return (
    <div>
      <h2>To-Do List</h2>
      
      <input
        type="text"
        value={taskInput}
        onChange={(e) => setTaskInput(e.target.value)}
        placeholder="Write a task"
      />
      
      <button onClick={addTask} disabled={!isValid}>
        Add Task
      </button>
      {errorMessage && (
        <p style={{ color: "red" }}>
          {errorMessage}
        </p>
      )}

      <p>Total tasks: {tasks.length}</p>
      
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            {task}
            <br />   
            <button onClick={() => deleteTask(index)}>Delete</button>
          </li>
        ))}
      </ul>   
    </div>
  );
}

export default SmartTodo;