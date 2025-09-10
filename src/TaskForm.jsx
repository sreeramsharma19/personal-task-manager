import React, { useState } from 'react'
import axios from 'axios';


function TaskForm({addTask}) {
  const [title,setTitle] = useState ("");
  const [description,setDescription] = useState ("");
  const [deadline,setDeadline] = useState ("");

  const handleSubmit=(e)=>{
     e.preventDefault();
     if (!title) return;
     addTask({title,description,deadline,completed:false});
     setTitle("");
     setDescription("");
     setDeadline("");
  }
  return (
    <form onSubmit={handleSubmit} >
    <input type="text"placeholder='Task Title' value={title} onChange={e => setTitle(e.target.value)} />
    <input type="text"placeholder='Description' value={description} onChange={e => setDescription(e.target.value)} />
    <input type="date" value={deadline} onChange={e => setDeadline(e.target.value)} />
    <button type="submit">Add Task</button>
    </form>
  )
}

export default TaskForm