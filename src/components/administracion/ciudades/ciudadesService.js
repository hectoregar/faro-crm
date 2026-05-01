const STORAGE = "ciudades-prod";

function guardarCiudades(ciudades) {
    localStorage.setItem(STORAGE, JSON.stringify(ciudades));
}

function leerCiudades() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE)) || [];
    } catch (error) {
        return [];
    }
}

function ahora() {
    return new Date().toISOString();
}

function construirResultado(ok, mensaje, datos = null) {
    return {
        ok,
        mensaje,
        datos
    };
}

function normalizarTexto(texto = "") {
    return String(texto)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim()
        .toLowerCase();
}

function normalizarCodigoERP(codigo = "") {
    return String(codigo).trim().toUpperCase();
}

export function obtenerCiudades() {
    return leerCiudades();
}

export function crearCiudad(ciudad) {
    const ciudades = leerCiudades();
    const codigoERP = normalizarCodigoERP(ciudad?.codigoERP);
    const nombre = ciudad?.nombre?.trim() || "";
    const nombreNormalizado = normalizarTexto(nombre);

    if (!codigoERP) {
        return construirResultado(false, "El código ERP es obligatorio.", null);
    }

    if (!nombre) {
        return construirResultado(false, "El nombre es obligatorio.", null);
    }

    const existeCodigoERP = ciudades.some((item) => normalizarCodigoERP(item.codigoERP) === codigoERP);
    if (existeCodigoERP) {
        return construirResultado(false, "Ya existe una ciudad con ese código ERP.", null);
    }

    const existeNombre = ciudades.some((item) => normalizarTexto(item.nombre) === nombreNormalizado);
    if (existeNombre) {
        return construirResultado(false, "Ya existe una ciudad con ese nombre.", null);
    }

    const nuevaCiudad = {
        ...ciudad,
        id: ciudad?.id || crypto.randomUUID(),
        codigoERP,
        nombre,
        estado: "ACTIVO",
        fechaCreacion: ahora(),
        fechaActualizacion: ahora()
    };

    guardarCiudades([...ciudades, nuevaCiudad]);

    return construirResultado(true, "Ciudad creada correctamente.", nuevaCiudad);
}

export function actualizarCiudad(ciudadActualizada) {
    const ciudades = leerCiudades();
    const ciudadExistente = ciudades.find((ciudad) => ciudad.id === ciudadActualizada?.id);

    if (!ciudadExistente) {
        return construirResultado(false, "No se encontró la ciudad a actualizar.", null);
    }

    const codigoERP = normalizarCodigoERP(ciudadActualizada?.codigoERP);
    const nombre = ciudadActualizada?.nombre?.trim() || "";
    const nombreNormalizado = normalizarTexto(nombre);

    if (!codigoERP) {
        return construirResultado(false, "El código ERP es obligatorio.", null);
    }

    if (!nombre) {
        return construirResultado(false, "El nombre es obligatorio.", null);
    }

    const existeCodigoERP = ciudades.some(
        (item) => item.id !== ciudadActualizada.id && normalizarCodigoERP(item.codigoERP) === codigoERP
    );
    if (existeCodigoERP) {
        return construirResultado(false, "Ya existe una ciudad con ese código ERP.", null);
    }

    const existeNombre = ciudades.some(
        (item) => item.id !== ciudadActualizada.id && normalizarTexto(item.nombre) === nombreNormalizado
    );
    if (existeNombre) {
        return construirResultado(false, "Ya existe una ciudad con ese nombre.", null);
    }

    const ciudadesActualizadas = ciudades.map((ciudad) => {
        if (ciudad.id !== ciudadActualizada.id) {
            return ciudad;
        }

        return {
            ...ciudad,
            ...ciudadActualizada,
            id: ciudad.id,
            codigoERP,
            nombre,
            estado: ciudadActualizada.estado || ciudad.estado,
            fechaCreacion: ciudad.fechaCreacion,
            fechaActualizacion: ahora()
        };
    });

    guardarCiudades(ciudadesActualizadas);

    const ciudadGuardada = ciudadesActualizadas.find((ciudad) => ciudad.id === ciudadActualizada.id);

    return construirResultado(true, "Ciudad actualizada correctamente.", ciudadGuardada);
}

export function cambiarEstadoCiudad(id, estado) {
    const ciudades = leerCiudades();
    const ciudadesActualizadas = ciudades.map((ciudad) =>
        ciudad.id === id ? { ...ciudad, estado, fechaActualizacion: ahora() } : ciudad
    );

    guardarCiudades(ciudadesActualizadas);

    const ciudadActualizada = ciudadesActualizadas.find((ciudad) => ciudad.id === id);

    return construirResultado(true, "Estado actualizado correctamente.", ciudadActualizada);
}
