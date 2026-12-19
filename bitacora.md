# Bitácora Técnica — Patitas v1.0

> **Nota de trazabilidad:** Este documento distingue entre la **documentación histórica original del estudiante** (conservada desde el historial de Git, commit `15c1646`) y el **trabajo de auditoría, corrección e integración a Patitas v1.0**.

---

## MiniReto 1 — La Consulta Cero: El Repositorio y el Nodo *(Histórico original + verificación)*

- **Objetivo:** Representar atenciones clínicas mediante nodos enlazados manualmente y recorrerlos en orden con `while`.
- **Funciones y archivos:** `src/estructuras/Nodo.js` (`constructor(dato)`), `pruebas/nodos.js`.
- **Estructura utilizada:** `Nodo` (`dato`, `siguiente = null`).
- **Prueba:** `node pruebas/nodos.js` -> imprime las 3 atenciones de Lola en orden y suma `Total costo de atención: 275000`.
- **Complejidad:** Construcción de nodo $O(1)$; recorrido de $n$ nodos $O(n)$ en tiempo y $O(1)$ en espacio auxiliar.
- **Dificultades y conclusiones:** Se comprobó que si se pierde una referencia (`atencion1.siguiente = null`), los nodos posteriores quedan inaccesibles desde `cabeza`.

### Diagrama original de referencias y simulación de pérdida de enlace *(recuperado de `15c1646`)*

```text
cabeza
  │
  ▼
┌───────────────────────────┐     siguiente     ┌───────────────────────────┐     siguiente     ┌───────────────────────────┐
│ Nodo 1                    │ ─────────────────▶│ Nodo 2                    │ ─────────────────▶│ Nodo 3                    │
│ Vacunación · 02/02        │                   │ Control de peso · 15/03   │                   │ Limpieza dental · 20/05   │
│ costo: $85.000            │                   │ costo: $40.000            │                   │ costo: $150.000           │
└───────────────────────────┘                   └───────────────────────────┘                   └───────────────────────────┘
                                                                                                             │
                                                                                                             ▼
                                                                                                            null
```

Si ejecutamos `atencion1.siguiente = null;`, el recorrido desde `cabeza` solo visita el Nodo 1 (`$85.000`) y pierde acceso a los nodos 2 y 3.

---

## MiniReto 2 — El Historial Clínico como Lista Enlazada *(Histórico original + alias `tamano`)*

- **Objetivo:** Construir `ListaEnlazada` con `cabeza`, `cola`, `tamaño`/`tamano`, inserción en $O(1)$ al inicio y al final, y recorridos.
- **Funciones implementadas:** `agregarAlFinal`, `agregarAlInicio`, `recorrer`, `aArreglo`, `estaVacia`, `obtenerTamaño`, `obtenerTamano`.
- **Estructura utilizada:** `ListaEnlazada` apoyada en `Nodo`.
- **Prueba:** `node pruebas/lista.js` -> 7 verificaciones superadas (`6` casos de inserción + recorrido).
- **Complejidad:** `agregarAlInicio` y `agregarAlFinal` son $O(1)$ gracias al puntero `cola`; `recorrer` y `aArreglo` son $O(n)$.

### Diagramas originales de los 6 casos de inserción *(recuperado de `15c1646`)*

#### `agregarAlFinal(dato)`
1. **Lista vacía (`tamano === 0`):** `cabeza` y `cola` apuntan al nuevo nodo `[ A ] ──▶ null`.
2. **Lista con 1 nodo (`tamano === 1`):** `cola.siguiente = [ B ]`, luego `cola = [ B ]`. Resultado: `cabeza ──▶ [ A ] ──▶ [ B ] ──▶ null` (`cola` en `[ B ]`).
3. **Lista con varios nodos:** `cola.siguiente = [ C ]`, luego `cola = [ C ]` sin recorrer desde `cabeza`.

