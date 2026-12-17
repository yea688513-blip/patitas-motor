const Pila = require('./Pila');
const RegistroClinico = require('./RegistroClinico');

class Editor {
    constructor() {
        this.registro = new RegistroClinico();

        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    agregar(mascota, atencion) {
        this.registro.agregar(mascota, atencion);

        let accion = {
            tipo: 'agregar',
            mascota: mascota,
            atencion: atencion
        };

        this.pilaDeshacer.apilar(accion);
        this.pilaRehacer = new Pila();
    }

    eliminar(mascota, atencion) {
        let resultado = this.registro.eliminar(mascota, atencion);

        if (resultado === null) {
            return null;
        } else {
            let accion = {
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

        let accion = this.pilaDeshacer.desapilar();

        if (accion.tipo === 'agregar') {
            this.registro.eliminar(accion.mascota, accion.atencion);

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

        let accion = this.pilaRehacer.desapilar();

        if (accion.tipo === 'agregar') {
            this.registro.agregar(accion.mascota, accion.atencion);

        } else if (accion.tipo === 'eliminar') {
            this.registro.eliminar(accion.mascota, accion.atencion);
        }

        this.pilaDeshacer.apilar(accion);

        return accion;
    }

    mostrarHistorial(mascota) {
        return this.registro.consultar(mascota);
    }
}

module.exports = Editor;