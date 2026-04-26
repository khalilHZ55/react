import { DataTable } from "./components/DataTable";
import type { Columna } from "./types/DataTableTypes";
import { calcularDiferenciaDias } from "./utils/dateUtils";
import "./App.css";
import { useMemo, useState } from "react";

interface Estudiante {
  id: string;
  nombre: string;
  email: string;
}

const estudiantes: Estudiante[] = [
  { id: "1", nombre: "Ana", email: "ana@email.com" },
  { id: "2", nombre: "Luis", email: "luis@email.com" }
];

const columnas: Columna<Estudiante>[] = [
  { key: "id", titulo: "ID" },
  { key: "nombre", titulo: "Nombre" },
  { key: "email", titulo: "Email" }
];

function App() {
  const [fechaInicio, setFechaInicio] = useState("2024-01-01");
  const [fechaFin, setFechaFin] = useState("2024-01-10");

  const dias = useMemo(() => {
    const d1 = new Date(fechaInicio);
    const d2 = new Date(fechaFin);

    if (Number.isNaN(d1.getTime()) || Number.isNaN(d2.getTime())) {
      return null;
    }

    return calcularDiferenciaDias(d1, d2);
  }, [fechaInicio, fechaFin]);

  return (
    <div className="page">
      <div className="card">
        <div className="header">
          <div>
            <h1 className="title">Tabla de estudiantes</h1>
            <p className="muted">
              Diferencia de días: {dias === null ? "—" : dias}
            </p>
          </div>
        </div>

        <div className="dateBox" role="group" aria-label="Calculadora de diferencia de días">
          <label className="field">
            <span className="label">Fecha inicio</span>
            <input
              className="input"
              type="date"
              value={fechaInicio}
              onChange={(e) => setFechaInicio(e.target.value)}
            />
          </label>

          <label className="field">
            <span className="label">Fecha fin</span>
            <input
              className="input"
              type="date"
              value={fechaFin}
              onChange={(e) => setFechaFin(e.target.value)}
            />
          </label>
        </div>

        <DataTable datos={estudiantes} columnas={columnas} />
      </div>
    </div>
  );
}

export default App;