#### `agregarAlInicio(dato)`
4. **Lista vacía (`tamano === 0`):** `cabeza` y `cola` apuntan al nuevo nodo `[ A ] ──▶ null`.
5. **Lista con 1 nodo (`tamano === 1`):** `nuevoNodo.siguiente = cabeza`, luego `cabeza = [ A ]`. `cola` queda en `[ B ]`.
6. **Lista con varios nodos:** `nuevoNodo.siguiente = cabeza`, luego `cabeza = [ A ]`. `cola` no cambia.

---

## MiniReto 3 — Corregir el Historial sin Romper la Cadena *(Auditoría v1.0)*

- **Objetivo:** Implementar búsqueda, inserción intermedia y eliminación segura manteniendo integridad de referencias.
- **Funciones implementadas:** `buscar(condicion)`, `insertarDespuesDe(condicion, dato)`, `eliminar(condicion)`, `eliminarConPosicion(condicion)`, `insertarEnPosicion(dato, posicion)`.
- **Pruebas:** `node pruebas/todo.js` (MR3 buscar, insertar después de nodo/cola, y los 6 casos límite de eliminación).
- **Complejidad:** Todas estas operaciones son $O(n)$ en el peor caso porque en una lista simplemente enlazada no existe puntero hacia atrás (`anterior`), por lo que incluso **eliminar la cola requiere recorrer desde `cabeza`** para ubicar al penúltimo nodo y asignarle `siguiente = null`.

### Tres diagramas obligatorios de eliminación

#### 1. Eliminar la cabeza (`anterior === null`)
```text
Antes:  cabeza ──▶ [ A ] ──▶ [ B ] ──▶ [ C ] ──▶ null
                     ▲
                   actual

Paso:   cabeza = actual.siguiente   (si cabeza === null, también cola = null)

Después: cabeza ──▶ [ B ] ──▶ [ C ] ──▶ null
```

#### 2. Eliminar un nodo intermedio (`anterior !== null` y `actual !== cola`)
```text
Antes:  cabeza ──▶ [ A ] ──▶ [ B ] ──▶ [ C ] ──▶ null
                     ▲         ▲
                 anterior    actual

Paso:   anterior.siguiente = actual.siguiente

Después: cabeza ──▶ [ A ] ────────────▶ [ C ] ──▶ null
```

#### 3. Eliminar la cola (`actual === cola`)
```text
Antes:  cabeza ──▶ [ A ] ──▶ [ B ] ──▶ [ C ] ──▶ null
                               ▲         ▲
                           anterior    actual (cola)

Paso:   anterior.siguiente = null
        cola = anterior

Después: cabeza ──▶ [ A ] ──▶ [ B ] ──▶ null
                               ▲
                              cola
```

---

## MiniReto 4 — Patitas v0.1: Historiales Completos *(Auditoría v1.0)*

- **Objetivo:** Administrar historiales independientes por mascota mediante `ListaEnlazada` y generar el reporte clínico.
- **Funciones implementadas:** `RegistroClinico` (`registrarAtencion`, `agregar`, `eliminar`, `insertar`, `consultar`, `obtenerLista`, `obtenerMascotas`) y `src/reporte.js` (`crearRegistroInicial`, `buscarUltimaVacunacion`, `generarReporte`).
- **Prueba actualizada:** `node src/reporte.js` -> Lola (3 atenciones, `$275000`, `02/02 - Vacunación anual`), Toby (3, `$265000`, `05/04 - Vacunación anual`), Mía (2, `$280000`, `sin registro`).
- **Dificultades y hallazgos:** Inicialmente `RegistroClinico.js` usaba arreglos simples `[]`; fue refactorizado a `ListaEnlazada`. Una primera implementación del reporte utilizó datos clínicos no oficiales para Toby y Mía; en la corrección posterior se reemplazaron por las ocho atenciones originales del material de Riwi, contrastadas campo por campo en `pruebas/todo.js`.

### Ocho atenciones del material de Riwi (MiniReto 4)

