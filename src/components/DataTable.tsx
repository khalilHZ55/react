import { useState } from "react";
import type { DataTableProps } from "../types/DataTableTypes";


export function DataTable<T>({ datos, columnas }: DataTableProps<T>) {
    const [filaEditando, setFilaEditando] = useState<Partial<T> | null>(null);
  return (
    <>
    <table border={1}>

      <thead>

        <tr>

          {columnas.map((columna) => (

            <th key={String(columna.key)}>

              {columna.titulo}

            </th>

          ))}

        </tr>

      </thead>

      <tbody>

        {datos.map((fila, index) => (

         <tr key={index}>

      {columnas.map((columna) => (

        <td key={String(columna.key)}>

          {String(fila[columna.key])}

        </td>

      ))}

            <td>

            <button
           onClick={() => setFilaEditando(fila)}
            >
              Editar
            </button>

            </td>
        </tr>
        ))}
        </tbody>

     </table>
        {filaEditando && (

  <pre>

    {JSON.stringify(filaEditando, null, 2)}

  </pre>

)}


      </>

    );
        
    
    

}