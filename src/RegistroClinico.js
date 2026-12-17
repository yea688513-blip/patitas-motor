class RegistroClinico {
    constructor() {
        this.historiales = {};
    }

    agregar(mascota, atencion) {
        if (this.historiales[mascota] === undefined) {
            this.historiales[mascota] = [];
        }

        this.historiales[mascota].push(atencion);
    }

    eliminar(mascota, atencion) {
        if (this.historiales[mascota] === undefined) {
            return null;
        }

        let historial = this.historiales[mascota];

        for (let i = 0; i < historial.length; i++) {
            if (historial[i] === atencion) {
                let eliminada = historial.splice(i, 1);

                return {
                    atencion: eliminada[0],
                    posicion: i
                };
            }
        }

        return null;
    }

    insertar(mascota, atencion, posicion) {
        if (this.historiales[mascota] === undefined) {
            this.historiales[mascota] = [];
        }

        this.historiales[mascota].splice(posicion, 0, atencion);
    }

    consultar(mascota) {
        if (this.historiales[mascota] === undefined) {
            return [];
        } else {
            return this.historiales[mascota];
        }
    }
}

module.exports = RegistroClinico;