| Mascota | Fecha | Motivo | Veterinario | Costo |
| :--- | :--- | :--- | :--- | ---: |
| Lola | 02/02 | Vacunación anual | Dra. Ríos | $85.000 |
| Lola | 15/03 | Control de peso | Dr. Gómez | $40.000 |
| Lola | 20/05 | Limpieza dental | Dra. Ríos | $150.000 |
| Toby | 10/01 | Consulta por cojera | Dr. Gómez | $60.000 |
| Toby | 12/01 | Radiografía de pata | Dr. Gómez | $120.000 |
| Toby | 05/04 | Vacunación anual | Dra. Ríos | $85.000 |
| Mía | 18/02 | Esterilización | Dra. Ríos | $280.000 |
| Mía | 25/02 | Control posquirúrgico | Dra. Ríos | $0 |

La última vacunación se busca sobre los nodos, no mediante índices fijos de un arreglo. En los casos con varias vacunas se identifica la fecha más reciente representada como `DD/MM` dentro de los datos de ejemplo; no hay año.

### Tabla comparativa: Lista Enlazada vs Arreglo

| Operación | Lista Enlazada (con `cabeza` y `cola`) | Arreglo en JavaScript (`Array`) |
| :--- | :---: | :---: |
| 1. Agregar al final | $O(1)$ | $O(1)$ amortizado |
| 2. Agregar al inicio | $O(1)$ | $O(n)$ (desplaza elementos) |
| 3. Acceder al elemento $k$ | $O(n)$ (recorre desde `cabeza`) | $O(1)$ (acceso por índice) |
| 4. Buscar por condición | $O(n)$ | $O(n)$ |
| 5. Eliminar el primer elemento | $O(1)$ (mueve `cabeza`) | $O(n)$ (`shift` desplaza elementos) |

---

## MiniReto 5 — La Sala de Espera: Una Cola de Turnos *(Auditoría v1.0)*

- **Objetivo:** Implementar una cola FIFO basada en nodos en $O(1)$ con referencias `frente` y `final`, y compararla con un arreglo (`push`/`shift`).
- **Funciones implementadas:** `Cola` (`encolar`, `desencolar`, `verFrente`, `estaVacia`, `tamano`, más alias `enqueue`, `dequeue`, `front`, `tamaño`).
- **Complejidad:** Todas las operaciones son $O(1)$ temporal y $O(1)$ espacial auxiliar por operación.

### Comparación de rendimiento reproducible (100.000 turnos — `node pruebas/benchmarks.js`)

- **Metodología:** Medición con `process.hrtime.bigint()` en Node.js encolando 100.000 objetos `{ id, mascota }` y desencolando los 100.000 elementos hasta vaciar cada estructura.
- **Medición de revisión (Node.js v22.16.0, 18/12/2026):**
  - `Cola` basada en nodos (`encolar` + `desencolar`): **28.36 ms**.
  - Arreglo (`push` + `shift`): **811.58 ms**.
  - La medición histórica del primer lanzamiento fue **31.46 ms** frente a **11155.41 ms** en otro entorno; no debe confundirse con un resultado universal.
- **Análisis:** Aunque ambos ejecutan $n = 100.000$ turnos, la cola por nodos hace $O(1)$ por operación ($O(n)$ total), mientras que `Array.shift()` desplaza todos los elementos restantes en cada extracción ($O(n)$ por extracción, $O(n^2)$ total).
- **Limitaciones de la medición:** Una única corrida en tiempo de pared puede variar según carga del sistema operativo o recolección de basura del motor V8; por eso el tiempo medido sirve para evidenciar la tendencia asintótica, no para sustituir el análisis teórico Big O.

---

## MiniReto 6 — Urgencias Primero *(Auditoría v1.0)*

- **Objetivo:** Gestionar dos colas (`urgencias` y `generales`) con prioridad de urgencias y FIFO interno, simulando los 7 turnos oficiales de 20 minutos por atención sin atender antes de llegar.
- **Funciones implementadas:** `Recepcion` (`registrarLlegada`, `registrar`, `llamarSiguiente`, `verSiguiente`, `tamano`) y `src/simulacion.js`.
- **Prueba:** `node src/simulacion.js` y `node pruebas/todo.js` (MR6 y MR8).

