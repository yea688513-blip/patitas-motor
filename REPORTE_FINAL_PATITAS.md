# Reporte Final de Auditoría — Patitas v1.0

## 1. Estado inicial (antes de la auditoría v1.0)

Al inspeccionar el repositorio (`git log`, `src/` y `pruebas/`), se encontró el avance hasta la versión `v0.2` (commits `61bc7e6`, `aca1746`, `15c1646`, `c04919e`, `76df77c`):

- **Existía y funcionaba:** `Nodo.js`, `ListaEnlazada.js` (solo inserciones y recorrido), `Cola.js` (envoltura de `ListaEnlazada` con métodos en inglés), `Pila.js`, `Recepcion.js`, `RegistroClinico.js` (basado en arreglos `[]` en vez de `ListaEnlazada`), `Editor.js`, `simulacion.js` (con datos genéricos distintos a los horarios de MR6), y pruebas individuales (`nodos.js`, `lista.js`, `Cola.js`, `recepcion.js`, `editor.js`, `pruebasAutomatizadas.js`).
- **Faltaba o estaba incompleto:**
  - Organización en `src/estructuras/` y `src/dominio/`.
  - **MiniReto 3:** `buscar`, `insertarDespuesDe` y `eliminar` en `ListaEnlazada`.
  - **MiniReto 4:** Uso real de `ListaEnlazada` en `RegistroClinico`, método `registrarAtencion`, y archivo `src/reporte.js`.
  - **MiniReto 5:** Propiedades `frente` y `final` y métodos en español en `Cola.js`, más benchmark de 100.000 turnos.
  - **MiniReto 6:** Simulación cronológica con las 7 mascotas oficiales, 20 min por turno, sin atender antes de llegar, y espera promedio por categoría.
  - **MiniReto 9 y 10:** `Catalogo.js` completo con recursividad, rutas y descuento único del 10 %.
  - **MiniReto 11:** Métodos recursivos en `ListaEnlazada` y evaluación aislada de 100.000 nodos.
  - **MiniReto 12:** `demo.js`, `pruebas/todo.js`, actualización completa de `README.MD` y `bitacora.md`, `MATRIZ_CUMPLIMIENTO_RIWI.md`, `REPORTE_FINAL_PATITAS.md` y `documentacion/GUIA_PARA_CHATGPT_VACACIONES.md`.
  - Además, `c04919e` había sobrescrito los diagramas originales de `bitacora.md` (del commit `15c1646`).

## 2. Estado final

El proyecto quedó organizado como **Patitas v1.0** bajo `src/estructuras/` y `src/dominio/`. Tras las correcciones de diciembre, los datos del MiniReto 4 coinciden con el material de Riwi y `Editor` revierte acciones sobre registros repetidos usando posiciones. En la revisión actual se ejecutaron las pruebas integrales **15/15**, las automatizadas anteriores **5/5** y la demostración con salida correcta. Estos resultados acreditan los casos incluidos en las pruebas, no una certificación exhaustiva de todos los enunciados originales.

## 3. Tabla de MiniRetos

