import { useCursosFavoritos } from "@/stores/CursoStore"

export default function Botones({curso}){

    const agregarFav =  useCursosFavoritos((estado) => estado.agregarFav)
    const eliminarFav =  useCursosFavoritos(state => state.eliminarFav)

    return(
       <div className="flex gap-2">
        <button
          onClick={() => agregarFav(curso)}
          className="flex-1 bg-yellow-400 text-black py-2 rounded hover:bg-yellow-500 font-semibold text-sm"
        >
          ⭐ Añadir
        </button>
        <button
          onClick={() => eliminarFav}
          className="flex-1 bg-red-500 text-white py-2 rounded hover:bg-red-600 font-semibold text-sm"
        >
          🗑️ Eliminar
        </button>
      </div>
    )
}