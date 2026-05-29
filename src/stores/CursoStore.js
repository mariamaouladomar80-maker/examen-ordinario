'use client'

 
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

 
export const useCursosFavoritos = create(
  persist(
    (set) => ({
     
      favoritos: [],

      // Ahora vamos a añadir un favorito (sin duplicados)
      agregarFav: (curso) => set((estado) => {
        const existe = estado.favoritos.find((f) => f.id === curso.id)
        if (existe) return { favoritos: estado.favoritos }
        return { favoritos: [...estado.favoritos, curso  ] }
      }),

      
      eliminarFav: (id) => set((estado) => ({
        favoritos: estado.favoritos.filter((f) => f.id !== id),
      })),
 
    }),
    {
      // Nombre en localStorage
      name: 'favoritos-storage',
    }
  )
)