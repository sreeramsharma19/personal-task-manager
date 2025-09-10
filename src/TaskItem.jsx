import { useState } from "react";
import axios from "axios";

function TaskItem({ task, updateTask, deleteTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [editedDesc, setEditedDesc] = useState(task.description);
  const [editedDeadline, setEditedDeadline] = useState(task.deadline);

  const toggleComplete = () =>
    updateTask(task.id, { ...task, completed: !task.completed });

  const handleSave = () => {
    updateTask(task.id, {
      ...task,
      title: editedTitle,
      description: editedDesc,
      deadline: editedDeadline,
    });
    setIsEditing(false);
  };

  return (
    // Added className for styling
    <div className={`task-item ${isEditing ? 'task-item-editing' : ''}`}> 
      {isEditing ? (
        <>
          <input
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
          />
          <input
            type="text"
            value={editedDesc}
            onChange={(e) => setEditedDesc(e.target.value)}
          />
          <input
            type="date"
            value={editedDeadline}
            onChange={(e) => setEditedDeadline(e.target.value)}
          />
          <div className="task-item-actions"> {/* Group buttons */}
            <button onClick={handleSave} className="button-save">Save</button>
            <button onClick={() => setIsEditing(false)} className="button-cancel">Cancel</button>
          </div>
        </>
      ) : (
        <>
          <h3 style={{ textDecoration: task.completed ? "line-through" : "" }}>
            {task.title}
          </h3>
          <p>{task.description}</p>
          <p className="deadline">Deadline: {task.deadline}</p> {/* Added className */}
          <div className="task-item-actions"> {/* Group buttons */}
            <button onClick={toggleComplete} className={task.completed ? "button-undo" : "button-complete"}>
              {task.completed ? "Undo" : "Complete"}
            </button>
            <button onClick={() => deleteTask(task.id)} className="button-delete">
              Delete
            </button>
            <button onClick={() => setIsEditing(true)} className="button-edit">
              Edit
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default TaskItem;

