import { useState } from "react";
import type { DataTableProps } from "../types/DataTableTypes";


export function DataTable<T>({ datos, columnas }: DataTableProps<T>) {
  const [filaEditando, setFilaEditando] = useState<Partial<T> | null>(null);
  const entries = filaEditando ? (Object.entries(filaEditando) as Array<[string, unknown]>) : [];
  return (
    <>
      <table className="table">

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

              <td className="actions">

                <button className="btn" onClick={() => setFilaEditando(fila)}>
                  Editar
                </button>

              </td>
            </tr>
          ))}
        </tbody>

      </table>
      {filaEditando && (

        <div className="editPanel" role="region" aria-label="Detalles de la fila seleccionada">
          <div className="editPanelHeader">
            <div className="editPanelTitle">Fila seleccionada</div>
            <button className="btn btnSmall" onClick={() => setFilaEditando(null)}>
              Cerrar
            </button>
          </div>

          {entries.length === 0 ? (
            <div className="editEmpty">No hay campos para mostrar.</div>
          ) : (
            <dl className="editGrid">
              {entries.map(([key, value]) => (
                <div className="editRow" key={key}>
                  <dt className="editKey">{key}</dt>
                  <dd className="editValue">
                    {typeof value === "string" || typeof value === "number" || typeof value === "boolean"
                      ? String(value)
                      : value instanceof Date
                        ? value.toISOString()
                        : value === null
                          ? "null"
                          : JSON.stringify(value)}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>

      )}


      </>

    );
        
    
    

}