| MiniReto | Nombre | Requisitos verificados | Requisitos faltantes encontrados | Cambios realizados | Pruebas ejecutadas | Estado final |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | La Consulta Cero | `Nodo`, 3 atenciones de Lola, suma $275.000 | Diagrama de bitácora borrado en commit previo | Movido a `src/estructuras/Nodo.js`, restaurado diagrama en `bitacora.md` | `node pruebas/nodos.js`, `todo.js` (MR1) | **COMPLETO Y VERIFICADO** |
| 2 | Lista Enlazada | `cabeza`, `cola`, 6 casos de inserción en $O(1)$ | Alias `tamano`/`obtenerTamano`, diagramas en bitácora | Agregado `tamano`/`obtenerTamano`, restaurados diagramas | `node pruebas/lista.js`, `todo.js` (MR2) | **COMPLETO Y VERIFICADO** |
| 3 | Corregir el historial | Búsqueda, inserción intermedia y eliminación | `buscar`, `insertarDespuesDe`, `eliminar` faltaban | Implementados en `ListaEnlazada.js` + pruebas + 3 diagramas | `node pruebas/todo.js` (MR3) | **COMPLETO Y VERIFICADO** |
| 4 | Patitas v0.1 | `RegistroClinico` con `ListaEnlazada` y 8 atenciones originales en `reporte.js` | `RegistroClinico` usaba `[]`, faltaba `reporte.js`; una primera versión incluyó datos inventados | Corregido el registro clínico y sustituidos los datos por los 8 del material de Riwi, con búsqueda de última vacuna | `node src/reporte.js`, `todo.js` (MR4 y búsqueda) | **COMPLETO Y VERIFICADO EN LAS PRUEBAS** |
| 5 | Cola FIFO | Nodos propios, `frente`/`final`, O(1), benchmark 100k | Métodos en español y benchmark 100.000 turnos | Reescrita `Cola.js` sobre `Nodo`, creado `benchmarks.js` | `node pruebas/Cola.js`, `benchmarks.js`, `todo.js` (MR5) | **COMPLETO Y VERIFICADO** |
| 6 | Urgencias primero | 2 colas, prioridad, datos reales, 20 min, promedios | `simulacion.js` usaba datos distintos y sin reloj de llegadas | Reescrito reloj por eventos en `simulacion.js`, agregado `registrarLlegada` | `node pruebas/recepcion.js`, `simulacion.js`, `todo.js` | **COMPLETO Y VERIFICADO** |
| 7 | Deshacer y rehacer | `Pila` LIFO, `Editor`, secuencia 8 pasos y datos duplicados | `eliminar(mascota, condicion)` con callback; deshacer por valor alteraba el nodo equivocado | Se almacenaron posiciones en acciones y se añadieron pruebas con repetidos | `node pruebas/editor.js`, `todo.js` (MR7 y regresión) | **COMPLETO Y VERIFICADO** |
| 8 | Patitas v0.2 | Integración 6 módulos, error + `deshacer()`, sala vacía | Integración de historiales sobre `ListaEnlazada` real | Integrado en `src/simulacion.js` con cálculo manual en bitácora | `node src/simulacion.js`, `todo.js` (MR8) | **COMPLETO Y VERIFICADO** |
| 9 | Catálogo anidado | Conteo, listado, profundidad y recorrido recursivo | No existía `Catalogo.js` | Creado `src/dominio/Catalogo.js` | `node demo.js`, `todo.js` (MR9) | **COMPLETO Y VERIFICADO** |
| 10 | Rutas y paquetes | Búsqueda, ruta, rango y paquete 10 % único | No existía `Catalogo.js` | Implementados métodos recursivos y caso $780k -> $702k | `node demo.js`, `todo.js` (MR10) | **COMPLETO Y VERIFICADO** |
| 11 | Historial recursivo | `tamanoRecursivo`, `costoTotalRecursivo`, `buscarRecursivo`, `imprimirAlReves` | No existían ni prueba aislada de 100.000 nodos | Implementados en `ListaEnlazada.js`, benchmark aislado | `node pruebas/benchmarks.js`, `todo.js` (MR11) | **COMPLETO Y VERIFICADO** |
| 12 | Patitas v1.0 | Estructura `estructuras/` y `dominio/`, `demo.js`, `todo.js`, docs | Toda la fase v1.0 estaba pendiente | Reorganizado proyecto, creados `demo.js`, `todo.js` y documentos; ampliada batería de 13 a 15 verificaciones | `node demo.js`, `node pruebas/todo.js` (15/15 OK) | **COMPLETO Y VERIFICADO** |

