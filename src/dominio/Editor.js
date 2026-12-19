const Pila = require('../estructuras/Pila');
const RegistroClinico = require('./RegistroClinico');

class Editor {
    constructor(registroExistente) {
        if (registroExistente !== undefined && registroExistente !== null) {
            this.registro = registroExistente;
        } else {
            this.registro = new RegistroClinico();
        }

        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    agregar(mascota, atencion) {
        const posicion = this.registro.registrarAtencion(mascota, atencion);

        const accion = {
            tipo: 'agregar',
            mascota: mascota,
            atencion: atencion,
            posicion: posicion
        };

        this.pilaDeshacer.apilar(accion);
        this.pilaRehacer = new Pila();
    }

    eliminar(mascota, condicion) {
        const resultado = this.registro.eliminar(mascota, condicion);

        if (resultado === null) {
            return null;
        } else {
            const accion = {
                tipo: 'eliminar',
                mascota: mascota,
                atencion: resultado.atencion,
                posicion: resultado.posicion
            };

            this.pilaDeshacer.apilar(accion);
            this.pilaRehacer = new Pila();

            return resultado.atencion;
        }
    }

    deshacer() {
        if (this.pilaDeshacer.estaVacia() === true) {
            return null;
        }

        const accion = this.pilaDeshacer.desapilar();

        if (accion.tipo === 'agregar') {
            this.registro.eliminarEnPosicion(accion.mascota, accion.posicion);
        } else if (accion.tipo === 'eliminar') {
            this.registro.insertar(
                accion.mascota,
                accion.atencion,
                accion.posicion
            );
        }

        this.pilaRehacer.apilar(accion);

        return accion;
    }

    rehacer() {
        if (this.pilaRehacer.estaVacia() === true) {
            return null;
        }

        const accion = this.pilaRehacer.desapilar();

        if (accion.tipo === 'agregar') {
            this.registro.insertar(
                accion.mascota,
                accion.atencion,
                accion.posicion
            );
        } else if (accion.tipo === 'eliminar') {
            this.registro.eliminarEnPosicion(accion.mascota, accion.posicion);
        }

        this.pilaDeshacer.apilar(accion);

        return accion;
    }

    mostrarHistorial(mascota) {
        return this.registro.consultar(mascota);
    }
}

module.exports = Editor;
