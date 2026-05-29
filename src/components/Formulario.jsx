"use client"

import { useState } from "react"
import { supabase } from "@/utils/supabase/client"

export default function Formulario({ onGuardado }) {
  const [nombre, setNombre] = useState("")
  const [modalidad, setModalidad] = useState("")
  

  const guardar = async (e) => {
    e.preventDefault()

    const { data, error } = await supabase
      .from("cursos")
      .insert({
        nombre: nombre,
         modalidad: modalidad   ,
        
      })
      .select()

    if (error) {
      alert("Error: " + error.message)
      return
    }

    onGuardado(data[0])
    setNombre("")
    setModalidad("")
    
  }

  return (
    <div className="p-10">
         <form onSubmit={guardar} className="bg-gray-100 p-23 rounded mb-6 space-y-3">
      <h2 className="font-bold">Nuevo Curso</h2>
      
      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        className=" text-black w-full border p-2 rounded"
        required
      />
      
      <input
        type="number"
        step="0.01"
        placeholder="Precio"
        value={modalidad}
        onChange={(e) => setModalidad(e.target.value)}
        className=" text-black w-full border p-2 rounded"
        required
      />
      
      <button className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
        Guardar
      </button>
    </form>
    </div>
  )
}