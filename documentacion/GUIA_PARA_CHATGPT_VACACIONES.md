# Guía de Aprendizaje para Vacaciones — Transferencia Gemini Antigravity → ChatGPT (Patitas v1.0)

Este documento es una guía técnica y pedagógica completa del proyecto **Patitas v1.0** (Riwi). Su propósito es transferir todo el contexto del código, la auditoría realizada y las bases conceptuales a **ChatGPT** para que acompañe al estudiante durante vacaciones como tutor particular de JavaScript y Estructuras de Datos.

---

## PARTE A — QUÉ ENCONTRÉ EN EL REPOSITORIO ORIGINAL

### 1. Estado inicial antes de la auditoría final (v1.0)
Al revisar el repositorio y el historial de Git (`61bc7e6`, `aca1746`, `15c1646`, `c04919e`, `76df77c`):

- **Autoría original del estudiante (`61bc7e6`, `aca1746`, `15c1646`):**
  - Creó `src/Nodo.js` (`dato`, `siguiente = null`).
  - Creó `pruebas/nodos.js` (los 3 nodos enlazados de Lola sumando `$275.000`).
  - Creó `src/ListaEnlazada.js` (`cabeza`, `cola`, `tamaño`, `agregarAlFinal`, `agregarAlInicio`, `recorrer`, `estaVacia`, `obtenerTamaño`, `aArreglo`) y `pruebas/lista.js`.
  - Redactó los diagramas de referencia y los 6 casos de inserción en `bitacora.md`.
- **Avances previos en v0.2 (`c04919e`, `76df77c`):**
  - Existían `src/Cola.js` (implementada envolviendo `ListaEnlazada` con nombres `enqueue`, `dequeue`, `front`), `src/Pila.js`, `src/Recepcion.js`, `src/RegistroClinico.js` (usando arreglos `[]` en lugar de `ListaEnlazada`), `src/Editor.js`, `src/simulacion.js` (con datos genéricos de prueba), `pruebas/Cola.js`, `pruebas/recepcion.js`, `pruebas/editor.js` y `pruebas/pruebasAutomatizadas.js`.
  - También existía `src/plantilla.txt` con el borrador del ejercicio de eliminar nodos (`MiniReto 3`), sin haber sido llevado a código funcional dentro de `ListaEnlazada`.

### 2. Qué funcionaba, qué tenía fallas y qué faltaba
- **Funcionaba:** MiniReto 1 (`Nodo`), MiniReto 2 (`ListaEnlazada` inserciones/recorrido), MiniReto 7 (`Pila` y `Editor` sobre arreglos).
- **Tenía errores o desviaciones respecto al enunciado de Riwi:**
  - `RegistroClinico.js` almacenaba arreglos `[]` en lugar de `ListaEnlazada` (incumplía MR4 y bloqueaba MR11).
  - `Cola.js` usaba métodos en inglés (`enqueue`, `dequeue`, `front`) sin `encolar`, `desencolar`, `verFrente`, `tamano` ni referencias directas `frente`/`final`.
  - `simulacion.js` tenía nombres y horarios inventados distintos a los 7 pacientes oficiales de MR6 y registraba a todos a la vez antes de iniciar el reloj (lo que no simulaba llegadas progresivas).
  - `bitacora.md` había perdido los diagramas de MR1 y MR2 al ser sobrescrita en `c04919e`.
- **Faltaba por completo:**
  - **MR3:** `buscar`, `insertarDespuesDe` y `eliminar` en `ListaEnlazada`.
  - **MR4:** `registrarAtencion` y `src/reporte.js`.
  - **MR5:** Benchmark de 100.000 turnos (`Cola` vs arreglo).
  - **MR9 y MR10:** `Catalogo.js` (árbol jerárquico recursivo, rutas y paquete con descuento único).
  - **MR11:** Métodos recursivos en `ListaEnlazada` y prueba de desbordamiento con 100.000 nodos.
  - **MR12:** Reorganización en `src/estructuras/` y `src/dominio/`, `demo.js`, `pruebas/todo.js`, matriz de cumplimiento, reporte de auditoría y esta guía.

---

## PARTE B — QUÉ SE IMPLEMENTÓ Y CORRIGIÓ EN PATITAS V1.0

