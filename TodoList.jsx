import React from 'react'
import TodoItem from './TodoItem'

export default function TodoList({ todos = [], onDelete, onToggle }){
  if (!todos.length) return <p>No hay tareas.</p>
  return (
    <ul className="todo-list">
      {todos.map(t => (
        <TodoItem key={t.id} todo={t} onDelete={onDelete} onToggle={onToggle} />
      ))}
    </ul>
  )
}
