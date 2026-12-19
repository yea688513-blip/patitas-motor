# Patitas v1.0 — Motor Clínico Veterinario

## 1. Descripción general

**Patitas** es un proyecto académico desarrollado en Node.js para el programa de formación de Riwi. Modela el motor interno de una clínica veterinaria utilizando estructuras de datos propias (nodos, listas enlazadas simples, colas FIFO, pilas LIFO) y algoritmos iterativos y recursivos sin depender de librerías externas.

## 2. Objetivo del proyecto

Integrar los 12 MiniRetos del módulo de estructuras de datos y algoritmos en un sistema unificado (`Patitas v1.0`) capaz de:

- Almacenar historiales clínicos en listas enlazadas propias.
- Gestionar una sala de espera con prioridad de urgencias y turnos FIFO.
- Permitir operaciones reversibles (`deshacer` y `rehacer`) sobre los historiales mediante pilas LIFO.
- Administrar un catálogo jerárquico de servicios veterinarios mediante recursividad.
- Validar la integridad de todas las estructuras mediante pruebas automatizadas y demostración integral.

## 3. Estructura de archivos

```text
patitas-motor/
├── demo.js                                      # Demostración integral de 5 secciones (v1.0)
├── README.MD                                    # Documentación general del proyecto
├── bitacora.md                                  # Bitácora técnica de los 12 MiniRetos
├── MATRIZ_CUMPLIMIENTO_RIWI.md                  # Matriz detallada requisito por requisito
├── REPORTE_FINAL_PATITAS.md                     # Reporte de auditoría y lanzamiento
├── documentacion/
│   └── GUIA_PARA_CHATGPT_VACACIONES.md          # Guía de transferencia y estudio en vacaciones
├── src/
│   ├── estructuras/
│   │   ├── Nodo.js                              # Nodo simple (dato, siguiente)
│   │   ├── ListaEnlazada.js                     # Lista enlazada iterativa y recursiva
│   │   ├── Cola.js                              # Cola FIFO basada en nodos (frente, final)
│   │   └── Pila.js                              # Pila LIFO para historial de acciones
│   ├── dominio/
│   │   ├── RegistroClinico.js                   # Historiales independientes por mascota
│   │   ├── Recepcion.js                         # Dos colas (urgencias y generales)
│   │   ├── Editor.js                            # Controlador de deshacer y rehacer
│   │   └── Catalogo.js                          # Catálogo anidado recursivo y facturación
│   ├── reporte.js                               # Reporte de historiales y vacunación (v0.1)
│   ├── simulacion.js                            # Simulación de recepción y atención (v0.2)
│   └── plantilla.txt                            # Plantilla original del ejercicio de eliminación
└── pruebas/
    ├── nodos.js                                 # Prueba manual de nodos (MR1)
    ├── lista.js                                 # Pruebas de inserción y recorrido (MR2)
    ├── Cola.js                                  # Prueba básica de cola (MR5)
    ├── recepcion.js                             # Prueba básica de recepción (MR6)
    ├── editor.js                                # Prueba de 8 pasos de Editor (MR7)
    ├── pruebasAutomatizadas.js                  # Suite automatizada de integración
    ├── benchmarks.js                            # Mediciones reproducibles de 100.000 elementos
    └── todo.js                                  # Batería integral de 15 verificaciones OK/FALLA (v1.0)
```

## 4. Tecnologías utilizadas

- **Entorno:** Node.js (CommonJS, módulos nativos `node:assert/strict`).
- **Lenguaje:** JavaScript (ES6+: clases, métodos, callbacks, recursividad).
- **Control de versiones:** Git.
- **Dependencias externas:** Ninguna.

## 5. Estructuras de datos

- **`Nodo`:** Unidad básica con `dato` y referencia `siguiente` inicializada en `null`.
- **`ListaEnlazada`:** Mantiene referencias `cabeza`, `cola` y contador `tamaño`/`tamano`. Soporta inserciones en $O(1)$, búsqueda, inserción intermedia, eliminación por condición y métodos recursivos.
- **`Cola`:** Implementada directamente con `Nodo` (`frente`, `final`, `cantidad`) cumpliendo principio **FIFO** en $O(1)$ real.
- **`Pila`:** Estructura **LIFO** (`elementos`) con `apilar`, `desapilar` y `verTope` en $O(1)$.
- **Árbol de categorías (`Catalogo`):** Objetos jerárquicos con `nombre`, `servicios` y `subcategorias` recorridos recursivamente.

