const STORAGE = "estados-cotizacion-prod";

function guardarEstadosCotizacion(estados) {
    localStorage.setItem(STORAGE, JSON.stringify(estados));
}

function leerEstadosCotizacion() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE)) || [];
    } catch (error) {
        return [];
    }
}

function ahora() {
    return new Date().toISOString();
}

function construirEstadoBase(nombre) {
    return {
        id: crypto.randomUUID(),
        nombre,
        estado: "ACTIVO",
        fechaCreacion: ahora(),
        fechaActualizacion: ahora()
    };
}

function inicializarEstadosBase() {
    const estadosBase = [
        construirEstadoBase("PENDIENTE"),
        construirEstadoBase("EN NEGOCIACIÓN"),
        construirEstadoBase("GANADA"),
        construirEstadoBase("PERDIDA")
    ];

    guardarEstadosCotizacion(estadosBase);
    return estadosBase;
}

export function obtenerEstadosCotizacion() {
    const estados = leerEstadosCotizacion();

    if (!estados.length) {
        return inicializarEstadosBase();
    }

    return estados;
}

export function obtenerTextoVisibleEstado(nombre) {
    return nombre === "GANADA" ? "EXITOSA" : nombre;
}