1. **Reorganización limpia con historial preservado (`git mv`):**
   - Estructuras movidas a `src/estructuras/`: `Nodo.js`, `ListaEnlazada.js`, `Cola.js`, `Pila.js`.
   - Dominio movido a `src/dominio/`: `RegistroClinico.js`, `Recepcion.js`, `Editor.js` + nuevo `Catalogo.js`.
   - Sin clases duplicadas y sin comentarios explicativos dentro de los `.js` (código limpio y legible).
2. **Completado de `ListaEnlazada.js` (MR2, MR3, MR11):**
   - Se añadió alias `tamano` (getter/setter sobre `tamaño`) y `obtenerTamano()`.
   - Se implementaron `buscar(condicion)`, `insertarDespuesDe(condicion, dato)`, `eliminar(condicion)`, `eliminarConPosicion(condicion)` e `insertarEnPosicion(dato, posicion)`.
   - Se implementaron `tamanoRecursivo()`, `costoTotalRecursivo()`, `buscarRecursivo(condicion)` e `imprimirAlReves()`.
3. **Reimplementación de `Cola.js` sobre nodos propios (MR5):**
   - Referencias `frente`, `final` y `cantidad` en $O(1)$ real.
   - Métodos `encolar`, `desencolar`, `verFrente`, `estaVacia`, `tamano` (manteniendo alias `enqueue`, `dequeue`, `front`, `tamaño` para no romper `pruebas/Cola.js`).
4. **Actualización de `RegistroClinico.js` y creación de `src/reporte.js` (MR4):**
   - Ahora cada mascota tiene su propia `ListaEnlazada`.
   - `src/reporte.js` calcula totales de Lola (`$275.000`), Toby (`$265.000`) y Mía (`$280.000`), buscando dinámicamente la última vacuna o devolviendo `'sin registro'`.
5. **Actualización de `Recepcion.js`, `Editor.js` y `src/simulacion.js` (MR6, MR7, MR8):**
   - `Recepcion` soporta `registrarLlegada(turno)` además de `registrar(mascota, urgencia)`.
   - `Editor` trabaja sobre `ListaEnlazada` real a través de `RegistroClinico` y soporta callbacks o valores en `eliminar(mascota, condicion)`.
   - `src/simulacion.js` simula reloj por eventos con los 7 pacientes originales de MR6 (Toby 08:00, Max 08:05, Luna 08:10, Simón 08:20, Kira 08:25, Nala 08:40, Rocky 09:00), turnos de 20 min, cálculo de promedios (`8.33 min` urgencias, `58.75 min` generales), corrección de error en turno 2 con `deshacer()`, validación de sala vacía e historiales finales.
6. **Creación de `src/dominio/Catalogo.js` (MR9, MR10):**
   - Métodos recursivos `contarServicios`, `listarServicios`, `calcularProfundidad`, `recorrerCatalogo`, `buscarServicio`, `rutaDeServicio`, `serviciosEnRango`, `calcularTotalBruto`, `precioPaquete` (descuento del 10 % aplicado una única vez al total: `$780.000` → `$702.000`).
7. **Demostración, pruebas y benchmarks (MR12):**
   - `demo.js` (5 secciones).
   - `pruebas/todo.js` (13 pruebas con salida `OK` / `FALLA`, resultado `13/13 OK`).
   - `pruebas/benchmarks.js` (mediciones reproducibles con 100.000 turnos y 100.000 nodos).
8. **Documentación completa:** `README.MD`, `bitacora.md` (restaurando diagramas de `15c1646` y completando los 12 MiniRetos), `MATRIZ_CUMPLIMIENTO_RIWI.md`, `REPORTE_FINAL_PATITAS.md` y esta guía.

---

## PARTE C — EXPLICACIÓN MÓDULO POR MÓDULO DEL CÓDIGO

### 1. `src/estructuras/Nodo.js`
- **Responsabilidad:** Unidad elemental que guarda un dato y el enlace al siguiente nodo.
- **Clase:** `Nodo`
- **Propiedades:** `dato` (cualquier valor u objeto), `siguiente` (inicializado en `null`).
- **Relación:** Es usado por `ListaEnlazada` y `Cola`.
- **Complejidad:** Construcción $O(1)$.
- **Por qué se eligió:** Permite construir estructuras dinámicas enlazadas sin depender de memoria contigua ni desplazamientos de arreglo.

