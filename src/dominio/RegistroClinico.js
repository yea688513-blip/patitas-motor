const ListaEnlazada = require('../estructuras/ListaEnlazada');

class RegistroClinico {
    constructor() {
        this.historiales = {};
    }

    registrarAtencion(mascota, atencion) {
        if (this.historiales[mascota] === undefined) {
            this.historiales[mascota] = new ListaEnlazada();
        }

        this.historiales[mascota].agregarAlFinal(atencion);
        return this.historiales[mascota].obtenerTamano() - 1;
    }

    agregar(mascota, atencion) {
        return this.registrarAtencion(mascota, atencion);
    }

    eliminar(mascota, condicion) {
        if (this.historiales[mascota] === undefined) {
            return null;
        }

        const resultado = this.historiales[mascota].eliminarConPosicion(condicion);

        if (resultado === null) {
            return null;
        }

        return {
            atencion: resultado.dato,
            posicion: resultado.posicion
        };
    }

    eliminarEnPosicion(mascota, posicion) {
        if (this.historiales[mascota] === undefined) {
            return null;
        }

        return this.historiales[mascota].eliminarEnPosicion(posicion);
    }

    insertar(mascota, atencion, posicion) {
        if (this.historiales[mascota] === undefined) {
            this.historiales[mascota] = new ListaEnlazada();
        }

        this.historiales[mascota].insertarEnPosicion(atencion, posicion);
    }

    consultar(mascota) {
        if (this.historiales[mascota] === undefined) {
            return [];
        }

        return this.historiales[mascota].aArreglo();
    }

    obtenerLista(mascota) {
        if (this.historiales[mascota] === undefined) {
            return null;
        }

        return this.historiales[mascota];
    }

    obtenerMascotas() {
        return Object.keys(this.historiales);
    }
}

module.exports = RegistroClinico;
