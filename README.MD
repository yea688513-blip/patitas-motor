# Patitas Motor — Sistema de Gestión Veterinaria

Proyecto académico en Node.js que implementa estructuras de datos fundamentales (listas enlazadas, colas y pilas) para gestionar la recepción de mascotas, la atención por prioridad de urgencias y el historial clínico con soporte de deshacer y rehacer.

## Estructura de archivos

```text
patitas-motor/
├── src/
│   ├── Nodo.js              # Nodo básico para listas enlazadas
│   ├── ListaEnlazada.js     # Lista enlazada simple con inserción y recorrido
│   ├── Cola.js              # Cola FIFO basada en arreglo
│   ├── Recepcion.js         # Gestión de turnos (urgencias y consultas generales)
│   ├── Pila.js              # Pila LIFO para historial de acciones
│   ├── RegistroClinico.js   # Almacenamiento de historiales por mascota
│   ├── Editor.js            # Controlador de agregar, eliminar, deshacer y rehacer
│   └── simulacion.js        # Simulación completa de 7 atenciones (Minireto 8)
├── pruebas/
│   ├── nodos.js             # Prueba de nodos y costos
│   ├── lista.js             # Pruebas de ListaEnlazada
│   ├── Cola.js              # Prueba básica de Cola
│   ├── recepcion.js         # Prueba básica de Recepcion
│   ├── editor.js            # Prueba de Editor (deshacer/rehacer)
│   └── pruebasAutomatizadas.js # Suite automatizada (5/5 pruebas)
├── bitacora.md              # Bitácora de desarrollo y resultados
└── README.MD                # Documentación principal del proyecto
```

## Instrucciones de ejecución

### Ejecutar la simulación principal (Minireto 8)

```bash
node src/simulacion.js
```

### Ejecutar las pruebas automatizadas

```bash
node pruebas/pruebasAutomatizadas.js
```

### Ejecutar pruebas individuales

```bash
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/Cola.js
node pruebas/recepcion.js
node pruebas/editor.js
```

## Resultados reales de las pruebas

- `node pruebas/nodos.js`: ejecutada correctamente (total costo de atención: 275000).
- `node pruebas/lista.js`: 7/7 verificaciones superadas (inserción al inicio, al final y recorrido).
- `node pruebas/Cola.js`: ejecutada correctamente.
- `node pruebas/recepcion.js`: ejecutada correctamente (5 mascotas atendidas y sala vacía `null`).
- `node pruebas/editor.js`: ejecutada correctamente (agregar, eliminar, deshacer y rehacer).
- `node pruebas/pruebasAutomatizadas.js`: **5/5 pruebas superadas**:
  - Cola FIFO
  - Prioridad de urgencias en Recepción
  - Pila LIFO
  - Deshacer y rehacer en Editor
  - Integración de la simulación (7 atenciones, corrección con `deshacer()` y recepción vacía)

## Explicación de FIFO y LIFO

- **FIFO (First In, First Out — Primero en entrar, primero en salir):** Es el principio de las **colas** (`Cola.js`). El primer elemento que llega es el primero en ser atendido. En `Recepcion.js`, tanto la cola de urgencias como la cola general respetan FIFO internamente.
- **LIFO (Last In, First Out — Último en entrar, primero en salir):** Es el principio de las **pilas** (`Pila.js`). El último elemento agregado es el primero en salir. Se utiliza en `Editor.js` para `pilaDeshacer` y `pilaRehacer`, permitiendo revertir o rehacer la acción más reciente.

## Tabla comparativa: Listas enlazadas, Pilas y Colas

| Característica | Lista Enlazada (`ListaEnlazada`) | Pila (`Pila`) | Cola (`Cola`) |
| :--- | :--- | :--- | :--- |
| **Principio de acceso** | Secuencial desde la cabeza | LIFO (por el tope) | FIFO (frente y final) |
| **Inserción principal** | Inicio o final | `apilar` (al tope) | `enqueue` (al final) |
| **Eliminación principal** | Por recorrido / referencia | `desapilar` (del tope) | `dequeue` (del frente) |
| **Uso en Patitas** | Base de nodos y recorridos | Deshacer / Rehacer en `Editor` | Turnos en `Recepcion` |

## Complejidad temporal de las operaciones principales

| Estructura | Operación | Complejidad |
| :--- | :--- | :--- |
| `ListaEnlazada` | `agregarAlInicio` / `agregarAlFinal` (con puntero `cola`) | $O(1)$ |
| `ListaEnlazada` | `recorrer` / `aArreglo` | $O(n)$ |
| `Cola` (sobre arreglo) | `enqueue` (`push`) | $O(1)$ amortizado |
| `Cola` (sobre arreglo) | `dequeue` (`shift`) | $O(n)$ |
| `Cola` (sobre arreglo) | `front` / `estaVacia` / `tamaño` | $O(1)$ |
| `Pila` (sobre arreglo) | `apilar` (`push`) / `desapilar` (`pop`) / `verTope` | $O(1)$ |
| `Recepcion` | `registrar` / `verSiguiente` / `tamaño` | $O(1)$ |
| `Recepcion` | `llamarSiguiente` | $O(n)$ por `shift` en `Cola` |
| `Editor` | `agregar` / `deshacer` / `rehacer` | $O(1)$ (o $O(n)$ si `RegistroClinico.eliminar` recorre el historial) |
