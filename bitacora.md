# Bitácora de Desarrollo — Patitas Motor (v0.2)

## Resumen de avance

1. **Verificación inicial (Fase 1):**
   - Se ejecutaron las pruebas existentes (`nodos.js`, `lista.js`, `Cola.js`, `recepcion.js`, `editor.js`).
   - Se detectó un error de nombre en `pruebas/lista.js` (`obtenerTamanio` y `tamanio` en lugar de `obtenerTamaño` y `tamaño` con `ñ`).
   - Se corrigió `pruebas/lista.js` y todas las pruebas existentes pasaron sin errores.

2. **Simulación Veterinaria — Minireto 8 (Fase 2):**
   - Se creó `src/simulacion.js` con 7 atenciones (`Firulais`, `Luna`, `Max`, `Rocky`, `Milo`, `Nala`, `Toby`).
   - Se respetó la prioridad de urgencias y el orden FIFO dentro de cada nivel (`Luna`, `Rocky`, `Nala` primero; luego `Firulais`, `Max`, `Milo`, `Toby`).
   - Se simuló un error de registro en el turno 3 (atención de `Nala` registrada por error en `Firulais`), se corrigió con `editor.deshacer()` y se registró correctamente en `Nala`.
   - Se mostraron orden de atención, horas, tiempos de espera, historial final por mascota y verificación de recepción vacía (`null`).

3. **Pruebas automatizadas (Fase 3):**
   - Se creó `pruebas/pruebasAutomatizadas.js` cubriendo Cola FIFO, prioridad de urgencias, Pila LIFO, deshacer/rehacer e integración de la simulación.
   - Resultado: **5/5 pruebas superadas**.

4. **Documentación (Fase 4):**
   - Se actualizaron `README.MD` y `bitacora.md` con la estructura del proyecto, instrucciones de ejecución, resultados reales, trazas, cálculo manual y tabla de estructuras.

---

## Trazas de colas y pilas en la simulación

### 1. Trazas de colas (`Recepcion`)

Al finalizar el registro de las 7 mascotas:
- **Cola `urgencias` (FIFO):** `[Luna, Rocky, Nala]`
- **Cola `generales` (FIFO):** `[Firulais, Max, Milo, Toby]`

Orden de atención (`llamarSiguiente()`):
1. Sale `Luna` de `urgencias` → `urgencias: [Rocky, Nala]`, `generales: [Firulais, Max, Milo, Toby]`
2. Sale `Rocky` de `urgencias` → `urgencias: [Nala]`, `generales: [Firulais, Max, Milo, Toby]`
3. Sale `Nala` de `urgencias` → `urgencias: []`, `generales: [Firulais, Max, Milo, Toby]`
4. Sale `Firulais` de `generales` → `generales: [Max, Milo, Toby]`
5. Sale `Max` de `generales` → `generales: [Milo, Toby]`
6. Sale `Milo` de `generales` → `generales: [Toby]`
7. Sale `Toby` de `generales` → `generales: []`
8. Llamada extra con sala vacía → devuelve `null` sin fallar.

### 2. Traza de pilas en la corrección con `deshacer()` (`Editor`)

En el turno 3 (atención `"Fractura en pata"`):
1. **Error:** `editor.agregar('Firulais', 'Fractura en pata')`
   - `pilaDeshacer`: `[..., { tipo: 'agregar', mascota: 'Firulais', atencion: 'Fractura en pata' }]`
   - `pilaRehacer`: `[]`
2. **Corrección:** `editor.deshacer()`
   - Se desapila la acción de `Firulais` y se elimina `"Fractura en pata"` de su historial.
   - `pilaRehacer`: `[{ tipo: 'agregar', mascota: 'Firulais', atencion: 'Fractura en pata' }]`
3. **Registro correcto:** `editor.agregar('Nala', 'Fractura en pata')`
   - Se agrega `"Fractura en pata"` al historial de `Nala`.
   - `pilaDeshacer` registra la nueva acción y `pilaRehacer` se reinicia a `[]`.

---

## Cálculo manual de la simulación

Inicio del reloj de atención: **08:00** (480 min).

| Turno | Mascota | Prioridad | Llegada | Hora atención | Espera (min) | Duración (min) | Fin atención |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| 1 | Luna | Urgencia | 08:05 | 08:05 | 0 | 20 | 08:25 |
| 2 | Rocky | Urgencia | 08:15 | 08:25 | 10 | 25 | 08:50 |
| 3 | Nala | Urgencia | 08:25 | 08:50 | 25 | 20 | 09:10 |
| 4 | Firulais | General | 08:00 | 09:10 | 70 | 15 | 09:25 |
| 5 | Max | General | 08:10 | 09:25 | 75 | 15 | 09:40 |
| 6 | Milo | General | 08:20 | 09:40 | 80 | 15 | 09:55 |
| 7 | Toby | General | 08:30 | 09:55 | 85 | 15 | 10:10 |

---

## Tabla de estructuras del motor

| Estructura | Principio | Uso en Patitas | Complejidad de operaciones principales |
| :--- | :--- | :--- | :--- |
| `ListaEnlazada` (`Nodo`) | Secuencial (enlazado por referencias) | Base de almacenamiento de nodos y recorridos | `agregarAlInicio` / `agregarAlFinal`: $O(1)$; `recorrer` / `aArreglo`: $O(n)$ |
| `Cola` | FIFO (primero en entrar, primero en salir) | Manejo de turnos en sala de espera | `enqueue`: $O(1)$ amortizado; `dequeue`: $O(n)$ (`shift`); `front` / `tamaño`: $O(1)$ |
| `Recepcion` | FIFO por nivel de prioridad | Priorizar urgencias sobre consultas generales | `registrar` / `verSiguiente` / `tamaño`: $O(1)$; `llamarSiguiente`: $O(n)$ por `dequeue` |
| `Pila` | LIFO (último en entrar, primero en salir) | Historial de acciones para deshacer y rehacer | `apilar` / `desapilar` / `verTope` / `tamaño`: $O(1)$ |
| `RegistroClinico` | Acceso por clave (objeto) y lista por mascota | Guardar el historial de atenciones de cada mascota | `agregar` / `consultar`: $O(1)$; `eliminar` / `insertar`: $O(n)$ |
| `Editor` | LIFO mediante dos pilas (`pilaDeshacer`, `pilaRehacer`) | Controlar agregar, eliminar, deshacer y rehacer | `agregar`: $O(1)$; `eliminar` / `deshacer` / `rehacer`: $O(1)$ o $O(n)$ según eliminación |
