const STORAGE = "usuarios-prod";

function guardarUsuarios(usuarios) {
    localStorage.setItem(STORAGE, JSON.stringify(usuarios));
}

function leerUsuarios() {
    return JSON.parse(localStorage.getItem(STORAGE)) || [];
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

export function obtenerUsuarios() {
    return leerUsuarios();
}

export function existeUsuario(usuario) {
    const usuarios = leerUsuarios();
    return usuarios.some((u) => u.usuario === usuario);
}

export function existeCorreo(correo) {
    const usuarios = leerUsuarios();
    return usuarios.some((u) => u.correo === correo);
}

export function crearUsuario(usuario) {
    const usuarios = leerUsuarios();

    if (existeUsuario(usuario.usuario)) {
        return construirResultado(false, "Ya existe un usuario con ese nombre de usuario.");
    }

    if (existeCorreo(usuario.correo)) {
        return construirResultado(false, "Ya existe un usuario con ese correo electrónico.");
    }

    const nuevoUsuario = {
        ...usuario,
        id: usuario.id || crypto.randomUUID(),
        correo: usuario.correo || usuario.email || "",
        fechaCreacion: ahora(),
        fechaActualizacion: ahora()
    };

    guardarUsuarios([...usuarios, nuevoUsuario]);

    return construirResultado(true, "Usuario creado correctamente.", nuevoUsuario);
}

export function actualizarUsuario(usuarioActualizado) {
    const usuarios = leerUsuarios();
    const usuarioExistente = usuarios.find((usuario) => usuario.id === usuarioActualizado.id);

    if (!usuarioExistente) {
        return construirResultado(false, "No se encontró el usuario a actualizar.");
    }

    const usuariosActualizados = usuarios.map((usuario) => {
        if (usuario.id !== usuarioActualizado.id) {
            return usuario;
        }

        return {
            ...usuario,
            ...usuarioActualizado,
            id: usuario.id,
            correo: usuarioActualizado.correo || usuarioActualizado.email || usuario.correo || "",
            fechaCreacion: usuario.fechaCreacion,
            fechaActualizacion: ahora()
        };
    });

    guardarUsuarios(usuariosActualizados);

    const usuarioGuardado = usuariosActualizados.find((usuario) => usuario.id === usuarioActualizado.id);

    return construirResultado(true, "Usuario actualizado correctamente.", usuarioGuardado);
}

export function cambiarEstadoUsuario(id, estado) {
    const usuarios = leerUsuarios();
    const usuariosActualizados = usuarios.map((usuario) =>
        usuario.id === id ? { ...usuario, estado, fechaActualizacion: ahora() } : usuario
    );

    guardarUsuarios(usuariosActualizados);

    const usuarioActualizado = usuariosActualizados.find((usuario) => usuario.id === id);

    return construirResultado(true, "Estado actualizado correctamente.", usuarioActualizado);
}

export function obtenerUsuarioPorCedula(cedula) {
    return leerUsuarios().find((u) => u.cedula === cedula);
}

export function obtenerUsuarioPorUsuario(usuario) {
    return leerUsuarios().find((u) => u.usuario === usuario);
}