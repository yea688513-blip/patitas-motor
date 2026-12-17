const Nodo = require('./Nodo');

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamaño = 0;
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

    aArreglo() {
        const datos = [];
        this.recorrer((dato) => datos.push(dato));
        return datos;
    }
}

module.exports = ListaEnlazada;
