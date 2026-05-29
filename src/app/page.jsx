'use client'

 
import CourseCard from "@/components/CourseCard";
import Formulario from "@/components/Formulario";
import listaCursos from "@/data/cursos";

import { useState } from "react";

export default function Home() {
const [cursos, setCursos] =  useState(listaCursos)


  return (
    <div className="p-23">
       {cursos.map(c =>(
        <CourseCard  key={c.id} curso={c} /> 
       )
       )}
       <Formulario className="" />
    
      
    </div>
  );
}
