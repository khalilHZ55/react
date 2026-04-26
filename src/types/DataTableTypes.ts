export interface Columna<T> {

  key: keyof T;

  titulo: string;

}

export interface DataTableProps<T> {

  datos: T[];

  columnas: Columna<T>[];

}