import React from 'react'

export default function Registro(){
  return (
    <div>
      <h2>Registro</h2>
      <p>Formulario de registro (ejemplo estático).</p>
      <form onSubmit={(e)=>{e.preventDefault(); alert('Registro simulado')}}>
        <label>
          Nombre:
          <input name="name" required />
        </label>
        <button type="submit">Enviar</button>
      </form>
    </div>
  )
}
