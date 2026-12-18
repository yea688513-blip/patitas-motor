class Catalogo {
    contarServicios(categoria) {
        if (categoria === null || categoria === undefined) {
            return 0;
        }

        let total = 0;

        if (Array.isArray(categoria.servicios)) {
            total = total + categoria.servicios.length;
        }

        if (Array.isArray(categoria.subcategorias)) {
            for (let i = 0; i < categoria.subcategorias.length; i++) {
                total = total + this.contarServicios(categoria.subcategorias[i]);
            }
        }

        return total;
    }

    listarServicios(categoria) {
        if (categoria === null || categoria === undefined) {
            return [];
        }

        const resultado = [];

        if (Array.isArray(categoria.servicios)) {
            for (let i = 0; i < categoria.servicios.length; i++) {
                resultado.push(categoria.servicios[i]);
            }
        }

        if (Array.isArray(categoria.subcategorias)) {
            for (let i = 0; i < categoria.subcategorias.length; i++) {
                const serviciosSub = this.listarServicios(categoria.subcategorias[i]);
                for (let j = 0; j < serviciosSub.length; j++) {
                    resultado.push(serviciosSub[j]);
                }
            }
        }

        return resultado;
    }

    calcularProfundidad(categoria) {
        if (categoria === null || categoria === undefined) {
            return 0;
        }

        if (!Array.isArray(categoria.subcategorias) || categoria.subcategorias.length === 0) {
            return 1;
        }

        let maxSub = 0;

        for (let i = 0; i < categoria.subcategorias.length; i++) {
            const profundidadSub = this.calcularProfundidad(categoria.subcategorias[i]);
            if (profundidadSub > maxSub) {
                maxSub = profundidadSub;
            }
        }

        return 1 + maxSub;
    }

    recorrerCatalogo(categoria, callback, nivel = 0) {
        if (categoria === null || categoria === undefined) {
            return;
        }

        callback(categoria, nivel);

        if (Array.isArray(categoria.subcategorias)) {
            for (let i = 0; i < categoria.subcategorias.length; i++) {
                this.recorrerCatalogo(categoria.subcategorias[i], callback, nivel + 1);
            }
        }
    }

    buscarServicio(categoria, nombre) {
        if (categoria === null || categoria === undefined) {
            return null;
        }

        if (Array.isArray(categoria.servicios)) {
            for (let i = 0; i < categoria.servicios.length; i++) {
                if (categoria.servicios[i].nombre === nombre) {
                    return categoria.servicios[i];
                }
            }
        }

        if (Array.isArray(categoria.subcategorias)) {
            for (let i = 0; i < categoria.subcategorias.length; i++) {
                const encontrado = this.buscarServicio(categoria.subcategorias[i], nombre);
                if (encontrado !== null) {
                    return encontrado;
                }
            }
        }

        return null;
    }

    rutaDeServicio(categoria, nombre) {
        if (categoria === null || categoria === undefined) {
            return null;
        }

        if (Array.isArray(categoria.servicios)) {
            for (let i = 0; i < categoria.servicios.length; i++) {
                if (categoria.servicios[i].nombre === nombre) {
                    return [categoria.nombre];
                }
            }
        }

        if (Array.isArray(categoria.subcategorias)) {
            for (let i = 0; i < categoria.subcategorias.length; i++) {
                const rutaSub = this.rutaDeServicio(categoria.subcategorias[i], nombre);
                if (rutaSub !== null) {
                    return [categoria.nombre].concat(rutaSub);
                }
            }
        }

        return null;
    }

    calcularTotalBruto(categoria) {
        if (categoria === null || categoria === undefined) {
            return 0;
        }

        let total = 0;

        if (Array.isArray(categoria.servicios)) {
            for (let i = 0; i < categoria.servicios.length; i++) {
                total = total + categoria.servicios[i].precio;
            }
        }

        if (Array.isArray(categoria.subcategorias)) {
            for (let i = 0; i < categoria.subcategorias.length; i++) {
                total = total + this.calcularTotalBruto(categoria.subcategorias[i]);
            }
        }

        return total;
    }

    precioPaquete(categoria) {
        const totalBruto = this.calcularTotalBruto(categoria);
        return Math.round(totalBruto * 0.9);
    }

    serviciosEnRango(categoria, min, max) {
        if (categoria === null || categoria === undefined) {
            return [];
        }

        const resultado = [];

        if (Array.isArray(categoria.servicios)) {
            for (let i = 0; i < categoria.servicios.length; i++) {
                const servicio = categoria.servicios[i];
                if (servicio.precio >= min && servicio.precio <= max) {
                    resultado.push(servicio);
                }
            }
        }

        if (Array.isArray(categoria.subcategorias)) {
            for (let i = 0; i < categoria.subcategorias.length; i++) {
                const encontradosSub = this.serviciosEnRango(categoria.subcategorias[i], min, max);
                for (let j = 0; j < encontradosSub.length; j++) {
                    resultado.push(encontradosSub[j]);
                }
            }
        }

        return resultado;
    }
}

function crearCatalogoBase() {
    return {
        nombre: 'Servicios Veterinarios Patitas',
        servicios: [],
        subcategorias: [
            {
                nombre: 'Medicina Preventiva',
                servicios: [
                    { nombre: 'Vacunación', precio: 85000 },
                    { nombre: 'Desparasitación', precio: 50000 }
                ],
                subcategorias: [
                    {
                        nombre: 'Control General',
                        servicios: [
                            { nombre: 'Control de peso', precio: 40000 },
                            { nombre: 'Revisión de piel', precio: 75000 }
                        ],
                        subcategorias: []
                    }
                ]
            },
            {
                nombre: 'Odontología y Cirugía',
                servicios: [
                    { nombre: 'Limpieza dental', precio: 150000 }
                ],
                subcategorias: [
                    {
                        nombre: 'Urgencias Quirúrgicas',
                        servicios: [
                            { nombre: 'Curación de herida', precio: 140000 },
                            { nombre: 'Atención de intoxicación', precio: 240000 }
                        ],
                        subcategorias: []
                    }
                ]
            }
        ]
    };
}

const catalogoInstancia = new Catalogo();

module.exports = Catalogo;
module.exports.Catalogo = Catalogo;
module.exports.crearCatalogoBase = crearCatalogoBase;
module.exports.contarServicios = function (categoria) {
    return catalogoInstancia.contarServicios(categoria);
};
module.exports.listarServicios = function (categoria) {
    return catalogoInstancia.listarServicios(categoria);
};
module.exports.calcularProfundidad = function (categoria) {
    return catalogoInstancia.calcularProfundidad(categoria);
};
module.exports.buscarServicio = function (categoria, nombre) {
    return catalogoInstancia.buscarServicio(categoria, nombre);
};
module.exports.rutaDeServicio = function (categoria, nombre) {
    return catalogoInstancia.rutaDeServicio(categoria, nombre);
};
module.exports.calcularTotalBruto = function (categoria) {
    return catalogoInstancia.calcularTotalBruto(categoria);
};
module.exports.precioPaquete = function (categoria) {
    return catalogoInstancia.precioPaquete(categoria);
};
module.exports.serviciosEnRango = function (categoria, min, max) {
    return catalogoInstancia.serviciosEnRango(categoria, min, max);
};
