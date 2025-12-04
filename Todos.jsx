import React, { useEffect, useState } from 'react'
import { fetchTodos, createTodo, deleteTodo, toggleTodo } from '../api'
import TodoForm from '../components/TodoForm'
import TodoList from '../components/TodoList'

export default function Todos(){
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(()=>{
    async function load(){
      setLoading(true)
      setError(null)
      try{
        const data = await fetchTodos()
        setTodos(data)
      }catch(err){
        setError(err.message)
      }finally{
        setLoading(false)
      }
    }
    load()
  },[])

  async function handleCreate(values){
    setError(null)
    try{
      const created = await createTodo({ title: values.title, completed: false, userId: 1 })
      setTodos(prev => [created, ...prev])
      console.log('Formulario enviado:', values)
    }catch(err){
      setError(err.message)
    }
  }

  async function handleDelete(id){
    setError(null)
    try{
      await deleteTodo(id)
      setTodos(prev => prev.filter(t => t.id !== id))
    }catch(err){
      setError(err.message)
    }
  }

  async function handleToggle(id){
    setError(null)
    try{
      const item = todos.find(t => t.id === id)
      const updated = await toggleTodo(id, !item.completed)
      setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: updated.completed ?? !t.completed } : t))
    }catch(err){
      setError(err.message)
    }
  }

  return (
    <div>
      <h2>Todos</h2>

      <TodoForm onCreate={handleCreate} />

      {loading && <p> Cargando todos... </p>}
      {error && <p className="error">Error: {error}</p>}

      <TodoList todos={todos} onDelete={handleDelete} onToggle={handleToggle} />

      <section>
        <h3>Reto (placeholders)</h3>
        <p>Editar tareas y filtros: por implementar.</p>
      </section>
    </div>
  )
}