### 2. `src/estructuras/ListaEnlazada.js`
- **Responsabilidad:** Colección dinámica ordenada con inserción en extremos en $O(1)$, edición intermedia y operaciones recursivas.
- **Clase:** `ListaEnlazada`
- **Propiedades:** `cabeza` (`Nodo|null`), `cola` (`Nodo|null`), `tamaño` (con getter/setter `tamano`).
- **Métodos principales:**
  - `agregarAlFinal(dato)` / `agregarAlInicio(dato)`: $O(1)$, devuelve `undefined`.
  - `buscar(condicion)`: recibe función callback o valor; devuelve el primer `dato` que cumpla o `null` ($O(n)$).
  - `insertarDespuesDe(condicion, dato)`: inserta después del primer nodo que cumpla; actualiza `cola` si coincide con el último; devuelve `true` o `false` ($O(n)$).
  - `eliminar(condicion)`: elimina la primera coincidencia usando `anterior` y `actual`; devuelve el dato eliminado o `null` ($O(n)$).
  - `eliminarConPosicion(condicion)` / `insertarEnPosicion(dato, posicion)`: permiten a `Editor` deshacer/rehacer manteniendo la posición exacta del nodo.
  - `recorrer(callback)`, `aArreglo()`, `estaVacia()`, `obtenerTamano()`, `obtenerTamaño()`.
  - Recursivos: `tamanoRecursivo()`, `costoTotalRecursivo()`, `buscarRecursivo(condicion)`, `imprimirAlReves()`.
- **Casos especiales:** Lista vacía (`cabeza === null && cola === null`), un único nodo (`cabeza === cola`), eliminar cabeza, eliminar cola, eliminar inexistente (`null`), desbordamiento en listas de ~100.000 nodos con métodos recursivos.

### 3. `src/estructuras/Cola.js`
- **Responsabilidad:** Sala de espera FIFO (primero en llegar, primero en salir).
- **Clase:** `Cola`
- **Propiedades:** `frente` (`Nodo|null`), `final` (`Nodo|null`), `cantidad` (`number`).
- **Métodos:** `encolar(dato)` ($O(1)$), `desencolar()` ($O(1)$, devuelve dato o `null`), `verFrente()` ($O(1)$), `estaVacia()` ($O(1)$), `tamano()` ($O(1)$), más alias `enqueue`, `dequeue`, `front`, `tamaño`.
- **Casos especiales:** Al desencolar el último nodo, `frente` pasa a `null` y explícitamente se asigna `this.final = null`.
- **Por qué se eligió:** A diferencia de `Array.shift()` ($O(n)$), desencolar moviendo el puntero `frente` cuesta $O(1)$ real.

### 4. `src/estructuras/Pila.js`
- **Responsabilidad:** Almacenar acciones reversibles con principio LIFO (último en entrar, primero en salir).
- **Clase:** `Pila`
- **Propiedades:** `elementos` (arreglo usado solo por su extremo final).
- **Métodos:** `apilar(dato)` ($O(1)$), `desapilar()` ($O(1)$, devuelve dato o `null`), `verTope()` ($O(1)$), `estaVacia()`, `tamaño()`, `tamano()`.
- **Casos especiales:** Desapilar o consultar tope en pila vacía devuelve `null`.

### 5. `src/dominio/RegistroClinico.js`
- **Responsabilidad:** Administrar un diccionario de historiales clínicos donde cada mascota tiene su propia `ListaEnlazada`.
- **Clase:** `RegistroClinico`
- **Propiedades:** `historiales` (objeto mapa `{ [mascota]: ListaEnlazada }`).
- **Métodos:** `registrarAtencion(mascota, atencion)`, `agregar(mascota, atencion)`, `eliminar(mascota, condicion)`, `insertar(mascota, atencion, posicion)`, `consultar(mascota)` (retorna arreglo via `aArreglo()`), `obtenerLista(mascota)`, `obtenerMascotas()`.

