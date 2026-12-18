const Nodo = require('./Nodo');

class Cola {
    constructor() {
        this.frente = null;
        this.final = null;
        this.cantidad = 0;
    }

    encolar(dato) {
        const nuevoNodo = new Nodo(dato);

        if (this.estaVacia()) {
            this.frente = nuevoNodo;
            this.final = nuevoNodo;
        } else {
            this.final.siguiente = nuevoNodo;
            this.final = nuevoNodo;
        }

        this.cantidad++;
    }

    desencolar() {
        if (this.estaVacia()) {
            return null;
        }

        const dato = this.frente.dato;
        this.frente = this.frente.siguiente;
        this.cantidad--;

        if (this.frente === null) {
            this.final = null;
        }

        return dato;
    }

    verFrente() {
        if (this.estaVacia()) {
            return null;
        }

        return this.frente.dato;
    }

    estaVacia() {
        return this.cantidad === 0;
    }

    tamano() {
        return this.cantidad;
    }

    tamaño() {
        return this.cantidad;
    }

    enqueue(dato) {
        this.encolar(dato);
    }

    dequeue() {
        return this.desencolar();
    }

    front() {
        return this.verFrente();
    }
}

module.exports = Cola;
