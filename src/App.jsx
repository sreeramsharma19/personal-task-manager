import TaskList from './TaskList'
import TaskForm from './TaskForm'
import './App.css'
import { useEffect, useState } from 'react'
import axios from 'axios'; 

function App() {
  const [tasks, setTasks] = useState([]);

  // Fetch tasks on load
  useEffect(() => {
    axios.get("http://localhost:5000/tasks")
      .then(res => setTasks(res.data))
      .catch(err => console.error(err));
  }, []);

  // Add new task
  const addTask = (task) => {
  axios.post("http://localhost:5000/tasks", task)
    .then(res => setTasks([...tasks, res.data]))
    .catch(err => console.error(err));
};
  // update task
  const updateTask = (id, updatedTask) => {
    axios.put(`http://localhost:5000/tasks/${id}`, updatedTask)
      .then(res => {
        setTasks(tasks.map(t => (t.id === id ? res.data : t)));
      });
  };
  // delete task
  const deleteTask = (id) => {
    axios.delete(`http://localhost:5000/tasks/${id}`)
      .then(() => setTasks(tasks.filter(t => t.id !== id)));
  };
  return (
    // Changed div to have a className for styling
    <div className="app-container"> 
      <h1>📌 Personal Task Manager</h1>
      <TaskForm addTask={addTask} />
      <TaskList tasks={tasks} updateTask={updateTask} deleteTask={deleteTask} />
    </div>
  );
}

export default App