## 6. Funcionalidades disponibles

1. Enlace manual y recorrido de atenciones clínicas (`Nodo`).
2. Historiales clínicos independientes por mascota sobre listas enlazadas (`RegistroClinico` y `src/reporte.js`).
3. Búsqueda de servicios/atenciones, inserción después de nodo y eliminación segura (`ListaEnlazada`).
4. Cola de espera de turnos basada en nodos (`Cola`) y atención prioritaria de urgencias (`Recepcion`).
5. Corrección de errores mediante `deshacer()` y `rehacer()` (`Editor`).
6. Simulación cronológica completa de 7 mascotas con cálculo de esperas promedio (`src/simulacion.js`).
7. Catálogo recursivo: conteo, listado, profundidad, búsqueda, ruta jerárquica, filtro por rango y paquete con descuento único del 10 % (`Catalogo`).
8. Operaciones recursivas sobre historiales: `tamanoRecursivo`, `costoTotalRecursivo`, `buscarRecursivo`, `imprimirAlReves`.

## 7. Requisitos de ejecución

- Node.js v18 o superior instalado en el sistema (pruebas de esta revisión realizadas en Node.js v22.16.0).
- Ejecutar los comandos desde la raíz del repositorio (`patitas-motor`).

## 8. Comandos para ejecutar

- **Demostración integral v1.0:**
  ```bash
  node demo.js
  ```
- **Simulación de recepción y atención (Minireto 6 y 8):**
  ```bash
  node src/simulacion.js
  ```
- **Reporte clínico v0.1 (Minireto 4):**
  ```bash
  node src/reporte.js
  ```

## 9. Instrucciones para las pruebas

- **Batería integral de pruebas v1.0 (15 verificaciones):**
  ```bash
  node pruebas/todo.js
  ```
- **Pruebas individuales de cada módulo:**
  ```bash
  node pruebas/nodos.js
  node pruebas/lista.js
  node pruebas/Cola.js
  node pruebas/recepcion.js
  node pruebas/editor.js
  node pruebas/pruebasAutomatizadas.js
  ```
- **Benchmarks de rendimiento (100.000 turnos/nodos):**
  ```bash
  node pruebas/benchmarks.js
  ```

## 10. Ejemplos de resultados

- `node src/reporte.js`:
  - Lola: 3 atenciones, costo acumulado `$275000`, última vacunación `02/02 - Vacunación anual`.
  - Toby: 3 atenciones, costo acumulado `$265000`, última vacunación `05/04 - Vacunación anual`.
  - Mía: 2 atenciones, costo acumulado `$280000`, última vacunación `sin registro`.
  - Los tres historiales contienen las 8 atenciones originales; la prueba integral compara fecha, motivo, veterinario y costo de cada atención.
- `node src/simulacion.js`:
  - Orden real de atención: `Toby` (08:00, espera 0 min) → `Luna` (08:20, espera 10 min) → `Kira` (08:40, espera 15 min) → `Rocky` (09:00, espera 0 min) → `Max` (09:20, espera 75 min) → `Simón` (09:40, espera 80 min) → `Nala` (10:00, espera 80 min).
  - Espera promedio urgencias: `8.33 min`. Espera promedio generales: `58.75 min`.
- `node demo.js` (Sección 5 — Facturación):
  - Paquete completo bruto: `$780000`. Con descuento único del 10 %: `$702000`.
- `node pruebas/todo.js`:
  - `Total: 15 | OK: 15 | FALLA: 0` (Node.js v22.16.0, revisión del 18/12/2026).
- `node pruebas/benchmarks.js`:
  - Ejemplo medido el 18/12/2026 con Node.js v22.16.0: cola con nodos (100.000 turnos): `28.36 ms` frente a arreglo `push`/`shift`: `811.58 ms`.
  - Lista de 100.000 nodos: recorrido iterativo `1.81 ms`; recursividad: `RangeError: Maximum call stack size exceeded` (capturado por el benchmark).
  - Estos tiempos dependen del equipo, la versión de Node y la carga; vuelve a ejecutar el benchmark para obtener tus mediciones.

