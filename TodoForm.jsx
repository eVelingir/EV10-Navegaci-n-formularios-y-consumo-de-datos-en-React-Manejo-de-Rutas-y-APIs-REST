import React, { useState } from 'react'

export default function TodoForm({ onCreate }){
  const [title, setTitle] = useState('')
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e){
    e.preventDefault()
    setError(null)
    if (!title.trim()) return setError('El título es obligatorio')
    if (title.trim().length < 3) return setError('Mínimo 3 caracteres')

    setSubmitting(true)
    try{
      await onCreate({ title: title.trim() })
      setTitle('')
    }catch(err){
      setError(err.message)
    }finally{
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Nueva tarea..."
        aria-label="titulo"
      />
      <button type="submit" disabled={submitting}>{submitting ? 'Creando...' : 'Agregar'}</button>
      {error && <p className="error">{error}</p>}
    </form>
  )
}
