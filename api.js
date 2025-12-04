const BASE = 'https://jsonplaceholder.typicode.com'

export async function fetchTodos() {
  const res = await fetch(`${BASE}/todos?_limit=10`)
  if (!res.ok) throw new Error('Error al obtener todos')
  return res.json()
}

export async function createTodo(data) {
  const res = await fetch(`${BASE}/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  if (!res.ok) throw new Error('Error al crear todo')
  return res.json()
}

export async function deleteTodo(id) {
  const res = await fetch(`${BASE}/todos/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Error al eliminar')
  return true
}

export async function toggleTodo(id, completed) {
  const res = await fetch(`${BASE}/todos/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed })
  })
  if (!res.ok) throw new Error('Error al actualizar')
  return res.json()
}