*Nota histórica de MR4:* La primera entrega incluyó registros supuestos de Toby y Mía; esa desviación **fue corregida**. La versión actual usa las ocho atenciones del material de Riwi: Lola 3 ($275.000, vacuna 02/02), Toby 3 ($265.000, vacuna 05/04) y Mía 2 ($280.000, sin vacunación).

## 4. Registro técnico

### Archivos nuevos
- `src/dominio/Catalogo.js`
- `src/reporte.js`
- `demo.js`
- `pruebas/todo.js`
- `pruebas/benchmarks.js`
- `MATRIZ_CUMPLIMIENTO_RIWI.md`
- `REPORTE_FINAL_PATITAS.md`
- `documentacion/GUIA_PARA_CHATGPT_VACACIONES.md`

### Archivos reorganizados y modificados
- Movidos con `git mv` a `src/estructuras/`: `Nodo.js`, `ListaEnlazada.js`, `Cola.js`, `Pila.js`.
- Movidos con `git mv` a `src/dominio/`: `RegistroClinico.js`, `Recepcion.js`, `Editor.js`.
- Actualizados en rutas/lógica: `src/simulacion.js`, `pruebas/nodos.js`, `pruebas/lista.js`, `pruebas/Cola.js`, `pruebas/recepcion.js`, `pruebas/editor.js`, `pruebas/pruebasAutomatizadas.js`, `README.MD`, `bitacora.md`.

### Errores encontrados, causas y soluciones
1. **`RegistroClinico` usaba arreglos `[]`:** Violaba el requisito de historiales basados en `ListaEnlazada` (MR4/MR11). *Solución:* se reimplementó `RegistroClinico` creando una `ListaEnlazada` por mascota y añadiendo `eliminarConPosicion` e `insertarEnPosicion` en `ListaEnlazada` para soportar `deshacer`/`rehacer` sin romper nodos.
2. **Simulación `v0.2` con datos no oficiales y sin reloj de llegadas:** Atendía mascotas antes de llegar al usar un registro previo en bloque. *Solución:* se reescribió `src/simulacion.js` con los 7 turnos oficiales de MR6 y simulación por eventos cronológicos de 20 minutos.
3. **Ausencia de métodos exigidos en español y MR3/MR9/MR10/MR11:** Se implementaron `buscar`, `insertarDespuesDe`, `eliminar`, `tamanoRecursivo`, `costoTotalRecursivo`, `buscarRecursivo`, `imprimirAlReves`, `encolar`, `desencolar`, `verFrente`, `tamano`, `registrarLlegada`, `registrarAtencion` y todo `Catalogo.js`.
4. **Pérdida de diagramas previos de `bitacora.md` en commit `c04919e`:** Se recuperaron los diagramas originales desde el commit `15c1646` y se integraron en `bitacora.md`.

### Comandos ejecutados y resultados reales
- `node pruebas/nodos.js` -> Total costo de atención: `275000` (OK).
- `node pruebas/lista.js` -> 7 verificaciones pasadas (OK).
- `node pruebas/Cola.js` -> Cola FIFO verificada (OK).
- `node pruebas/recepcion.js` -> 5 mascotas atendidas y sala vacía `null` (OK).
- `node pruebas/editor.js` -> Secuencia completa de 8 pasos y regresión de valores repetidos verificada (OK).
- `node src/reporte.js` -> Lola: 3 atenciones, `$275000`, `02/02 - Vacunación anual`; Toby: 3, `$265000`, `05/04 - Vacunación anual`; Mía: 2, `$280000`, `sin registro` (OK).
- `node src/simulacion.js` -> 7 atenciones, promedio urgencias `8.33 min`, promedio generales `58.75 min`, error corregido y sala vacía validada (OK).
- `node pruebas/pruebasAutomatizadas.js` -> 5/5 pruebas superadas (OK).
- `node pruebas/benchmarks.js` -> revisión 18/12/2026, Node.js v22.16.0: cola nodos `28.36 ms` frente a arreglo `811.58 ms`; lista 100.000 nodos iterativa `1.81 ms` frente a `RangeError: Maximum call stack size exceeded` para recursión. Son tiempos de esta ejecución, no constantes del algoritmo.
- `node demo.js` -> 5 secciones ejecutadas completamente sin errores (OK).
- `node pruebas/todo.js` -> `Total: 15 | OK: 15 | FALLA: 0` (OK; revisión 18/12/2026, Node.js v22.16.0).

