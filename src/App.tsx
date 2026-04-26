import { DataTable } from "./components/DataTable";
import type { Columna } from "./types/DataTableTypes";
import { calcularDiferenciaDias } from "./utils/dateUtils";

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
  return (
    <div>
      <h1>Tabla de estudiantes</h1>

      <DataTable
        datos={estudiantes}
        columnas={columnas}
      />

    </div>
  );
}

const dias = calcularDiferenciaDias(new Date("2024-01-01"), new Date("2024-01-10"));

<p>Diferencia de días: {dias}</p>

export default App;