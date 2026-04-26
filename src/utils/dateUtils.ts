import { differenceInDays } from "date-fns";

export function calcularDiferenciaDias(fecha1: Date, fecha2: Date): number {
  return Math.abs(differenceInDays(fecha1, fecha2));
}