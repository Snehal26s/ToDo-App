import React from "react";

function TodoItem({ task, deleteTask, toggleComplete }) {

  return (
    <li className="todo-item">

      <div className="task">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleComplete(task.id)}
        />

        <span>{task.text}</span>
      </div>

      <button className="delete" onClick={() => deleteTask(task.id)}>
        Delete
      </button>

    </li>
  );
}

export default TodoItem;