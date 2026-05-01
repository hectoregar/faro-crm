const STORAGE = "motivos-perdida-prod";
const MOTIVOS_INICIALES = [
    "PRECIO",
    "PRUEBA EN CAMPO NO SATISFACTORIA",
    "PREFIRIÓ LA COMPETENCIA",
    "SIN PRESUPUESTO / SIN RECURSOS",
    "NO REQUIERE EL PRODUCTO ACTUALMENTE",
    "SIN RESPUESTA DEL CLIENTE",
    "TIEMPO DE ENTREGA / DISPONIBILIDAD",
    "CONDICIONES COMERCIALES",
    "COTIZACIÓN DUPLICADA / NO APLICA",
    "OTRO"
];

function guardarMotivosPerdida(motivos) {
    localStorage.setItem(STORAGE, JSON.stringify(motivos));
}

function leerMotivosPerdida() {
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

function construirMotivoBase(nombre, estado = "ACTIVO") {
    return {
        id: crypto.randomUUID(),
        nombre: String(nombre).trim(),
        estado,
        fechaCreacion: ahora(),
        fechaActualizacion: ahora()
    };
}

function inicializarMotivosBase() {
    const motivosBase = MOTIVOS_INICIALES.map((nombre) => construirMotivoBase(nombre));
    guardarMotivosPerdida(motivosBase);
    return motivosBase;
}

export function obtenerMotivosPerdida() {
    const motivos = leerMotivosPerdida();

    if (!motivos.length) {
        return inicializarMotivosBase();
    }

    return motivos;
}

export function crearMotivoPerdida(motivo) {
    const motivos = leerMotivosPerdida();
    const nombre = String(motivo?.nombre || "").trim();
    const nombreNormalizado = normalizarTexto(nombre);

    if (!nombre) {
        return construirResultado(false, "El nombre es obligatorio.", null);
    }

    const existeNombre = motivos.some((item) => normalizarTexto(item.nombre) === nombreNormalizado);
    if (existeNombre) {
        return construirResultado(false, "Ya existe un motivo de pérdida con ese nombre.", null);
    }

    const nuevoMotivo = construirMotivoBase(nombre, "ACTIVO");
    const motivosActualizados = [...motivos, nuevoMotivo];
    guardarMotivosPerdida(motivosActualizados);

    return construirResultado(true, "Motivo de pérdida creado correctamente.", nuevoMotivo);
}

export function actualizarMotivoPerdida(motivoActualizado) {
    const motivos = leerMotivosPerdida();
    const existente = motivos.find((motivo) => motivo.id === motivoActualizado?.id);

    if (!existente) {
        return construirResultado(false, "No se encontró el motivo de pérdida a actualizar.", null);
    }

    const nombre = String(motivoActualizado?.nombre || "").trim();
    const nombreNormalizado = normalizarTexto(nombre);

    if (!nombre) {
        return construirResultado(false, "El nombre es obligatorio.", null);
    }

    const existeNombre = motivos.some(
        (item) => item.id !== motivoActualizado.id && normalizarTexto(item.nombre) === nombreNormalizado
    );
    if (existeNombre) {
        return construirResultado(false, "Ya existe un motivo de pérdida con ese nombre.", null);
    }

    const motivosActualizados = motivos.map((motivo) => {
        if (motivo.id !== motivoActualizado.id) {
            return motivo;
        }

        return {
            ...motivo,
            ...motivoActualizado,
            id: motivo.id,
            nombre,
            estado: motivoActualizado.estado || motivo.estado,
            fechaCreacion: motivo.fechaCreacion,
            fechaActualizacion: ahora()
        };
    });

    guardarMotivosPerdida(motivosActualizados);

    const motivoGuardado = motivosActualizados.find((motivo) => motivo.id === motivoActualizado.id);
    return construirResultado(true, "Motivo de pérdida actualizado correctamente.", motivoGuardado);
}

export function cambiarEstadoMotivoPerdida(id, estado) {
    const motivos = leerMotivosPerdida();
    const motivosActualizados = motivos.map((motivo) =>
        motivo.id === id ? { ...motivo, estado, fechaActualizacion: ahora() } : motivo
    );

    guardarMotivosPerdida(motivosActualizados);

    const motivoActualizado = motivosActualizados.find((motivo) => motivo.id === id);
    return construirResultado(true, "Estado actualizado correctamente.", motivoActualizado);
}
