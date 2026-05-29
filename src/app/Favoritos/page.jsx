"use client"

import DatosEstaticos from "@/components/DatosEstatitcos"
import { useCursosFavoritos } from "@/stores/CursoStore"

 

export default function Favoritos() {
 const favoritos =  useCursosFavoritos((estado) => estado.favoritos)
    const eliminarFav =  useCursosFavoritos(state => state.eliminarFav)


  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Favoritos ({favoritos.length})</h1>

      {favoritos.length === 0 ? (
        <p className="text-gray-500">No hay favoritos</p>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {favoritos.map(p => (
            <div key={p.id} className="border p-3 rounded bg-white">
             <DatosEstaticos/>
             
              <button onClick={() => eliminarFav(p.id)} className="mt-2 w-full bg-gray-500 text-white p-1 rounded text-sm">
                eliminar 
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}