### 6. `src/dominio/Recepcion.js`
- **Responsabilidad:** Coordinar dos colas de espera (`urgencias` y `generales`) dando prioridad a urgencias y respetando FIFO interno.
- **Clase:** `Recepcion`
- **Propiedades:** `urgencias` (`Cola`), `generales` (`Cola`).
- **Métodos:** `registrarLlegada(turno)`, `registrar(mascota, urgencia)`, `llamarSiguiente()` (devuelve el siguiente o `null`), `verSiguiente()`, `tamaño()`, `tamano()`.

### 7. `src/dominio/Editor.js`
- **Responsabilidad:** Aplicar cambios al historial clínico con soporte de `deshacer()` y `rehacer()`.
- **Clase:** `Editor`
- **Propiedades:** `registro` (`RegistroClinico`), `pilaDeshacer` (`Pila`), `pilaRehacer` (`Pila`).
- **Métodos:** `agregar(mascota, atencion)`, `eliminar(mascota, condicion)`, `deshacer()`, `rehacer()`, `mostrarHistorial(mascota)`.
- **Regla clave:** Cualquier `agregar` o `eliminar` nuevo reinicia `this.pilaRehacer = new Pila()` porque invalida la rama de rehacer anterior.

### 8. `src/dominio/Catalogo.js`
- **Responsabilidad:** Gestionar el árbol jerárquico de categorías, subcategorías y servicios usando recursividad.
- **Clase:** `Catalogo` (y función `crearCatalogoBase()`).
- **Métodos:** `contarServicios`, `listarServicios`, `calcularProfundidad`, `recorrerCatalogo`, `buscarServicio`, `rutaDeServicio`, `calcularTotalBruto`, `precioPaquete`, `serviciosEnRango`.
- **Decisión crítica:** `calcularTotalBruto` suma recursivamente sin descuentos y `precioPaquete` aplica `total * 0.9` una sola vez fuera de la recursión.

### 9. Scripts ejecutables (`src/reporte.js`, `src/simulacion.js`, `demo.js`)
- `src/reporte.js`: Construye historiales iniciales (Lola, Toby, Mía), calcula acumulados y busca dinámicamente la última vacunación (`'sin registro'` si no existe).
- `src/simulacion.js`: Simula el reloj cronológico desde `08:00`, registra llegadas cuando corresponde, atiende en turnos de 20 min, corrige un error en el turno 2 con `deshacer()`, calcula promedios y valida sala vacía.
- `demo.js`: Muestra las 5 secciones del sistema Patitas v1.0 en consola.

---

## PARTE D — MAPA DE TEMAS QUE EL ESTUDIANTE DEBE DOMINAR (EN ORDEN DE DEPENDENCIAS)

1. **Variables, tipos primitivos y `null`:** Diferencia entre `undefined`, `null` y objeto vacío `{}`.
2. **Referencias en memoria (Objetos):** Por qué `let a = nodo; let b = a;` apuntan al mismo objeto en memoria y qué pasa al modificar `a.siguiente`.
3. **Ciclos `while` con punteros:** Condición `while (actual !== null)` y avance `actual = actual.siguiente`.
4. **Clases, `constructor` y `this`:** Cómo `this` distingue una instancia de otra (`urgencias` vs `generales`).
5. **Callbacks (funciones pasadas como argumento):** Cómo `recorrer(callback)` o `buscar(condicion)` delegan una regla sin duplicar el ciclo `while`.
6. **Cabeza, Cola e inserción/eliminación en listas enlazadas:** Manejo de `anterior`, `actual`, `actual.siguiente` y casos borde (lista vacía, 1 elemento, extremos).
7. **Principio FIFO y Colas con nodos:** Por qué `frente` y `final` permiten $O(1)$ frente a `Array.shift()` ($O(n)$).
8. **Principio LIFO y Pilas:** Cómo `pilaDeshacer` y `pilaRehacer` invierten operaciones y por qué una nueva acción borra `pilaRehacer`.
9. **Recursividad, caso base y pila de llamadas (Call Stack):** Cómo se apilan y retornan las llamadas, árboles n-arios (`Catalogo`) vs listas lineales, y por qué ocurre `RangeError: Maximum call stack size exceeded`.
10. **Complejidad algorítmica (Tiempo y Espacio):** Diferencia entre $O(1)$, $O(n)$, $O(n^2)$ y cómo las mediciones reales confirman la teoría sin confundir milisegundos con Big O.
11. **Módulos CommonJS (`require`, `module.exports`) y organización de carpetas:** Separar estructuras genéricas (`src/estructuras/`) de reglas del negocio (`src/dominio/`).
12. **Pruebas automatizadas (`node:assert/strict`) y Git básico:** Verificar regresiones y leer `git status` / `git log`.

