const Cola = require('./Cola');

class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.generales = new Cola();
    }

    registrar(mascota, urgencia) {
        if (urgencia === true) {
            this.urgencias.enqueue(mascota);
        } else {
            this.generales.enqueue(mascota);
        }
    }

    llamarSiguiente() {
        if (this.urgencias.estaVacia() === false) {
            let mascota = this.urgencias.dequeue();
            return mascota;

        } else if (this.generales.estaVacia() === false) {
            let mascota = this.generales.dequeue();
            return mascota;

        } else {
            return null;
        }
    }

    verSiguiente() {
        if (this.urgencias.estaVacia() === false) {
            let mascota = this.urgencias.front();
            return mascota;

        } else if (this.generales.estaVacia() === false) {
            let mascota = this.generales.front();
            return mascota;

        } else {
            return null;
        }
    }

    tamaño() {
        let cantidadUrgencias = this.urgencias.tamaño();
        let cantidadGenerales = this.generales.tamaño();

        let total = cantidadUrgencias + cantidadGenerales;

        return total;
    }

    
}

module.exports = Recepcion;