const ListaEnlazada = require('./ListaEnlazada');

class Cola {
    constructor() {
        this.lista = new ListaEnlazada();
    }

    enqueue(dato) {
        this.lista.agregarAlFinal(dato);
    }

    dequeue() {
        if (this.estaVacia()) {
            return null;
        }

        let dato = this.lista.cabeza.dato;

        this.lista.cabeza = this.lista.cabeza.siguiente;
        this.lista.tamaño--;

        if (this.lista.estaVacia()) {
            this.lista.cola = null;
        }

        return dato;
    }

    front() {
        if (this.estaVacia()) {
            return null;
        }

        return this.lista.cabeza.dato;
    }

    estaVacia() {
        return this.lista.estaVacia();
    }

    tamaño() {
        return this.lista.obtenerTamaño();
    }
}

module.exports = Cola;