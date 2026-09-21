CREATE DATABASE IF NOT EXISTS faro_crm
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE faro_crm;

CREATE TABLE rol (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE,
    descripcion VARCHAR(150),
    activo BOOLEAN NOT NULL DEFAULT TRUE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO rol (nombre, descripcion) VALUES
('ADMIN', 'Administrador del sistema'),
('GERENTE', 'Gerente Comercial'),
('VENDEDOR', 'Asesor Comercial');

CREATE TABLE cargo (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(80) NOT NULL UNIQUE,
    descripcion VARCHAR(150),
    activo BOOLEAN NOT NULL DEFAULT TRUE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO cargo (nombre) VALUES
('Gerente General'),
('Director Comercial'),
('Coordinador Comercial'),
('Asesor Comercial'),
('Auxiliar Administrativo');

CREATE TABLE usuario (
    id INT AUTO_INCREMENT PRIMARY KEY,

    rol_id INT NOT NULL,
    cargo_id INT NOT NULL,

    cedula VARCHAR(20) NOT NULL UNIQUE,
    nombres VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,

    email VARCHAR(120) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,

    telefono VARCHAR(30),

    activo BOOLEAN NOT NULL DEFAULT TRUE,

    ultimo_acceso DATETIME NULL,

    usuario_creacion INT NULL,
    usuario_actualizacion INT NULL,

    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_usuario_rol
        FOREIGN KEY (rol_id)
        REFERENCES rol(id),

    CONSTRAINT fk_usuario_cargo
        FOREIGN KEY (cargo_id)
        REFERENCES cargo(id)
);