---

## PARTE E — METODOLOGÍA DE ENSEÑANZA PARA CHATGPT

ChatGPT actuará como **profesor particular paciente y socrático**. En cada sesión deberá seguir estrictamente estos 9 pasos:

1. **Recordatorio breve:** Conectar con la sesión anterior mediante 1 o 2 preguntas rápidas.
2. **Explicación sencilla:** Explicar el concepto en lenguaje cotidiano sin tecnicismos innecesarios.
3. **Ejemplo distinto al proyecto Patitas:** Por ejemplo, vagones de un tren (lista enlazada), fila de un banco (cola), pila de platos (pila), carpetas dentro de carpetas en el computador (recursividad).
4. **Explicación de sintaxis JavaScript:** Mostrar exactamente qué hace `class`, `this`, `=== null`, `callback(actual.dato)`, etc.
5. **Preguntas de comprensión:** Hacer 2 preguntas conceptuales antes de escribir código.
6. **Ejercicio guiado:** Proponer completar un método corto dando solo la firma y pistas paso a paso.
7. **Ejercicio autónomo:** Pedir que implemente un caso o variante por su cuenta sin ver la solución de `patitas-motor`.
8. **Retroalimentación:** Si el estudiante falla, señalar en qué línea o cambio de referencia falló su lógica usando un dibujo ASCII, sin darle el código resuelto de inmediato (usar pistas progresivas).
9. **Repaso final:** No avanzar a la siguiente sesión hasta comprobar que el estudiante puede explicar y escribir la solución por su cuenta.

---

## PARTE F — PLAN DE ESTUDIO DE VACACIONES (8 SESIONES PROGRESIVAS)

### Sesión 1 — Objetos en memoria, `Nodo` y ciclos `while`
- **Objetivo:** Entender referencias y encadenamiento manual de nodos.
- **Conceptos previos:** Variables, objetos, `class`, `null`.
- **Archivo a estudiar:** `src/estructuras/Nodo.js` y `pruebas/nodos.js`.
- **Funciones:** `constructor(dato)` y recorrido `while (actual !== null)`.
- **Explicación esperada:** Dibujar qué ocurre si se cambia `nodo1.siguiente = null`.
- **Ejercicio práctico:** Crear 3 nodos de una playlist musical (`cancion1 -> cancion2 -> cancion3 -> null`) y sumar la duración total en segundos con `while`.
- **Criterio de aprobación:** Explica con sus palabras la diferencia entre `actual` y `actual.siguiente` y resuelve el ejercicio sin usar arreglos.

### Sesión 2 — `ListaEnlazada`: `cabeza`, `cola` e inserciones en $O(1)$
- **Objetivo:** Dominar por qué tener `cola` evita recorrer la lista al insertar al final.
- **Conceptos previos:** Sesión 1.
- **Archivo a estudiar:** `src/estructuras/ListaEnlazada.js` (`agregarAlInicio`, `agregarAlFinal`, `recorrer`).
- **Ejercicio práctico:** Implementar desde cero una lista simple de tareas (`ListaTareas`) con `agregarAlInicio` y `agregarAlFinal` cubriendo lista vacía, 1 nodo y varios nodos.
- **Criterio de aprobación:** Pasa las pruebas equivalentes a `pruebas/lista.js` sin recorrer la lista al insertar.

### Sesión 3 — Búsqueda, inserción intermedia y eliminación (`anterior` y `actual`)
- **Objetivo:** Modificar enlaces en medio o extremos de la cadena sin perder nodos ni romper `cabeza`/`cola`.
- **Conceptos previos:** Sesión 2, callbacks.
- **Archivo a estudiar:** `src/estructuras/ListaEnlazada.js` (`buscar`, `insertarDespuesDe`, `eliminar`).
- **Ejercicio práctico:** Implementar `eliminar(condicion)` sobre una lista de turnos de peluquería probando los 6 casos límite en papel primero.
- **Criterio de aprobación:** Dibuja correctamente los 3 diagramas de eliminación (cabeza, medio, cola) y explica por qué eliminar la cola es $O(n)$.

