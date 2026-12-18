const Cola = require('../src/estructuras/Cola');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');

function medirColaVsArreglo(cantidad) {
    const cola = new Cola();
    const inicioCola = process.hrtime.bigint();
    for (let i = 0; i < cantidad; i++) {
        cola.encolar({ id: i, mascota: 'Mascota' + i });
    }
    while (cola.estaVacia() === false) {
        cola.desencolar();
    }
    const finCola = process.hrtime.bigint();
    const msCola = Number(finCola - inicioCola) / 1000000;

    const arreglo = [];
    const inicioArreglo = process.hrtime.bigint();
    for (let i = 0; i < cantidad; i++) {
        arreglo.push({ id: i, mascota: 'Mascota' + i });
    }
    while (arreglo.length > 0) {
        arreglo.shift();
    }
    const finArreglo = process.hrtime.bigint();
    const msArreglo = Number(finArreglo - inicioArreglo) / 1000000;

    return {
        cantidad: cantidad,
        msCola: Number(msCola.toFixed(2)),
        msArreglo: Number(msArreglo.toFixed(2))
    };
}

function medirListaRecursivaVsIterativa(cantidad) {
    const lista = new ListaEnlazada();
    for (let i = 0; i < cantidad; i++) {
        lista.agregarAlFinal({ costo: 1000 });
    }

    const inicioIterativo = process.hrtime.bigint();
    let totalIterativo = 0;
    lista.recorrer(function (dato) {
        totalIterativo = totalIterativo + dato.costo;
    });
    const finIterativo = process.hrtime.bigint();
    const msIterativo = Number(finIterativo - inicioIterativo) / 1000000;

    let resultadoRecursivo = null;
    let errorRecursivo = null;
    const inicioRecursivo = process.hrtime.bigint();
    try {
        resultadoRecursivo = lista.costoTotalRecursivo();
    } catch (error) {
        errorRecursivo = error.name + ': ' + error.message;
    }
    const finRecursivo = process.hrtime.bigint();
    const msRecursivo = Number(finRecursivo - inicioRecursivo) / 1000000;

    return {
        cantidad: cantidad,
        totalIterativo: totalIterativo,
        msIterativo: Number(msIterativo.toFixed(2)),
        resultadoRecursivo: resultadoRecursivo,
        errorRecursivo: errorRecursivo,
        msRecursivo: Number(msRecursivo.toFixed(2))
    };
}

if (require.main === module) {
    console.log('=== BENCHMARK MINIRETO 5: COLA NODOS VS ARREGLO PUSH/SHIFT (100.000 TURNOS) ===');
    const resCola = medirColaVsArreglo(100000);
    console.log('Cola basada en nodos:', resCola.msCola + ' ms');
    console.log('Arreglo (push + shift):', resCola.msArreglo + ' ms');

    console.log('\n=== BENCHMARK MINIRETO 11: LISTA ITERATIVA VS RECURSIVA (100.000 NODOS) ===');
    const resLista = medirListaRecursivaVsIterativa(100000);
    console.log('Recorrido iterativo:', resLista.msIterativo + ' ms | Total:', resLista.totalIterativo);
    if (resLista.errorRecursivo !== null) {
        console.log('Recorrido recursivo falló con:', resLista.errorRecursivo);
    } else {
        console.log('Recorrido recursivo:', resLista.msRecursivo + ' ms | Total:', resLista.resultadoRecursivo);
    }
}

module.exports = {
    medirColaVsArreglo: medirColaVsArreglo,
    medirListaRecursivaVsIterativa: medirListaRecursivaVsIterativa
};