### Cálculo manual vs salida del programa

| Turno | Mascota | Tipo | Llegada | Inicio atención | Fin atención | Espera (min) |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: |
| 1 | Toby | General | 08:00 | 08:00 | 08:20 | 0 |
| 2 | Luna | Urgencia | 08:10 | 08:20 | 08:40 | 10 |
| 3 | Kira | Urgencia | 08:25 | 08:40 | 09:00 | 15 |
| 4 | Rocky | Urgencia | 09:00 | 09:00 | 09:20 | 0 |
| 5 | Max | General | 08:05 | 09:20 | 09:40 | 75 |
| 6 | Simón | General | 08:20 | 09:40 | 10:00 | 80 |
| 7 | Nala | General | 08:40 | 10:00 | 10:20 | 80 |

- **Espera promedio urgencias:** $(10 + 15 + 0) / 3 = 25 / 3 =$ **8.33 min** (coincide con el programa).
- **Espera promedio generales:** $(0 + 75 + 80 + 80) / 4 = 235 / 4 =$ **58.75 min** (coincide con el programa).
- **Verificación:** Al llegar las 08:00 solo está Toby (General), por eso Toby entra primero a las 08:00 sin esperar a nadie que no ha llegado. Mientras Toby está en consulta (08:00–08:20), llegan Max (08:05) y Luna (08:10); a las 08:20 queda libre el consultorio y entra Luna por ser urgencia.

---

## MiniReto 7 — Deshacer y Rehacer: La Pila *(Auditoría v1.0)*

- **Objetivo:** Implementar una pila LIFO y un editor reversible sobre el registro clínico basado en listas enlazadas.
- **Funciones implementadas:** `Pila` (`apilar`, `desapilar`, `verTope`, `estaVacia`, `tamano`) y `Editor` (`agregar`, `eliminar`, `deshacer`, `rehacer`, `mostrarHistorial`).
- **Prueba:** `node pruebas/editor.js` y `node pruebas/todo.js` (MR7).

### Traza completa de los 8 pasos obligatorios

1. **Agregar A (`Vacunación`):** `Historial: [A]` | `pilaDeshacer: [+A]` | `pilaRehacer: []`
2. **Agregar B (`Control médico`):** `Historial: [A, B]` | `pilaDeshacer: [+A, +B]` | `pilaRehacer: []`
3. **Eliminar A (`Vacunación`):** `Historial: [B]` | `pilaDeshacer: [+A, +B, -A@0]` | `pilaRehacer: []`
4. **Deshacer:** `Historial: [A, B]` | `pilaDeshacer: [+A, +B]` | `pilaRehacer: [-A@0]`
5. **Deshacer:** `Historial: [A]` | `pilaDeshacer: [+A]` | `pilaRehacer: [-A@0, +B]`
6. **Rehacer:** `Historial: [A, B]` | `pilaDeshacer: [+A, +B]` | `pilaRehacer: [-A@0]`
7. **Agregar C (`Limpieza dental`):** `Historial: [A, B, C]` | `pilaDeshacer: [+A, +B, +C]` | `pilaRehacer: []` *(se limpia al hacer acción nueva)*
8. **Intentar Rehacer:** devuelve `null` (`Historial` permanece `[A, B, C]`).

### Regresión posterior: acciones sobre valores repetidos (corrección verificada)

- **Problema anterior:** con un historial `[A, B, A]`, `deshacer()` quitaba la primera `A` al buscar por valor y dejaba `[B, A]`. Esto **ya no ocurre**.
- **Corrección:** al registrar la acción, `Editor` guarda la `posicion`; `RegistroClinico` y `ListaEnlazada` ofrecen `eliminarEnPosicion` / `insertarEnPosicion` para revertir o recuperar exactamente la aparición afectada. Los métodos públicos `buscar` y `eliminar` siguen teniendo su contrato original.
- **Prueba:** `A → B → A` → deshacer → `[A, B]` → rehacer → `[A, B, A]`. También se comprueban operaciones nuevas después de deshacer, que vacían la pila de rehacer.
- **Para estudiar:** diferenciar *igualdad de datos* e *identidad/posición del nodo*. Dos atenciones pueden tener el mismo contenido; el editor necesita saber cuál operación está revirtiendo.
- **Nota de uso:** si se modifica la lista por fuera del editor entre acciones, las posiciones históricas podrían dejar de ser válidas. Las operaciones administradas por `Editor` están cubiertas por las pruebas de regresión.