### Sesión 4 — `Cola` FIFO basada en nodos y comparación $O(1)$ vs $O(n^2)$
- **Objetivo:** Comprender FIFO con `frente` y `final` y por qué `Array.shift()` degrada el rendimiento.
- **Conceptos previos:** Sesiones 1 y 2.
- **Archivo a estudiar:** `src/estructuras/Cola.js`, `pruebas/benchmarks.js`.
- **Ejercicio práctico:** Crear una `ColaImpresion` basada en nodos que limpie `frente` y `final` a `null` al imprimir el último documento.
- **Criterio de aprobación:** Explica por qué `31.46 ms` vs `11155.41 ms` refleja $O(n)$ frente a $O(n^2)$ para 100.000 turnos.

### Sesión 5 — `Recepcion` con prioridades y simulación cronológica *(incluye repaso espaciado de Sesiones 1–3)*
- **Objetivo:** Integrar múltiples colas y simular eventos en el tiempo sin atender antes de la hora de llegada.
- **Conceptos previos:** Sesiones 2, 3 y 4.
- **Archivo a estudiar:** `src/dominio/Recepcion.js`, `src/simulacion.js`.
- **Ejercicio práctico:** Simular una taquilla de cine con fila VIP y fila General donde cada atención tarda 10 minutos, calculando espera promedio.
- **Criterio de aprobación:** Traza manualmente por qué en Patitas Toby entra a las 08:00 aunque Luna sea urgencia (porque Luna llega a las 08:10).

### Sesión 6 — `Pila` LIFO y patrón Deshacer/Rehacer (`Editor`)
- **Objetivo:** Entender cómo dos pilas modelan acciones reversibles y por qué una acción nueva limpia `pilaRehacer`.
- **Conceptos previos:** Sesión 4 (diferencia FIFO vs LIFO), Sesión 3 (`RegistroClinico`).
- **Archivo a estudiar:** `src/estructuras/Pila.js`, `src/dominio/Editor.js`, `pruebas/editor.js`.
- **Ejercicio práctico:** Construir un mini editor de texto con `escribir(palabra)`, `borrarUltima()`, `deshacer()` y `rehacer()` que guarde objetos de acción.
- **Criterio de aprobación:** Ejecuta mentalmente la secuencia de 8 pasos y predice el contenido exacto de ambas pilas en cada paso.

### Sesión 7 — Recursividad en árboles: `Catalogo` y paquetes sin descuento duplicado *(incluye repaso espaciado de Sesión 5)*
- **Objetivo:** Diseñar casos base y pasos recursivos sobre estructuras jerárquicas.
- **Conceptos previos:** Objetos anidados, pila de llamadas.
- **Archivo a estudiar:** `src/dominio/Catalogo.js`.
- **Ejercicio práctico:** Crear un árbol de carpetas con archivos `{ nombre, tamanoKB }` y escribir `contarArchivos(carpeta)`, `tamanoTotal(carpeta)` y `rutaArchivo(carpeta, nombre)`.
- **Criterio de aprobación:** Explica qué ocurriría si se aplicara el 10 % de descuento dentro del retorno recursivo en cada nivel.

### Sesión 8 — Recursividad en listas, límite de pila e integración `v1.0` *(Repaso general)*
- **Objetivo:** Conectar recursividad lineal sobre nodos, entender el desbordamiento de pila y reconstruir una mini demo integradora.
- **Conceptos previos:** Todas las sesiones anteriores.
- **Archivo a estudiar:** `ListaEnlazada.js` (métodos recursivos), `demo.js`, `pruebas/todo.js`.
- **Ejercicio práctico (MiniReto independiente):** Reconstruir desde cero sin mirar el código una versión reducida que integre una lista de pedidos, una cola de cocina con prioridad VIP y un catálogo recursivo de platos con descuento único.
- **Criterio de aprobación:** Supera las preguntas de sustentación de la Parte G sin consultar apuntes.

---

## PARTE G — PREGUNTAS PARA SUSTENTACIÓN

### Bloque del Estudiante (Sin respuestas)

