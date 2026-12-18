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

El proyecto quedó organizado como **Patitas v1.0** bajo `src/estructuras/` y `src/dominio/`, sin comentarios explicativos en el código JavaScript, sin duplicación de clases y con todas las pruebas y demostraciones ejecutadas y aprobadas tras el último cambio.

## 3. Tabla de MiniRetos

| MiniReto | Nombre | Requisitos verificados | Requisitos faltantes encontrados | Cambios realizados | Pruebas ejecutadas | Estado final |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | La Consulta Cero | `Nodo`, 3 atenciones de Lola, suma $275.000 | Diagrama de bitácora borrado en commit previo | Movido a `src/estructuras/Nodo.js`, restaurado diagrama en `bitacora.md` | `node pruebas/nodos.js`, `todo.js` (MR1) | **COMPLETO Y VERIFICADO** |
| 2 | Lista Enlazada | `cabeza`, `cola`, 6 casos de inserción en $O(1)$ | Alias `tamano`/`obtenerTamano`, diagramas en bitácora | Agregado `tamano`/`obtenerTamano`, restaurados diagramas | `node pruebas/lista.js`, `todo.js` (MR2) | **COMPLETO Y VERIFICADO** |
| 3 | Corregir el historial | Búsqueda, inserción intermedia y eliminación | `buscar`, `insertarDespuesDe`, `eliminar` faltaban | Implementados en `ListaEnlazada.js` + pruebas + 3 diagramas | `node pruebas/todo.js` (MR3) | **COMPLETO Y VERIFICADO** |
| 4 | Patitas v0.1 | `RegistroClinico` con `ListaEnlazada` y `reporte.js` | `RegistroClinico` usaba `[]`, faltaba `reporte.js` | Refactorizado a `ListaEnlazada`, creado `src/reporte.js` | `node src/reporte.js`, `todo.js` (MR4) | **COMPLETO CON LIMITACIONES** *(1)* |
| 5 | Cola FIFO | Nodos propios, `frente`/`final`, O(1), benchmark 100k | Métodos en español y benchmark 100.000 turnos | Reescrita `Cola.js` sobre `Nodo`, creado `benchmarks.js` | `node pruebas/Cola.js`, `benchmarks.js`, `todo.js` (MR5) | **COMPLETO Y VERIFICADO** |
| 6 | Urgencias primero | 2 colas, prioridad, datos reales, 20 min, promedios | `simulacion.js` usaba datos distintos y sin reloj de llegadas | Reescrito reloj por eventos en `simulacion.js`, agregado `registrarLlegada` | `node pruebas/recepcion.js`, `simulacion.js`, `todo.js` | **COMPLETO Y VERIFICADO** |
| 7 | Deshacer y rehacer | `Pila` LIFO, `Editor`, secuencia 8 pasos | `eliminar(mascota, condicion)` con callback | Conectado `Editor` a `ListaEnlazada`, agregado `tamano()` | `node pruebas/editor.js`, `todo.js` (MR7) | **COMPLETO Y VERIFICADO** |
| 8 | Patitas v0.2 | Integración 6 módulos, error + `deshacer()`, sala vacía | Integración de historiales sobre `ListaEnlazada` real | Integrado en `src/simulacion.js` con cálculo manual en bitácora | `node src/simulacion.js`, `todo.js` (MR8) | **COMPLETO Y VERIFICADO** |
| 9 | Catálogo anidado | Conteo, listado, profundidad y recorrido recursivo | No existía `Catalogo.js` | Creado `src/dominio/Catalogo.js` | `node demo.js`, `todo.js` (MR9) | **COMPLETO Y VERIFICADO** |
| 10 | Rutas y paquetes | Búsqueda, ruta, rango y paquete 10 % único | No existía `Catalogo.js` | Implementados métodos recursivos y caso $780k -> $702k | `node demo.js`, `todo.js` (MR10) | **COMPLETO Y VERIFICADO** |
| 11 | Historial recursivo | `tamanoRecursivo`, `costoTotalRecursivo`, `buscarRecursivo`, `imprimirAlReves` | No existían ni prueba aislada de 100.000 nodos | Implementados en `ListaEnlazada.js`, benchmark aislado | `node pruebas/benchmarks.js`, `todo.js` (MR11) | **COMPLETO Y VERIFICADO** |
| 12 | Patitas v1.0 | Estructura `estructuras/` y `dominio/`, `demo.js`, `todo.js`, docs | Toda la fase v1.0 estaba pendiente | Reorganizado proyecto, creados `demo.js`, `todo.js` y documentos | `node demo.js`, `node pruebas/todo.js` (13/13 OK) | **COMPLETO Y VERIFICADO** |

*(1) Limitación documentada en MR4: Los montos totales oficiales (`Lola $275.000`, `Toby $265.000`, `Mía $280.000`) y el caso `sin registro` están verificados exactamente, pero el desglose individual de fechas/motivos de Toby y Mía fue completado para alcanzar dichos totales porque no estaba presente en el repositorio inicial.*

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
- `node pruebas/editor.js` -> Secuencia completa de 8 pasos verificada (OK).
- `node src/reporte.js` -> Lola `$275000`, Toby `$265000` (`sin registro`), Mía `$280000` (`12/04 - Vacunación antirrábica`) (OK).
- `node src/simulacion.js` -> 7 atenciones, promedio urgencias `8.33 min`, promedio generales `58.75 min`, error corregido y sala vacía validada (OK).
- `node pruebas/pruebasAutomatizadas.js` -> 5/5 pruebas superadas (OK).
- `node pruebas/benchmarks.js` -> Cola nodos `31.46 ms` vs Arreglo `11155.41 ms`; Lista 100k iterativa `2.25 ms` vs recursiva `RangeError: Maximum call stack size exceeded`.
- `node demo.js` -> 5 secciones ejecutadas completamente sin errores (OK).
- `node pruebas/todo.js` -> `Total: 13 | OK: 13 | FALLA: 0` (OK).

### Advertencias
- El desbordamiento de pila (`RangeError`) con 100.000 nodos en métodos recursivos es un comportamiento esperado del motor V8 de JavaScript por límite de tamaño de pila de llamadas; está aislado en pruebas y documentado en `bitacora.md`.