---

## MiniReto 8 — Patitas v0.2: La Recepción Completa *(Auditoría v1.0)*

- **Objetivo:** Integrar `Nodo`, `ListaEnlazada`, `Cola`, `Pila`, `RegistroClinico`, `Recepcion` y `Editor` en `src/simulacion.js`.
- **Traza de corrección en simulación:** En el turno 2 (Luna), se registra `"Intoxicación"` por error en `Toby`; se detecta el fallo, se ejecuta `editor.deshacer()` para retirarlo de `Toby` y se registra correctamente en `Luna`. Al terminar las 7 atenciones, `recepcion.llamarSiguiente()` devuelve `null` mostrando el aviso de sala vacía.

### Tabla de estructuras del motor

| Estructura | Principio | Uso en Patitas | Complejidad de operaciones principales |
| :--- | :--- | :--- | :--- |
| `Nodo` | Enlazado simple | Unidad base de lista enlazada y cola | Construcción: $O(1)$ |
| `ListaEnlazada` | Secuencial | Historiales clínicos independientes por mascota | Inserción inicio/fin: $O(1)$; búsqueda/eliminación/recorrido: $O(n)$ |
| `Cola` | FIFO | Turnos en espera (`urgencias` y `generales`) | `encolar`, `desencolar`, `verFrente`, `tamano`: $O(1)$ |
| `Pila` | LIFO | Pilas `pilaDeshacer` y `pilaRehacer` en `Editor` | `apilar`, `desapilar`, `verTope`, `tamano`: $O(1)$ |
| `Recepcion` | FIFO por prioridad | Priorizar urgencias sobre consultas generales | `registrarLlegada`, `llamarSiguiente`, `tamano`: $O(1)$ |
| `RegistroClinico` | Mapa de listas enlazadas | Administrar historiales por nombre de mascota | `registrarAtencion`, `consultar`: $O(1)$ / $O(n)$ |
| `Editor` | LIFO sobre registro | Operaciones reversibles sobre historiales | `agregar`, `deshacer`, `rehacer`: $O(1)$ o $O(n)$ según eliminación |
| `Catalogo` | Jerárquico (árbol) | Categorías, subcategorías y paquetes de servicios | Recorridos y búsquedas: $O(c + s)$ tiempo, $O(h)$ espacio |

---

## MiniReto 9 — Catálogo de Servicios Anidado *(Implementación v1.0)*

- **Objetivo:** Administrar un catálogo multinivel mediante recursividad.
- **Funciones implementadas en `src/dominio/Catalogo.js`:** `contarServicios`, `listarServicios`, `calcularProfundidad`, `recorrerCatalogo`.
- **Prueba:** `node pruebas/todo.js` (MR9: catálogo de 3 niveles con 7 servicios, categoría vacía profundidad 1, `null` profundidad 0).

### Diagrama de jerarquía del catálogo

```text
Servicios Veterinarios Patitas (Nivel 1)
├── Medicina Preventiva (Nivel 2)
│   ├── Vacunación ($85.000)
│   ├── Desparasitación ($50.000)
│   └── Control General (Nivel 3)
│       ├── Control de peso ($40.000)
│       └── Revisión de piel ($75.000)
└── Odontología y Cirugía (Nivel 2)
    ├── Limpieza dental ($150.000)
    └── Urgencias Quirúrgicas (Nivel 3)
        ├── Curación de herida ($140.000)
        └── Atención de intoxicación ($240.000)
```

---

## MiniReto 10 — Rutas y Paquetes *(Implementación v1.0)*

