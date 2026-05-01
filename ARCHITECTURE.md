Arquitectura del CRM Comercial
1. Visión General

El proyecto CRM Comercial es una aplicación desarrollada inicialmente como un MVP (Producto Mínimo Viable) utilizando React y localStorage.

Su propósito es validar funcionalidades, flujo de trabajo y experiencia de usuario antes de evolucionar hacia una arquitectura cliente-servidor basada en Flask y MySQL.

La evolución del proyecto será incremental, sin reescribir completamente el código existente.

2. Arquitectura Actual (Fase MVP)
Frontend
React
React Router DOM
React Bootstrap
Persistencia
localStorage

Claves principales:

usuarios-prod
clientes-prod
cotizaciones-prod
seguimientos-prod
usuario-logueado
Características
Aplicación SPA.
Autenticación local.
Gestión de clientes.
Gestión de cotizaciones.
Seguimientos comerciales.
Administración de usuarios.
3. Arquitectura Objetivo
Frontend

React seguirá siendo responsable de:

Interfaces.
Formularios.
Navegación.
Experiencia de usuario.
Backend

Flask administrará:

Reglas de negocio.
Seguridad.
Autenticación.
API REST.
Validaciones.
Base de datos

MySQL almacenará toda la información del sistema.

4. Capas del Sistema

Presentación
↓
Servicios
↓
API REST
↓
Flask
↓
MySQL

Cada capa tendrá una única responsabilidad.

5. Principios Arquitectónicos
Separación de responsabilidades.
Componentes reutilizables.
Código limpio.
Evolución incremental.
No romper funcionalidades existentes.
Documentación permanente.
6. Filosofía del Proyecto

Antes de programar:

Comprender el problema.
Diseñar la solución.
Implementar.
Revisar.
Documentar.
Probar.

La arquitectura siempre tendrá prioridad sobre la velocidad de desarrollo.

7. Objetivo Final

Construir un CRM profesional, mantenible, escalable y preparado para múltiples clientes, conservando la simplicidad del MVP mientras evoluciona hacia una solución empresarial.