## 11. Tabla de complejidades

| Estructura / Módulo | Operación | Complejidad Temporal | Complejidad Espacial Auxiliar |
| :--- | :--- | :---: | :---: |
| `ListaEnlazada` | `agregarAlInicio` / `agregarAlFinal` | $O(1)$ | $O(1)$ |
| `ListaEnlazada` | `obtenerTamano` / `estaVacia` | $O(1)$ | $O(1)$ |
| `ListaEnlazada` | `buscar` / `recorrer` / `insertarDespuesDe` | $O(n)$ | $O(1)$ |
| `ListaEnlazada` | `eliminar` (incluso cola) | $O(n)$ | $O(1)$ |
| `ListaEnlazada` | `tamanoRecursivo` / `costoTotalRecursivo` / `imprimirAlReves` | $O(n)$ | $O(n)$ (pila de llamadas) |
| `Cola` (nodos) | `encolar` / `desencolar` / `verFrente` / `tamano` | $O(1)$ | $O(1)$ |
| `Recepcion` | `registrarLlegada` / `llamarSiguiente` / `tamano` | $O(1)$ | $O(1)$ |
| `Pila` | `apilar` / `desapilar` / `verTope` / `tamano` | $O(1)$ | $O(1)$ |
| `Editor` | `agregar` / `deshacer` / `rehacer` | $O(1)$ o $O(n)$ (si elimina) | $O(1)$ |
| `Catalogo` | `contarServicios` / `buscarServicio` / `precioPaquete` | $O(c + s)$ | $O(h)$ (profundidad del árbol) |

## 12. Limitaciones conocidas

1. **Desbordamiento de pila en recursividad lineal:** En Node.js, la pila de llamadas no soporta 100.000 llamadas recursivas encadenadas (`RangeError: Maximum call stack size exceeded`). Por ello, para historiales masivos en producción debe usarse la versión iterativa (`recorrer`).
2. **Fechas de referencia:** Las fechas clínicas se expresan como `DD/MM` (sin año); `buscarUltimaVacunacion` compara día y mes de los datos de ejemplo, sin gestionar varios años ni validar todas las fechas de calendario.
3. **Edición externa:** Las pilas de `Editor` registran las operaciones hechas mediante sus métodos. Si otro componente altera directamente un historial entre `agregar` y `deshacer`, las posiciones almacenadas podrían dejar de representar el estado esperado. Las acciones ordinarias administradas por el editor, incluso con datos repetidos, se verificaron con pruebas específicas.
4. **Origen de los registros del MiniReto 4:** Una versión anterior contenía datos inventados para Toby y Mía, posteriormente sustituidos por las ocho atenciones del material de Riwi. Esta desviación quedó corregida; no es una limitación vigente.

## 13. Estado de la entrega y trazabilidad

- **Código verificado en esta revisión:** `node pruebas/todo.js` terminó con **15/15** y `node pruebas/pruebasAutomatizadas.js` con **5/5**; `node demo.js`, `node src/reporte.js` y `node src/simulacion.js` ejecutaron sin errores.
- **Correcciones posteriores al lanzamiento inicial:** se sustituyeron los ejemplos clínicos inventados por los ocho registros de Riwi y se corrigió `Editor.deshacer()` para revertir la posición precisa aunque existan valores repetidos (`A → B → A`, deshacer: `A → B`, rehacer: `A → B → A`).
- **Git:** se conserva el commit de lanzamiento `356e810`. Las correcciones posteriores y la documentación actualizada pueden figurar como cambios locales pendientes de confirmar. **No se ha publicado ni creado un commit nuevo durante esta revisión.** Consulta `git status` antes de entregar o subir el proyecto.
- **Autoría y aprendizaje:** el proyecto incluye implementaciones y correcciones asistidas por IA. La guía de vacaciones describe qué cambió y cómo estudiar cada módulo; el historial de Git debe mantenerse íntegro.
