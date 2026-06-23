import { useState } from "react"
export default function MostrarOcultar(){
    const [mostrar,setMostrar] = useState(false)
    return(
    <>
    <button onClick={()=>setMostrar(!mostrar)}>{mostrar?"ocultar":"mostrar"} </button>
    {mostrar && <p>React es una biblioteca para crear Interfaces</p>}

    </>
    )
}