1. En `ListaEnlazada`, ¿por qué `agregarAlFinal` es $O(1)$, mientras que `eliminar` el último nodo (la `cola`) es $O(n)$?
2. ¿Qué pasaría en `ListaEnlazada.eliminar` si eliminamos el único nodo de la lista y olvidamos actualizar `this.cola = null`?
3. En `Cola.js`, ¿por qué cambiar `ListaEnlazada` o `Nodo` logra desencolar en $O(1)$ mientras `Array.prototype.shift()` tarda más de 11 segundos con 100.000 turnos?
4. En `src/simulacion.js`, Luna tiene prioridad `Urgencia` y Toby `General`. ¿Por qué el turno 1 lo atiende Toby y no Luna?
5. En `Editor.js`, ¿por qué al ejecutar una acción nueva (`agregar` o `eliminar`) después de haber usado `deshacer()`, se debe reiniciar `this.pilaRehacer = new Pila()`?
6. En `RegistroClinico.js`, ¿por qué fue necesario cambiar los arreglos `[]` por instancias de `ListaEnlazada`?
7. En `Catalogo.js`, ¿por qué el cálculo del 10 % de descuento en `precioPaquete(categoria)` no se hace dentro de la función recursiva?
8. En `ListaEnlazada.imprimirAlReves(nodo)`, ¿por qué basta mover la línea `mostrar(nodo.dato)` después de la llamada recursiva para invertir el orden sin usar un arreglo auxiliar?
9. En la prueba aislada del MiniReto 11 con 100.000 nodos, ¿por qué falló `costoTotalRecursivo()` pero funcionó `recorrer()`?
10. ¿Qué ventaja arquitectónica aporta dividir `src/` en `src/estructuras/` y `src/dominio/`?

---

### Guía de Respuestas para el Profesor (ChatGPT)

1. **Respuesta esperada:** Al insertar al final ya tenemos la referencia directa `this.cola`, así que solo enlazamos `this.cola.siguiente = nuevoNodo` y movemos `this.cola` ($O(1)$). Al eliminar la cola en una lista **simplemente enlazada**, no existe puntero hacia atrás (`anterior`), por lo que debemos recorrer desde `this.cabeza` hasta encontrar al nodo cuyo `siguiente` sea `this.cola` ($O(n)$).
2. **Respuesta esperada:** `this.cabeza` quedaría en `null` (lista vacía aparentemente), pero `this.cola` seguiría apuntando al nodo eliminado (referencia huérfana/fuga lógica), rompiendo futuras inserciones o comparaciones.
3. **Respuesta esperada:** `Cola.desencolar()` solo reasigna `this.frente = this.frente.siguiente` en tiempo constante $O(1)$. `Array.shift()` quita el índice 0 y debe correr los $n-1$ elementos restantes una posición a la izquierda en cada llamada, haciendo que vaciar 100.000 elementos cueste $O(n^2)$ operaciones.
4. **Respuesta esperada:** Porque Toby llega a las `08:00` cuando el consultorio está libre, y Luna llega a las `08:10`. Una regla de la simulación es no atender a ninguna mascota antes de su hora de llegada ni interrumpir una consulta iniciada. A las `08:20`, cuando Toby termina, Luna ya está esperando y sí toma prioridad sobre Max (que llegó a las `08:05`).
5. **Respuesta esperada:** Porque la línea temporal de ediciones se bifurca: si deshaces una acción y escribes algo distinto, la historia futura antigua ya no corresponde al estado actual. Conservar `pilaRehacer` permitiría re-aplicar acciones sobre un historial incompatible.
6. **Respuesta esperada:** Para cumplir la arquitectura basada en nodos exigida por Riwi (MR4), unificar las operaciones de búsqueda/eliminación de MR3 y poder ejecutar directamente los métodos recursivos de MR11 (`tamanoRecursivo`, `costoTotalRecursivo`, etc.) sobre los nodos del historial de cada mascota.
7. **Respuesta esperada:** Porque si se aplicara el 10 % en cada retorno recursivo (en cada subcategoría), los servicios de niveles profundos recibirían múltiples descuentos compuestos (por ejemplo $0.9 \times 0.9 \times 0.9$), dando un precio erróneo en lugar del 10 % sobre el total bruto (`$780.000 -> $702.000`).
8. **Respuesta esperada:** Por la naturaleza LIFO de la pila de llamadas (recursión post-orden): primero se apilan las llamadas hasta el caso base (`null`), y solo cuando las llamadas empiezan a retornar desde el último nodo hacia el primero se ejecuta `mostrar(nodo.dato)`.
9. **Respuesta esperada:** Cada llamada recursiva crea un marco en la pila de llamadas (Call Stack) del motor V8; 100.000 llamadas anidadas exceden la memoria reservada para el stack y lanzan `RangeError: Maximum call stack size exceeded`. `recorrer()` usa un ciclo `while` con una sola variable `actual`, manteniendo espacio auxiliar $O(1)$.
10. **Respuesta esperada:** Separa las estructuras de datos reutilizables e independientes del negocio (`Nodo`, `ListaEnlazada`, `Cola`, `Pila`) de la lógica clínica veterinaria (`RegistroClinico`, `Recepcion`, `Editor`, `Catalogo`), facilitando mantenimiento y pruebas unitarias.

