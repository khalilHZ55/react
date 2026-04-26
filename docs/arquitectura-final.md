# Arquitectura final — Fase 4 (React + TypeScript)

## Objetivo

Este proyecto aplica TypeScript en modo estricto dentro de un entorno moderno (React + Vite) para reducir errores en tiempo de ejecución (runtime) y mejorar la mantenibilidad mediante contratos de tipos verificables en compilación.

## Genéricos: componentes reutilizables y seguros

Se implementa una tabla genérica `DataTable<T>` que no depende de una entidad concreta. En lugar de recibir “cualquier cosa”, se parametriza el tipo:

- `datos: T[]`
- `columnas: { key: keyof T; titulo: string }[]`

Esto fuerza que las columnas solo puedan referenciar claves reales de `T`, evitando errores típicos como escribir mal una propiedad (por ejemplo `emial` en lugar de `email`) que en JavaScript solo fallarían en runtime.

## Utility types: estados válidos para edición

Para modelar una edición parcial de una fila, el estado de edición usa:

- `Partial<T>`: representa un objeto que puede contener solo algunas propiedades de `T`.

Esto encaja con el comportamiento real de un formulario (el usuario puede no haber rellenado todo todavía) y evita tener que inventar valores “vacíos” que podrían ser inválidos.

## Uniones discriminadas y `never`: control exhaustivo de estados

En el repositorio `typescript` (módulo 2) se modela `EstadoMatricula` como una unión discriminada. El patrón se basa en:

- Un discriminante literal (`tipo`)
- Un `switch` sobre `tipo`
- Un `default` con asignación a `never` para comprobación exhaustiva

La ventaja arquitectónica es que si se añade un nuevo estado a la unión, TypeScript obliga a actualizar todas las funciones que consumen ese estado (evita “estados no manejados” en runtime).

## Librerías externas con tipos estrictos

Se integra `date-fns` para el cálculo de diferencias entre fechas. La función utilitaria:

- recibe `Date` estrictos
- devuelve `number`

Al estar tipada, evita pasar accidentalmente strings u otros tipos no válidos.

## Verificación final (entregable)

El proyecto está preparado para verificar tipado sin emitir build con:

- `npx tsc --noEmit`

Lo anterior valida que los contratos de tipos (genéricos, props, utility types y utilidades) son consistentes en todo el proyecto sin depender de ejecución.