### Advertencias
- El desbordamiento de pila (`RangeError`) con 100.000 nodos en métodos recursivos es un comportamiento esperado del motor V8 de JavaScript por límite de tamaño de pila de llamadas; está aislado en pruebas y documentado en `bitacora.md`.

## 5. Corrección posterior al lanzamiento inicial y cierre documental (18/12/2026)

**Alcance real del trabajo posterior a `356e810`:**

1. `src/reporte.js` pasó de registros clínicos supuestos para Toby y Mía a los **8 registros exactos** del material de Riwi. Se comprobó Lola (3, $275.000, última vacuna 02/02), Toby (3, $265.000, última vacuna 05/04), Mía (2, $280.000, sin registro). La búsqueda de última vacunación usa `buscarUltimo` y `buscar` sobre la lista; actualmente es correcta para los casos probados, aunque puede hacer varios recorridos.
2. `Editor` guarda posiciones en las acciones y `ListaEnlazada`/`RegistroClinico` ofrecen las operaciones posicionales que se necesitan para revertir registros duplicados sin confundir ocurrencias. Caso de regresión: `[A, B, A]` → `deshacer()` → `[A, B]` → `rehacer()` → `[A, B, A]`.
3. Se amplió `pruebas/todo.js` de 13 a **15 verificaciones**; `pruebas/editor.js` y `pruebas/pruebasAutomatizadas.js` también conservan sus pruebas. En esta revisión se ejecutaron los 11 scripts indicados abajo y terminaron con código de salida 0.
4. Se actualizaron `README.MD`, `bitacora.md`, la matriz, este reporte y `documentacion/GUIA_PARA_CHATGPT_VACACIONES.md` para retirar afirmaciones anteriores a la corrección. No se modificó ningún archivo `.js` durante **esta revisión documental**.

### Ejecuciones reales de la revisión documental

- Node.js: **v22.16.0** (entorno Linux de revisión, sobre copia aislada del ZIP).
- `node pruebas/nodos.js`, `node pruebas/lista.js`, `node pruebas/Cola.js`, `node pruebas/recepcion.js`, `node pruebas/editor.js`: ejecutados sin errores.
- `node pruebas/pruebasAutomatizadas.js`: **5/5**.
- `node src/reporte.js`: historiales oficiales, totales y vacunas correctos.
- `node src/simulacion.js`: 7 atenciones, promedios **8.33** (urgencias) y **58.75** (generales) minutos.
- `node demo.js`: cinco secciones y paquete **$780.000 → $702.000**.
- `node pruebas/todo.js`: **15/15, 0 FALLA**.
- `node pruebas/benchmarks.js`: terminó sin fallo; el `RangeError` de recursión profunda está aislado y era esperado.

### Estado Git y entrega

- **HEAD incluido en el ZIP:** `356e810` (`Patitas v1.0 - Lanzamiento final`).
- **Antes de actualizar la documentación:** 12 archivos figuraban modificados con respecto a ese commit; siete tenían cambios funcionales y cinco registraban cambios de finales de línea.
- **En esta revisión:** se editaron únicamente cinco archivos Markdown para reflejar las correcciones. No se creó commit ni se ejecutó `git push`; el estudiante puede revisar `git diff` y decidir cuándo registrar los cambios como un nuevo commit.
- **Precaución académica:** los cambios de generación y corrección asistidos por IA deben distinguirse de las implementaciones realizadas personalmente por el estudiante. Una prueba aprobada no sustituye poder explicar la solución ni el cumplimiento de las reglas de uso de IA de Riwi.
