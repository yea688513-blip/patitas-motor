const Nodo = require('./Nodo');

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamaño = 0;
    }

    get tamano() {
        return this.tamaño;
    }

    set tamano(valor) {
        this.tamaño = valor;
    }

    _cumpleCondicion(dato, condicion) {
        if (typeof condicion === 'function') {
            return Boolean(condicion(dato));
        }
        return dato === condicion;
    }

    agregarAlFinal(dato) {
        const nuevoNodo = new Nodo(dato);

        if (this.estaVacia()) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            this.cola.siguiente = nuevoNodo;
            this.cola = nuevoNodo;
        }

        this.tamaño++;
    }

    agregarAlInicio(dato) {
        const nuevoNodo = new Nodo(dato);

        if (this.estaVacia()) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            nuevoNodo.siguiente = this.cabeza;
            this.cabeza = nuevoNodo;
        }

        this.tamaño++;
    }

    buscar(condicion) {
        let actual = this.cabeza;

        while (actual !== null) {
            if (this._cumpleCondicion(actual.dato, condicion)) {
                return actual.dato;
            }
            actual = actual.siguiente;
        }

        return null;
    }

    buscarUltimo(condicion) {
        let actual = this.cabeza;
        let ultimoEncontrado = null;

        while (actual !== null) {
            if (this._cumpleCondicion(actual.dato, condicion)) {
                ultimoEncontrado = actual.dato;
            }
            actual = actual.siguiente;
        }

        return ultimoEncontrado;
    }

    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza;

        while (actual !== null) {
            if (this._cumpleCondicion(actual.dato, condicion)) {
                const nuevoNodo = new Nodo(dato);
                nuevoNodo.siguiente = actual.siguiente;
                actual.siguiente = nuevoNodo;

                if (actual === this.cola) {
                    this.cola = nuevoNodo;
                }

                this.tamaño++;
                return true;
            }
            actual = actual.siguiente;
        }

        return false;
    }

    eliminar(condicion) {
        const resultado = this.eliminarConPosicion(condicion);
        if (resultado === null) {
            return null;
        }
        return resultado.dato;
    }

    eliminarConPosicion(condicion) {
        if (this.estaVacia()) {
            return null;
        }

        let anterior = null;
        let actual = this.cabeza;
        let posicion = 0;

        while (actual !== null) {
            if (this._cumpleCondicion(actual.dato, condicion)) {
                if (anterior === null) {
                    this.cabeza = actual.siguiente;
                    if (this.cabeza === null) {
                        this.cola = null;
                    }
                } else {
                    anterior.siguiente = actual.siguiente;
                    if (actual === this.cola) {
                        this.cola = anterior;
                    }
                }

                actual.siguiente = null;
                this.tamaño--;

                return {
                    dato: actual.dato,
                    posicion: posicion
                };
            }

            anterior = actual;
            actual = actual.siguiente;
            posicion++;
        }

        return null;
    }

    insertarEnPosicion(dato, posicion) {
        if (posicion <= 0 || this.estaVacia()) {
            this.agregarAlInicio(dato);
            return;
        }

        if (posicion >= this.tamaño) {
            this.agregarAlFinal(dato);
            return;
        }

        let anterior = this.cabeza;
        let indice = 0;

        while (indice < posicion - 1 && anterior.siguiente !== null) {
            anterior = anterior.siguiente;
            indice++;
        }

        const nuevoNodo = new Nodo(dato);
        nuevoNodo.siguiente = anterior.siguiente;
        anterior.siguiente = nuevoNodo;
        this.tamaño++;
    }

    eliminarEnPosicion(posicion) {
        if (this.estaVacia() || posicion < 0 || posicion >= this.tamaño) {
            return null;
        }

        let anterior = null;
        let actual = this.cabeza;
        let indice = 0;

        while (actual !== null && indice < posicion) {
            anterior = actual;
            actual = actual.siguiente;
            indice++;
        }

        if (actual === null) {
            return null;
        }

        if (anterior === null) {
            this.cabeza = actual.siguiente;
            if (this.cabeza === null) {
                this.cola = null;
            }
        } else {
            anterior.siguiente = actual.siguiente;
            if (actual === this.cola) {
                this.cola = anterior;
            }
        }

        actual.siguiente = null;
        this.tamaño--;

        return actual.dato;
    }

    recorrer(callback) {
        let actual = this.cabeza;
        let i = 0;
        while (actual != null) {
            callback(actual.dato, i);
            actual = actual.siguiente;
            i++;
        }
    }

    estaVacia() {
        return this.tamaño === 0;
    }

    obtenerTamaño() {
        return this.tamaño;
    }

    obtenerTamano() {
        return this.tamaño;
    }

    aArreglo() {
        const datos = [];
        this.recorrer((dato) => datos.push(dato));
        return datos;
    }

    tamanoRecursivo(nodo = this.cabeza) {
        if (nodo === null) {
            return 0;
        }
        return 1 + this.tamanoRecursivo(nodo.siguiente);
    }

    costoTotalRecursivo(nodo = this.cabeza) {
        if (nodo === null) {
            return 0;
        }

        let costo = 0;
        if (nodo.dato !== null && typeof nodo.dato === 'object' && typeof nodo.dato.costo === 'number') {
            costo = nodo.dato.costo;
        }

        return costo + this.costoTotalRecursivo(nodo.siguiente);
    }

    buscarRecursivo(condicion, nodo = this.cabeza) {
        if (nodo === null) {
            return null;
        }

        if (this._cumpleCondicion(nodo.dato, condicion)) {
            return nodo.dato;
        }

        return this.buscarRecursivo(condicion, nodo.siguiente);
    }

    imprimirAlReves(nodo = this.cabeza, mostrar = console.log) {
        if (nodo === null) {
            return;
        }

        this.imprimirAlReves(nodo.siguiente, mostrar);
        mostrar(nodo.dato);
    }
}

module.exports = ListaEnlazada;
