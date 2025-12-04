import React from 'react'

export default function TodoItem({ todo, onDelete, onToggle }){
  return (
    <li className={`todo-item ${todo.completed ? 'done' : ''}`}>
      <label>
        <input type="checkbox" checked={!!todo.completed} onChange={()=>onToggle(todo.id)} />
        <span>{todo.title}</span>
      </label>
      <div>
        <button onClick={()=>onDelete(todo.id)}>Eliminar</button>
        <button disabled title="Editar (por implementar)">Editar</button>
      </div>
    </li>
  )
}