- **Objetivo:** Buscar servicios, reconstruir rutas jerárquicas, filtrar rangos de precio y calcular paquetes con descuento único del 10 %.
- **Funciones implementadas en `src/dominio/Catalogo.js`:** `buscarServicio`, `rutaDeServicio`, `serviciosEnRango`, `calcularTotalBruto`, `precioPaquete`.
- **Prevención de descuento duplicado:** `calcularTotalBruto` suma recursivamente sin aplicar descuentos; `precioPaquete` multiplica el resultado total por `0.9` una sola vez al finalizar la recursión.
- **Verificación real:** Total bruto `$780000` → Paquete con 10 % descuento `$702000`. Subcategoría `Medicina Preventiva`: bruto `$250000` → paquete `$225000`.

---

## MiniReto 11 — Historial Recursivo *(Implementación v1.0)*

- **Objetivo:** Implementar operaciones recursivas en `ListaEnlazada` y analizar sus límites frente a la versión iterativa.
- **Funciones implementadas:** `tamanoRecursivo`, `costoTotalRecursivo`, `buscarRecursivo`, `imprimirAlReves`.
- **Prueba de rendimiento aislada (100.000 nodos — `node pruebas/benchmarks.js`):**
  - **Iterativo (`recorrer`):** **2.25 ms** | Total: `100000000`.
  - **Recursivo (`costoTotalRecursivo` / `tamanoRecursivo`):** falla con `RangeError: Maximum call stack size exceeded`.
- **Explicación:** Cada llamada recursiva apila un marco de ejecución en la pila del motor V8. Con 100.000 nodos encadenados se supera el límite de marcos (~10.000 en Node.js). La alternativa segura para listas extensas es utilizar recorridos iterativos con `while`, que ocupan espacio auxiliar $O(1)$.

### Diagrama de pila de llamadas (`costoTotalRecursivo` sobre 3 nodos)

```text
Llamadas (apilando marcos):
costoTotalRecursivo(N1)
  └── 85000 + costoTotalRecursivo(N2)
                └── 40000 + costoTotalRecursivo(N3)
                              └── 150000 + costoTotalRecursivo(null)  [Caso base -> 0]

Retornos (desapilando marcos):
                              costoTotalRecursivo(null) ──▶ 0
                costoTotalRecursivo(N3) ◀── 150000 + 0 = 150000
  costoTotalRecursivo(N2) ◀── 40000 + 150000 = 190000
costoTotalRecursivo(N1) ◀── 85000 + 190000 = 275000
```

---

## MiniReto 12 — Patitas v1.0: Lanzamiento *(Implementación v1.0)*

- **Objetivo:** Reorganizar el código en `src/estructuras/` y `src/dominio/`, crear `demo.js` (5 secciones), crear `pruebas/todo.js` (15 verificaciones OK/FALLA en la revisión actual) y completar toda la documentación técnica y educativa.
- **Pruebas finales ejecutadas:** `node demo.js` y `node pruebas/todo.js` (`Total: 15 | OK: 15 | FALLA: 0`, Node.js v22.16.0, 18/12/2026).
- **Conclusión:** El motor Patitas v1.0 integra estructuras de datos propias, simulación clínica, control reversible, recursividad sobre árboles y listas, y documentación completa lista para entrega y estudio.

## Cierre documental — revisión de correcciones (18/12/2026)

Tras el lanzamiento inicial, el proyecto recibió una corrección localizada de los datos del MiniReto 4, la identificación posicional en `Editor.deshacer()`/`rehacer()` y la búsqueda de última vacunación. En la revisión posterior se verificaron los ocho registros oficiales, las secuencias con elementos repetidos y la batería integral **15/15**, además de las cinco pruebas automatizadas anteriores **5/5**. Los comandos de demo, reporte, simulación y benchmark se ejecutaron con Node.js **v22.16.0**.

**Alcance:** estas observaciones describen los cambios del código y las pruebas; no sustituyen una revisión de cada enunciado original de los 12 MiniRetos. El historial de Git anterior debe preservarse, y las correcciones posteriores a `356e810` siguen pendientes de un commit local hasta que el estudiante lo realice.
