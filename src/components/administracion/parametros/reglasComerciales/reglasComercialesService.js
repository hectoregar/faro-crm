const STORAGE_KEY = "reglas-comerciales-prod";
const DEFAULT_DIAS_RECONTACTO = 15;

function ahora() {
    return new Date().toISOString();
}

function leerConfiguracion() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            return null;
        }

        const parsed = JSON.parse(raw);
        return parsed && typeof parsed === "object" ? parsed : null;
    } catch (error) {
        return null;
    }
}

function construirConfiguracion(diasRecontactoPerdida) {
    return {
        diasRecontactoPerdida,
        fechaActualizacion: ahora()
    };
}

export function obtenerReglasComerciales() {
    const configuracion = leerConfiguracion();

    if (!configuracion) {
        const defaultConfig = construirConfiguracion(DEFAULT_DIAS_RECONTACTO);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultConfig));

        return {
            ok: true,
            mensaje: "Se cargó la configuración por defecto.",
            datos: defaultConfig
        };
    }

    const diasConvertidos = Number(configuracion.diasRecontactoPerdida);
    const diasSeguros = Number.isInteger(diasConvertidos) && diasConvertidos >= 1 && diasConvertidos <= 365
        ? diasConvertidos
        : DEFAULT_DIAS_RECONTACTO;

    return {
        ok: true,
        mensaje: "Configuración cargada correctamente.",
        datos: {
            diasRecontactoPerdida: diasSeguros,
            fechaActualizacion: configuracion.fechaActualizacion || ahora()
        }
    };
}

export function guardarReglasComerciales(valor) {
    try {
        const numero = Number(valor);

        if (!Number.isInteger(numero) || numero < 1 || numero > 365) {
            return {
                ok: false,
                mensaje: "El valor debe ser un número entero entre 1 y 365.",
                datos: null
            };
        }

        const configuracion = construirConfiguracion(numero);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(configuracion));

        return {
            ok: true,
            mensaje: "Configuración guardada correctamente.",
            datos: configuracion
        };
    } catch (error) {
        return {
            ok: false,
            mensaje: "No se pudo guardar la configuración.",
            datos: null
        };
    }
}
