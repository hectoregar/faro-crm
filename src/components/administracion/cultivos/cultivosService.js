const STORAGE = "cultivos-prod";

function guardarCultivos(cultivos) {
    localStorage.setItem(STORAGE, JSON.stringify(cultivos));
}

function leerCultivos() {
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

export function obtenerCultivos() {
    return leerCultivos();
}

export function crearCultivo(cultivo) {
    const cultivos = leerCultivos();
    const nombre = cultivo?.nombre?.trim() || "";
    const nombreNormalizado = normalizarTexto(nombre);

    if (!nombre) {
        return construirResultado(false, "El nombre es obligatorio.", null);
    }

    const existeNombre = cultivos.some((item) => normalizarTexto(item.nombre) === nombreNormalizado);
    if (existeNombre) {
        return construirResultado(false, "Ya existe un cultivo con ese nombre.", null);
    }

    const nuevoCultivo = {
        ...cultivo,
        id: cultivo?.id || crypto.randomUUID(),
        nombre,
        estado: "ACTIVO",
        fechaCreacion: ahora(),
        fechaActualizacion: ahora()
    };

    guardarCultivos([...cultivos, nuevoCultivo]);

    return construirResultado(true, "Cultivo creado correctamente.", nuevoCultivo);
}

export function actualizarCultivo(cultivoActualizado) {
    const cultivos = leerCultivos();
    const cultivoExistente = cultivos.find((cultivo) => cultivo.id === cultivoActualizado?.id);

    if (!cultivoExistente) {
        return construirResultado(false, "No se encontró el cultivo a actualizar.", null);
    }

    const nombre = cultivoActualizado?.nombre?.trim() || "";
    const nombreNormalizado = normalizarTexto(nombre);

    if (!nombre) {
        return construirResultado(false, "El nombre es obligatorio.", null);
    }

    const existeNombre = cultivos.some(
        (item) => item.id !== cultivoActualizado.id && normalizarTexto(item.nombre) === nombreNormalizado
    );
    if (existeNombre) {
        return construirResultado(false, "Ya existe un cultivo con ese nombre.", null);
    }

    const cultivosActualizados = cultivos.map((cultivo) => {
        if (cultivo.id !== cultivoActualizado.id) {
            return cultivo;
        }

        return {
            ...cultivo,
            ...cultivoActualizado,
            id: cultivo.id,
            nombre,
            estado: cultivo.estado,
            fechaCreacion: cultivo.fechaCreacion,
            fechaActualizacion: ahora()
        };
    });

    guardarCultivos(cultivosActualizados);

    const cultivoGuardado = cultivosActualizados.find((cultivo) => cultivo.id === cultivoActualizado.id);

    return construirResultado(true, "Cultivo actualizado correctamente.", cultivoGuardado);
}

export function cambiarEstadoCultivo(id, estado) {
    const cultivos = leerCultivos();
    const cultivoExistente = cultivos.find((cultivo) => cultivo.id === id);

    if (!cultivoExistente) {
        return construirResultado(false, "No se encontró el cultivo a actualizar.", null);
    }

    const cultivosActualizados = cultivos.map((cultivo) =>
        cultivo.id === id ? { ...cultivo, estado, fechaActualizacion: ahora() } : cultivo
    );

    guardarCultivos(cultivosActualizados);

    const cultivoActualizado = cultivosActualizados.find((cultivo) => cultivo.id === id);

    return construirResultado(true, "Estado actualizado correctamente.", cultivoActualizado);
}
