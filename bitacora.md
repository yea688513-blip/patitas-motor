# Bitácora de Desarrollo — Patitas Motor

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
   - Se actualizaron `README.MD` y `bitacora.md` con la estructura del proyecto, instrucciones de ejecución, resultados reales, explicación de FIFO/LIFO, tabla comparativa y complejidad temporal.
