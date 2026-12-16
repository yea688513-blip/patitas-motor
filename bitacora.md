# Bitácora: lista enlazada de atenciones veterinarias

## Estructura de la lista

Cada atención se guarda en un nodo. El campo `siguiente` conecta un nodo con el próximo, y `null` marca el final de la lista. La variable `cabeza` apunta al primer nodo.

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

El recorrido comienza en `cabeza`, procesa el nodo actual y avanza usando `actual = actual.siguiente`. Se detiene cuando `actual` vale `null`. Con los tres nodos conectados, el costo total recorrido es **$275.000**.

## Simulación: pérdida del primer enlace

Para romper la conexión entre el primer y el segundo nodo, se asigna `null` al campo `siguiente` del primer nodo:

```js
atencion1.siguiente = null;
```

La lista accesible desde `cabeza` queda así:

```text
cabeza
  │
  ▼
┌───────────────────────────┐
│ Nodo 1                    │
│ Vacunación · 02/02        │
│ costo: $85.000            │
└───────────────────────────┘
  │ siguiente
  ▼
 null

┌───────────────────────────┐     siguiente     ┌───────────────────────────┐
│ Nodo 2                    │ ─────────────────▶│ Nodo 3                    │ ──▶ null
│ Control de peso · 15/03   │                   │ Limpieza dental · 20/05   │
│ costo: $40.000            │                   │ costo: $150.000           │
└───────────────────────────┘                   └───────────────────────────┘
   (ya no se alcanza desde cabeza)
```

### ¿Qué ocurre durante el recorrido?

1. Se empieza en `cabeza`, que todavía apunta al nodo de vacunación.
2. Se procesa ese nodo y se consulta su campo `siguiente`.
3. Como ahora contiene `null`, el ciclo termina.

Por eso, el recorrido solo visita la primera atención y el cálculo del costo suma **$85.000**. Los nodos de control de peso y limpieza dental siguen existiendo, y conservan su enlace entre ellos, pero ya no se pueden visitar comenzando desde `cabeza`: se perdió la referencia que permitía llegar al nodo 2. Esto muestra que en una lista enlazada cada conexión es necesaria para mantener accesibles los nodos siguientes.

---

## Diseño de `ListaEnlazada`: cambios de referencias en los 6 casos

### A. `agregarAlFinal(dato)`

#### 1. Lista vacía (`tamanio === 0`)
- **Antes:** `cabeza = null`, `cola = null`, `tamanio = 0`.
- **Cambio de referencias:** `cabeza` y `cola` pasan a apuntar al `nuevoNodo`, cuyo `siguiente` es `null`.

```text
Antes:  cabeza ──▶ null      cola ──▶ null

Después:
        cabeza ──┐
                 ▼
              [ A ] ──▶ null
                 ▲
        cola  ───┘    (tamanio = 1)
```

#### 2. Lista con un nodo (`tamanio === 1`)
- **Antes:** `cabeza` y `cola` apuntan al mismo nodo `[ A ]`.
- **Cambio de referencias:** `cola.siguiente` apunta al `nuevoNodo` `[ B ]` y luego `cola` avanza hacia `[ B ]`. `cabeza` no cambia.

```text
Antes:  cabeza ──▶ [ A ] ──▶ null
                     ▲
                   cola

Después:
        cabeza ──▶ [ A ] ──▶ [ B ] ──▶ null
                               ▲
                             cola   (tamanio = 2)
```

#### 3. Lista con varios nodos (`tamanio >= 2`)
- **Antes:** `cabeza` apunta a `[ A ]` y `cola` apunta al último nodo `[ B ]`.
- **Cambio de referencias:** `cola.siguiente` apunta a `[ C ]` y luego `cola` se actualiza a `[ C ]`. No se recorre la lista.

```text
Antes:  cabeza ──▶ [ A ] ──▶ [ B ] ──▶ null
                               ▲
                             cola

Después:
        cabeza ──▶ [ A ] ──▶ [ B ] ──▶ [ C ] ──▶ null
                                         ▲
                                       cola   (tamanio = 3)
```

---

### B. `agregarAlInicio(dato)`

#### 4. Lista vacía (`tamanio === 0`)
- **Antes:** `cabeza = null`, `cola = null`, `tamanio = 0`.
- **Cambio de referencias:** igual que al agregar al final en lista vacía, `cabeza` y `cola` apuntan al único nodo `[ A ]`.

```text
Antes:  cabeza ──▶ null      cola ──▶ null

Después:
        cabeza ──┐
                 ▼
              [ A ] ──▶ null
                 ▲
        cola  ───┘    (tamanio = 1)
```

#### 5. Lista con un nodo (`tamanio === 1`)
- **Antes:** `cabeza` y `cola` apuntan a `[ B ]`.
- **Cambio de referencias:** `nuevoNodo.siguiente` apunta a `cabeza` (`[ B ]`) y luego `cabeza` pasa a apuntar a `nuevoNodo` (`[ A ]`). `cola` permanece en `[ B ]`.

```text
Antes:  cabeza ──▶ [ B ] ──▶ null
                     ▲
                   cola

Después:
        cabeza ──▶ [ A ] ──▶ [ B ] ──▶ null
                               ▲
                             cola   (tamanio = 2)
```

#### 6. Lista con varios nodos (`tamanio >= 2`)
- **Antes:** `cabeza` apunta a `[ B ]` y `cola` apunta a `[ C ]`.
- **Cambio de referencias:** `nuevoNodo.siguiente` apunta a `cabeza` (`[ B ]`) y luego `cabeza` se actualiza a `[ A ]`. `cola` no cambia.

```text
Antes:  cabeza ──▶ [ B ] ──▶ [ C ] ──▶ null
                               ▲
                             cola

Después:
        cabeza ──▶ [ A ] ──▶ [ B ] ──▶ [ C ] ──▶ null
                                         ▲
                                       cola   (tamanio = 3)
```

---

## Análisis de complejidad de `ListaEnlazada`

| Método | Complejidad temporal | Complejidad espacial auxiliar | Explicación |
| :--- | :---: | :---: | :--- |
| `constructor()` | $O(1)$ | $O(1)$ | Inicializa tres propiedades (`cabeza`, `cola`, `tamanio`). |
| `agregarAlFinal(dato)` | $O(1)$ | $O(1)$ | Crea un nodo y actualiza `cola.siguiente` y `cola` directamente sin ciclos. |
| `agregarAlInicio(dato)` | $O(1)$ | $O(1)$ | Crea un nodo, enlaza `nuevoNodo.siguiente` a `cabeza` y actualiza `cabeza` sin ciclos. |
| `recorrer(callback)` | $O(n)$ | $O(1)$ | Visita cada uno de los $n$ nodos exactamente una vez con un puntero `actual`. |
| `aArreglo()` | $O(n)$ | $O(n)$ | Usa `recorrer` para visitar los $n$ nodos y construye un arreglo con los $n$ datos. |
| `estaVacia()` | $O(1)$ | $O(1)$ | Compara `this.tamanio === 0` en tiempo constante. |
| `obtenerTamanio()` | $O(1)$ | $O(1)$ | Retorna directamente la propiedad `this.tamanio` sin contar nodos. |

