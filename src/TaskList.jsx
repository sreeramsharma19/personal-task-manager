import React from 'react'
import TaskItem from "./TaskItem";

function TaskList({tasks,updateTask,deleteTask}) {

  return (
    <div>
      {tasks.length === 0? <p>No Tasks Yet</p>:
      tasks.map(task =>(
         <TaskItem key={task.id} task={task} updateTask={updateTask} deleteTask={deleteTask} />
      ))
      }
    </div>
  )
}

export default TaskList