---

## PARTE H — CONTINUIDAD DEL PROYECTO

- **Estado final:** Completo y verificado en los 12 MiniRetos (con limitación documental explícita en MR4 sobre desgloses de Toby/Mía para cuadrar montos oficiales).
- **Versión:** `Patitas v1.0`.
- **Dependencias:** Ninguna externa (Node.js puro y `node:assert/strict`).
- **Comandos clave:**
  - `node demo.js` (demostración de 5 secciones).
  - `node pruebas/todo.js` (13 pruebas automatizadas: `13 OK`, `0 FALLA`).
  - `node src/simulacion.js` (simulación clínica v0.2).
  - `node src/reporte.js` (reporte clínico v0.1).
  - `node pruebas/benchmarks.js` (mediciones de 100.000 elementos).
- **Archivos esenciales:** `src/estructuras/*`, `src/dominio/*`, `src/reporte.js`, `src/simulacion.js`, `demo.js`, `pruebas/todo.js`, `README.MD`, `bitacora.md`, `MATRIZ_CUMPLIMIENTO_RIWI.md`, `REPORTE_FINAL_PATITAS.md`.
- **Limitaciones y advertencias:** Desbordamiento de pila esperado en recursividad lineal con 100.000 nodos (aislado en pruebas); `Editor.deshacer()` sobre `agregar` elimina la primera coincidencia si hubiera objetos/textos idénticos repetidos en una misma mascota.
- **Recomendación para vacaciones:** Estudiar en orden las 8 sesiones de la Parte F escribiendo código a mano en una carpeta aparte de práctica antes de revisar `src/`.

---

### PROMPT DE CONTINUIDAD PARA CHATGPT

```text
Hola ChatGPT. Soy estudiante de Riwi y quiero que seas mi profesor particular durante vacaciones para dominar todo mi proyecto en JavaScript llamado "Patitas v1.0" (estructuras de datos, POO, recursividad y complejidad).

Acabo de adjuntarte (o te voy a compartir) los archivos del proyecto y especialmente la guía "documentacion/GUIA_PARA_CHATGPT_VACACIONES.md", donde Gemini Antigravity documentó cómo estaba el proyecto originalmente, qué corrigió, cómo funciona cada módulo y el plan de 8 sesiones.

Reglas estrictas para nuestras clases:
1. Sigue la metodología de la Parte E de la guía: recordatorio breve, explicación sencilla, un ejemplo distinto a una clínica veterinaria, explicación de sintaxis JS, preguntas de comprensión, ejercicio guiado, ejercicio autónomo, retroalimentación con pistas progresivas y repaso final.
2. NO me des las soluciones completas de los ejercicios de inmediato; guíame con pistas y diagramas ASCII cuando me equivoque.
3. No avances a la siguiente sesión hasta comprobar que realmente comprendí el concepto y pude escribir el código por mi cuenta.
4. Al final de las 8 sesiones, evalúame con las preguntas de sustentación de la Parte G usando la guía del profesor para calificar mis respuestas.

Por favor confirma que recibiste el contexto y empecemos hoy por la Sesión 1 (Objetos en memoria, Nodo y ciclos while) haciéndome las primeras preguntas diagnósticas.
```
