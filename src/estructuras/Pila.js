class Pila {
    constructor() {
        this.elementos = [];
    }

    apilar(dato) {
        this.elementos.push(dato);
    }

    desapilar() {
        if (this.estaVacia() === true) {
            return null;
        } else {
            let dato = this.elementos.pop();
            return dato;
        }
    }

    verTope() {
        if (this.estaVacia() === true) {
            return null;
        } else {
            let posicion = this.elementos.length - 1;
            return this.elementos[posicion];
        }
    }

    estaVacia() {
        if (this.elementos.length === 0) {
            return true;
        } else {
            return false;
        }
    }

    tamaño() {
        return this.elementos.length;
    }

    tamano() {
        return this.elementos.length;
    }
}

module.exports = Pila;
