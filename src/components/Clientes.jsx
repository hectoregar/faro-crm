import React, { useEffect, useState, useRef } from "react";
import { Button, Modal, Form, Table } from "react-bootstrap";
import {useNavigate, Navigate, useSearchParams } from "react-router-dom";
import "../styles/Clientes.css";
import * as XLSX from "xlsx";

const clienteInicial = {

  id: "",

  nit: "",

  nombre: "",

  nombreComercial: "",

  telefono: "",

  email: "",

  ciudad: "",

  cultivo: "",

  cultivoOtro: "",

  observacion: "",

  tipo: "PROSPECTO",
  estado: "ACTIVO",
  
  responsable:"",
  vendedorNit:"",
  vendedor:"",

  contactos: [], 
  
  contactoNombre: "",

  contactoCargo: "",

  contactoCelular: "",

  contactoEmail: ""


};

export const haySeguimientoAutomaticoDuplicado = (seguimientos = [], cotizacion = {}) => {
  const numeroCotizacion = String(cotizacion.numeroCotizacion ?? "");
  const clienteId = String(cotizacion.clienteId ?? "");

  return (seguimientos || []).some((seguimiento) => {
    return (
      String(seguimiento.numeroCotizacion) === numeroCotizacion &&
      String(seguimiento.clienteId) === clienteId &&
      seguimiento.estadoNuevo === "Ganada" &&
      seguimiento.tipo === "AUTOMATICO" &&
      seguimiento.usuario === "Sistema"
    );
  });
};

const Clientes = () => {
  const navigate = useNavigate();
  const [searchParams] =
  useSearchParams();

  const prioridadFiltro =
  searchParams.get("prioridad");

  const comercialFiltro =
  searchParams.get("comercial");

  const estadoFiltro =
  searchParams.get("estado");

  const fechaDesdeFiltro =
  searchParams.get("desde");

  const fechaHastaFiltro =
  searchParams.get("hasta");

  const fileClientesRef = useRef(null);
  const fileCotizacionesRef = useRef(null);
  
  const [clientes, setClientes] = useState([]);
  const [seguimientos, setSeguimientos] = useState([]);
  const [cotizaciones, setCotizaciones] = useState([]);
  const [showModalCliente, setShowModalCliente] =
        useState(false);
        
  const nombreComercialFiltro =
  comercialFiltro
    ? clientes.find(
        c =>
          String(c.responsable) ===
          String(comercialFiltro)
      )?.vendedor ||
      "Comercial"
    : "";

  

  const [formCliente, setFormCliente] =
  useState(clienteInicial)
  
  const usuarioLogueado =
    JSON.parse(
      localStorage.getItem(
        "usuario-logueado"
      )
    );
    

    const cerrarSesion = () => {

  localStorage.removeItem(
    "usuario-logueado"
  );

  navigate("/login",
    { replace: true }
  );

};

  const [busqueda, setBusqueda] =
  useState("");

  const [clienteEditando, setClienteEditando] =
  useState(null);

  const [mostrarOtroCultivo,
  setMostrarOtroCultivo] =
  useState(false);
  

  const handleChangeCliente = (e) => {
    if (
    e.target.name === "cultivo"
  ) {

  setMostrarOtroCultivo(
    e.target.value === "Otros"
  );

  }
  setFormCliente({

    ...formCliente,

    [e.target.name]: e.target.value

  });

};
  

const importarClientesERP = (e) => {
  
  const archivo = e.target.files[0];

  if (!archivo) return;

  const reader = new FileReader();

  reader.onload = (evento) => {

    const data = evento.target.result;

    const workbook = XLSX.read(
      data,
      { type: "binary" }
    );

    const nombreHoja =
      workbook.SheetNames[0];

      console.log("HOJA");

      console.log(nombreHoja);

      const hoja =
        workbook.Sheets[nombreHoja];

    console.log("WORKBOOK");

    const filas = XLSX.utils.sheet_to_json(hoja);
    console.log("CLAVES ERP");
console.log(Object.keys(filas[0]));

    console.log("PRIMERA FILA ERP:", filas[0]);
    console.log("CED_VEND");
    console.log(filas[0]?.ced_Vend);


    console.log(
  "PRIMERA FILA COMPLETA:",
  JSON.stringify(filas[0], null, 2)
);
    const clientesERP = filas.map(
    (fila) => ({

      
      id: crypto.randomUUID(),

      nit:
        String(fila.nit || ""),

      nombre:
        fila.nombre || "",

      nombreComercial:
        fila.nombre || "",

      telefono:
        String(fila.telefono || ""),

      direccion:
        fila.direccion || "",

      ciudad:
        fila.ciudad || "",

      email:
        fila.email || "",

      cultivo: "",

      cultivoOtro: "",

      observacion: "",

      tipo: "CLIENTE",

      estado: "ACTIVO",

      responsable: String(
          fila.ced_Vend || ""
        ),
      vendedorNit:
        String(
          fila.ced_Vend || ""
        ),

      vendedor:
        fila.nombre_Vendedor || "",

      contactos: []

    })
  );

    console.log("CLIENTES ERP");
    console.log(clientesERP[0]);
    console.log( "RESPONSABLE ERP:",
  clientesERP[0].responsable
);

console.log(
  "VENDEDOR ERP:",
  clientesERP[0].vendedorNit
);
    console.log("TOTAL ERP:",clientesERP.length);
    console.log(
  "RESPONSABLE ERP:",
  clientesERP[0]?.responsable
);

console.log(
  "VENDEDOR ERP:",
  clientesERP[0]?.vendedorNit
);
    console.log("PRIMER FILA");
    console.log(filas[0]);

    console.log("FILAS");

    console.log(filas);

    const clientesActuales = JSON.parse(localStorage.getItem("clientes-prod")) || [];

    const clientesFusionados = [...clientesActuales];

    const inconsistencias = [];

    // Busca un cliente por NIT en la lista fusionada.
    // Responsabilidad: devolver el cliente existente que tenga ese NIT, o undefined.
    const findByNit = (nit) => clientesFusionados.find(c => c.nit && String(c.nit) === String(nit));

    // Busca un prospecto por email o teléfono (solo `tipo === "PROSPECTO"`).
    // Responsabilidad: devolver el prospecto encontrado para convertirlo en cliente.
    const findProspectByEmailOrPhone = (email, telefono) =>
      clientesFusionados.find(c => c.tipo === "PROSPECTO" && ((c.email && c.email === email) || (c.telefono && c.telefono === telefono)));

    // Busca un cliente duplicado: mismo email o teléfono pero con NIT distinto.
    // Responsabilidad: detectar inconsistencias sin modificar datos (no realizar actualizaciones automáticas).
    const findDuplicateClient = (email, telefono, nit) =>
      clientesFusionados.find(c => c.tipo === "CLIENTE" && ((c.email && c.email === email) || (c.telefono && c.telefono === telefono)) && String(c.nit) !== String(nit));

    // Aplica los campos del ERP sobre un objeto `cliente` existente.
    // Responsabilidad: actualizar datos relevantes del cliente in-place, sin tocar `id` ni `contactos`.
    const applyERPToClient = (cliente, clienteERP) => {
      cliente.nit = clienteERP.nit;
      cliente.nombre = clienteERP.nombre;
      cliente.nombreComercial = clienteERP.nombreComercial;
      cliente.telefono = clienteERP.telefono;
      cliente.direccion = clienteERP.direccion;
      cliente.ciudad = clienteERP.ciudad;
      cliente.email = clienteERP.email;
      cliente.responsable = clienteERP.responsable;
      cliente.vendedorNit = clienteERP.vendedorNit;
      cliente.vendedor = clienteERP.vendedor;
      cliente.tipo = "CLIENTE";
      cliente.estado = "ACTIVO";
    };

    // Convierte un prospecto a cliente.
    // Responsabilidad: asignar datos del ERP y preservar `id` y `contactos` del prospecto.
    const convertProspectToClient = (prospecto, clienteERP) => {
      // preservar id y contactos (no se sobreescriben porque applyERPToClient no los toca)
      applyERPToClient(prospecto, clienteERP);
    };

    clientesERP.forEach((clienteERP) => {
      const nit = clienteERP.nit || "";
      const email = clienteERP.email || "";
      const telefono = clienteERP.telefono || "";

      // 1) Buscar por NIT
      const porNit = nit ? findByNit(nit) : null;
      if (porNit) {
        applyERPToClient(porNit, clienteERP);
        return;
      }

      // 3) Buscar prospecto por correo o teléfono
      const prospecto = findProspectByEmailOrPhone(email, telefono);
      if (prospecto) {
        convertProspectToClient(prospecto, clienteERP);
        return;
      }

      // 5) Si existe un cliente diferente (tipo CLIENTE) con mismo email/telefono y distinto NIT -> registrar inconsistencia y crear nuevo cliente ERP
      const conflicto = findDuplicateClient(email, telefono, nit);
      if (conflicto) {
        inconsistencias.push({
          motivo: "NIT distinto para mismo email/telefono",
          existente: { id: conflicto.id, nit: conflicto.nit, email: conflicto.email, telefono: conflicto.telefono },
          erp: clienteERP
        });
        clientesFusionados.push(clienteERP);
        return;
      }

      // 6) Si no encuentra ninguna coincidencia, crear nuevo cliente
      clientesFusionados.push(clienteERP);
    });

    // Guardar resultados
    console.log("FUSIONADOS:", clientesFusionados.length);
    setClientes(clientesFusionados);
    localStorage.setItem("clientes-prod", JSON.stringify(clientesFusionados));
    if (inconsistencias.length > 0) {
      localStorage.setItem("inconsistencias-import", JSON.stringify(inconsistencias));
      console.warn("Inconsistencias guardadas en localStorage: inconsistencias-import", inconsistencias);
    }

    alert(`Importación finalizada. \nClientes ERP: ${clientesERP.length}\nTotal CRM: ${clientesFusionados.length}`);

/*console.log("ACTUALES:",clientesActuales.length);*/

 };

  reader.readAsBinaryString(archivo);

  };


const importarCotizacionesERP = (e) => {

   alert("ENTRO A COTIZACIONES");

  const archivo = e.target.files[0];

  if (!archivo) return;

  const reader = new FileReader();
  console.log ("entro")

  reader.onload = (evento) => {

    const data = evento.target.result;

    const workbook = XLSX.read(
      data,
      { type: "binary" }
    );

    const nombreHoja =
      workbook.SheetNames[0];

    const hoja =
      workbook.Sheets[nombreHoja];

    const filas =
      XLSX.utils.sheet_to_json(
        hoja
      );

    const clientes =
      JSON.parse(
        localStorage.getItem(
          "clientes-prod"
        )
      ) || [];

    const cotizacionesERP = filas.map((fila) => {
      const cliente = clientes.find(c => String(c.nit) === String(fila.nit));
      return {
        numeroCotizacion: String(fila.Numero),
        clienteId: cliente?.id || "",
        nitCliente: String(fila.nit),
        fecha: fila.Fecha,
        valor: fila["Vr/Total"],
        estado: fila.Efectiva === "S" ? "Ganada" : "Pendiente",
        efectiva: fila.Efectiva,
        vendedor: fila.Vendedor,
        vendedorNit: String(fila.cedula),
        tipoCotizacion: fila.Tipo,
        detalle: fila.Detalle
      };
    });

    console.log("TOTAL COTIZACIONES ERP:", cotizacionesERP.length);

    // --- Lógica de fusión y validación ---
    const cotizacionesActuales = JSON.parse(localStorage.getItem("cotizaciones-prod")) || [];
    const seguimientosActuales = JSON.parse(localStorage.getItem("seguimientos-prod")) || [];
    const cotizacionesFusionadas = [...cotizacionesActuales];
    const seguimientosFusionados = [...seguimientosActuales];

    // Busca una cotización por `numeroCotizacion` en la lista fusionada.
    // Responsabilidad: localizar la cotización existente para aplicar actualizaciones.
    const findCotizacionByNumero = (numero) => cotizacionesFusionadas.find(c => String(c.numeroCotizacion) === String(numero));

    // Aplica únicamente los campos que provienen del ERP sobre una cotización existente.
    // Responsabilidad: no tocar `id` ni datos manuales del CRM.
    const applyERPToCotizacion = (cot, cotERP) => {
      cot.fecha = cotERP.fecha;
      cot.valor = cotERP.valor;
      cot.detalle = cotERP.detalle;
      cot.vendedor = cotERP.vendedor;
      cot.vendedorNit = cotERP.vendedorNit;
      cot.tipoCotizacion = cotERP.tipoCotizacion;
      cot.efectiva = cotERP.efectiva;
      cot.nitCliente = cotERP.nitCliente;
      cot.clienteId = cotERP.clienteId;
      // El `estado` se decide en `actualizarEstadoSegunERP`.
    };

    // Registra una inconsistencia relacionada con cotizaciones en localStorage.
    // Responsabilidad: agregar un registro con detalle mínimo para revisión posterior.
    const registrarInconsistenciaCotizacion = (numeroCotizacion, estadoERP, estadoCRM, motivo) => {
      const existentes = JSON.parse(localStorage.getItem("inconsistencias-import")) || [];
      existentes.push({
        tipo: "cotizacion",
        numeroCotizacion,
        estadoERP,
        estadoCRM,
        motivo,
        fechaImportacion: new Date().toISOString()
      });
      localStorage.setItem("inconsistencias-import", JSON.stringify(existentes));
    };

    // Crea un seguimiento automático para cuando ERP marca la cotización como Ganada.
    // Responsabilidad: no modificar seguimientos existentes, solo agregar uno nuevo.
    const crearSeguimientoAutomatico = (cotizacion) => {
      if (haySeguimientoAutomaticoDuplicado(seguimientosFusionados, cotizacion)) {
        return;
      }

      const seguimientoAutomatico = {
        id: crypto.randomUUID(),
        numeroCotizacion: cotizacion.numeroCotizacion,
        clienteId: cotizacion.clienteId,
        comentario: "Estado actualizado automáticamente desde la importación del ERP.",
        estadoNuevo: "Ganada",
        fecha: new Date().toISOString(),
        usuario: "Sistema",
        tipo: "AUTOMATICO"
      };
      seguimientosFusionados.push(seguimientoAutomatico);
    };

    // Actualiza el estado de la cotización según las reglas del ERP vs CRM.
    // Responsabilidad: aplicar las reglas de estado sin eliminar ni modificar seguimientos existentes.
    const actualizarEstadoSegunERP = (existente, cotERP, estadoCRMPrevio) => {
      if (cotERP.efectiva === "S") {
        // ERP indica Ganada: si CRM no estaba Ganada, pasar a Ganada y crear seguimiento automático.
        if (estadoCRMPrevio !== "Ganada") {
          existente.estado = "Ganada";
          crearSeguimientoAutomatico(existente);
        }
        return;
      }

      // ERP NO indica Ganada
      if (estadoCRMPrevio === "Ganada") {
        // CRM ya está Ganada -> no cambiar, registrar inconsistencia.
        registrarInconsistenciaCotizacion(
          cotERP.numeroCotizacion,
          cotERP.estado,
          estadoCRMPrevio,
          "ERP no marca Ganada pero CRM ya está Ganada; estado no modificado."
        );
        existente.estado = "Ganada";
      } else {
        existente.estado = cotERP.estado;
      }
    };

    // Procesar cada cotización ERP contra las existentes
    cotizacionesERP.forEach((cotERP) => {
      const existente = findCotizacionByNumero(cotERP.numeroCotizacion);
      if (!existente) {
        // 2) Cotización nueva: crear y asignar id
        const nueva = { ...cotERP, id: crypto.randomUUID() };
        cotizacionesFusionadas.push(nueva);
        return;
      }

      // 3) Cotización existente: conservar id, seguimientos, historial y datos manuales.
      const estadoCRMPrevio = existente.estado;
      applyERPToCotizacion(existente, cotERP);
      actualizarEstadoSegunERP(existente, cotERP, estadoCRMPrevio);
    });

    // Guardar resultados
    setCotizaciones(cotizacionesFusionadas);
    localStorage.setItem("cotizaciones-prod", JSON.stringify(cotizacionesFusionadas));
    localStorage.setItem("seguimientos-prod", JSON.stringify(seguimientosFusionados));
    setSeguimientos(seguimientosFusionados);
    alert(`Cotizaciones importadas: ${cotizacionesERP.length}`);
 
  console.log("PRIMERA COTIZACION CRM");

console.log(
  cotizacionesERP[0]
);









    console.log(
      "PRIMERA COTIZACION"
    );

    console.log(
      filas[0]
    );

  };

  reader.readAsBinaryString(
    archivo
  );

};

  
const guardarProspecto = () => {

  if (clienteEditando) {

    console.log("ACTUALIZANDO");

    const clientesActualizados =
      clientes.map((c) => {

        console.log(c.id);

        console.log(clienteEditando.id);

        if (c.id === clienteEditando.id) {

          console.log("CONTACTO NOMBRE");
          console.log(formCliente.contactoNombre);

          console.log("FORM CLIENTE");
          console.log(formCliente);

          return {

        ...c,

        ...formCliente,

        contactos:
          formCliente.contactoNombre

          ? [

              {

                nombre:
                  formCliente.contactoNombre,

                cargo:
                  formCliente.contactoCargo,

                celular:
                  formCliente.contactoCelular,

                email:
                  formCliente.contactoEmail

              }

            ]

          : c.contactos || []

      };

      }

      return c;

    });

  setClientes(clientesActualizados);

  localStorage.setItem(
    "clientes-prod",
    JSON.stringify(clientesActualizados)
  );

  setShowModalCliente(false);

  setClienteEditando(null);

  setMostrarOtroCultivo(false);

  return;
  }





  const nuevoProspecto = {

    ...formCliente,

    id: crypto.randomUUID(),
    responsable:usuarioLogueado.vendedorNit,

    tipo: "PROSPECTO",

    contactos: formCliente.contactoNombre
  ? [
      {
        nombre: formCliente.contactoNombre,

        cargo: formCliente.contactoCargo,

        celular: formCliente.contactoCelular,

        email: formCliente.contactoEmail
      }
    ]
  : []

  };

  const nuevosClientes = [

    ...clientes,

    nuevoProspecto

  ];

  setClientes(nuevosClientes);

  localStorage.setItem(
    "clientes-prod",
    JSON.stringify(nuevosClientes)
  );

  setShowModalCliente(false);
  setMostrarOtroCultivo(false);

  setFormCliente(clienteInicial) 

};

  useEffect(() => {
    const dataSeg = JSON.parse(localStorage.getItem("seguimientos-prod")) || [];
    const dataCot = JSON.parse(localStorage.getItem("cotizaciones-prod")) || [];
    const dataClientes = JSON.parse(localStorage.getItem("clientes-prod")) || [];
    /*const dataClientes = [

    {
      id: "9001",

      razonSocial: "Cliente A SAS",

      nombreComercial: "Distribuidora Cliente A",

      nit: "9001",

      telefono: "3001234567",

      tipo: "CLIENTE",

      contactos: []
    },

    {
      id: "9002",

      razonSocial: "Cliente B SAS",

      nombreComercial: "Importadora Cliente B",

      nit: "9002",

      telefono: "3009876543",

      tipo: "CLIENTE",

      contactos: []
    }

  ];
*/



    setClientes(dataClientes);
    setSeguimientos(dataSeg);
    setCotizaciones(dataCot);
   // setClientes(dataClientes);
  }, []);

  const getSeguimientosPorCotizacion = (numeroCotizacion) => {
    if (!numeroCotizacion) return [];

    return seguimientos
      .filter((s) => String(s.numeroCotizacion) === String(numeroCotizacion))
      .sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
  };

  const getCotizacionAbiertaMasUrgente = (clienteId) => {

  const cotizacionesCliente =
    cotizaciones.filter(
      (c) => {

        if (
          String(c.clienteId) !==
          String(clienteId)
        ) {
          return false;
        }

        const fechaCotizacion =
          new Date(c.fecha);

        if (
          fechaDesdeFiltro &&
          fechaCotizacion <
          new Date(fechaDesdeFiltro)
        ) {
          return false;
        }

        if (
          fechaHastaFiltro &&
          fechaCotizacion >
          new Date(fechaHastaFiltro)
        ) {
          return false;
        }

        return true;

      }
    );

  const abiertas =
    cotizacionesCliente.filter(
      (c) =>
        c.estado !== "Ganada" &&
        c.estado !== "Perdida"
    );

    if (abiertas.length === 0) return null;

    let cotizacionUrgente = null;
    let prioridadUrgente = null;
    let fechaUrgente = null;

    abiertas.forEach((cotizacion) => {
      const seguimientosCotizacion = getSeguimientosPorCotizacion(cotizacion.numeroCotizacion);
      const ultimoSeguimiento = seguimientosCotizacion[0];

      let prioridad = "green";
      let fechaGestion = null;

      if (ultimoSeguimiento?.proximaGestion) {
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);

        const fechaGestionDate = new Date(
        `${ultimoSeguimiento.proximaGestion}T00:00:00`
        );
        fechaGestionDate.setHours(0, 0, 0, 0);

        fechaGestion = ultimoSeguimiento.proximaGestion;

        if (fechaGestionDate < hoy) {
          prioridad = "red";
        } else if (fechaGestionDate.getTime() === hoy.getTime()) {
          prioridad = "yellow";
        } else {
          prioridad = "green";
        }
      } else {
        prioridad = "orange";
      }

      const prioridadRank =
        prioridad === "red" ? 0 : prioridad === "yellow" ? 1 : prioridad === "orange" ? 2 : 3;

      const esMasUrgente =
        !cotizacionUrgente ||
        prioridadRank < prioridadUrgente ||
        (prioridadRank === prioridadUrgente && fechaGestion && (!fechaUrgente || fechaGestion < fechaUrgente));

      if (esMasUrgente) {
        cotizacionUrgente = cotizacion;
        prioridadUrgente = prioridadRank;
        fechaUrgente = fechaGestion;
      }
    });

    const estadoCliente =
      prioridadUrgente === 0
        ? "red"
        : prioridadUrgente === 1
        ? "yellow"
        : prioridadUrgente === 2
        ? "orange"
        : "green";

    return {
      ...cotizacionUrgente,
      estadoCliente,
      fechaGestion: fechaUrgente,
      prioridad: prioridadUrgente
    };
  };

  const getPrioridadCliente = (clienteId) => {
    const cotizacionUrgente = getCotizacionAbiertaMasUrgente(clienteId);

    if (cotizacionUrgente) {
      return {
        grupo: cotizacionUrgente.prioridad,
        estado: cotizacionUrgente.estadoCliente,
        fechaGestion: cotizacionUrgente.fechaGestion
      };
    }

    const cotizacionesCliente = cotizaciones.filter((c) => c.clienteId === clienteId);

    if (cotizacionesCliente.length === 0) {
      return { grupo: 4, estado: "orange", fechaGestion: null };
    }

    if (cotizacionesCliente.some((c) => c.estado === "Ganada")) {
      return { grupo: 5, estado: "blue", fechaGestion: null };
    }

    if (cotizacionesCliente.every((c) => c.estado === "Perdida")) {
      return { grupo: 6, estado: "gray", fechaGestion: null };
    }

    return { grupo: 4, estado: "orange", fechaGestion: null };
  };

  const getEstadoCliente = (clienteId) => getPrioridadCliente(clienteId).estado;

  const getUltimoComentario = (clienteId) => {
    const segCliente = seguimientos.filter(
      s => s.clienteId === clienteId
    );

    if (segCliente.length === 0) return "Sin seguimientos";

    return segCliente[segCliente.length - 1].comentario;
  };

  const getCotizacionesAbiertas = (clienteId) => {
  return cotizaciones.filter(
    c =>
      c.clienteId === clienteId &&
      c.estado !== "Ganada" &&
      c.estado !== "Perdida"
  ).length;
  };
  const agregarContacto = (clienteId) => {

  const nuevoContacto = {

    nombre: "Nuevo Contacto",

    cargo: "Compras",

    celular: "3000000000",

    email: "nuevo@cliente.com"
    

  };       

 const nuevosClientes = clientes.map((c) => {

    if (c.id === clienteId) {

      return {

        ...c,

        contactos: [

          ...(c.contactos || []),

          nuevoContacto

        ]

      };

    }

    return c;

  });

  setClientes(nuevosClientes);

  localStorage.setItem(
    "clientes-prod",
    JSON.stringify(nuevosClientes)
    );
};

  const cultivos = [

    "Arroz",

    "Pasto",

    "Palma",

    "Aguacate",

    "Piña",

    "Frutales",

    "Cafe",

    "Maiz",

    "Piscicultura",
    "Otros"

  ];
  const textoBusqueda = busqueda
  .toLowerCase()
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "");


console.log("USUARIO");
console.log(usuarioLogueado);
console.log(
  "VENDEDOR NIT:",
  usuarioLogueado?.vendedorNit
);

console.log("CLIENTES");
console.log(clientes);

console.log(
  "PRIMER CLIENTE:",
  clientes[0]
);

console.log(
  "RESPONSABLE:",
  clientes[0]?.responsable
);



const clientesVisibles =
  usuarioLogueado?.perfil === "ADMIN"
    ? comercialFiltro
      ? clientes.filter(
          (cliente) =>
            String(cliente.responsable) ===
            String(comercialFiltro)
        )
      : clientes
    : clientes.filter(
        (cliente) =>
          String(cliente.responsable) ===
          String(usuarioLogueado.vendedorNit)
      );

      const cotizacionesVisibles =
  usuarioLogueado?.perfil === "ADMIN"
    ? cotizaciones
    : cotizaciones.filter(cot => {

        const cliente =
          clientes.find(
            cli =>
              cli.id === cot.clienteId
          );

        return (
          cliente?.responsable ===
          usuarioLogueado.vendedorNit
        );

      });




const totalProspectos =
  clientesVisibles.filter(
    c => c.tipo === "PROSPECTO"
  ).length;

const totalClientes =
  clientesVisibles.filter(
    c => c.tipo === "CLIENTE"
  ).length;

  console.log("Clientes en estado:", clientes.length);
  console.log("Clientes visibles:", clientesVisibles.length);
  console.log("Tipos:", clientesVisibles.map(c => c.tipo));


const totalCotizaciones =
  cotizacionesVisibles.length;

const GRUPOS_PRIORIDAD = {
  atrasadas: 0,
  hoy: 1,
  sinProgramacion: 2,
  futuras: 3
};



const clientesFiltrados = clientesVisibles.filter(
  (cliente) => {

    if (estadoFiltro) {

  const cotizacionesCliente =
  cotizaciones.filter(
    (c) => {

      if (
        String(c.clienteId) !==
        String(cliente.id)
      ) {
        return false;
      }

      const fechaCotizacion =
        new Date(c.fecha);

      if (
        fechaDesdeFiltro &&
        fechaCotizacion <
        new Date(fechaDesdeFiltro)
      ) {
        return false;
      }

      if (
        fechaHastaFiltro &&
        fechaCotizacion >
        new Date(fechaHastaFiltro)
      ) {
        return false;
      }

      return true;

    }
  );
  const tieneEstado =
    cotizacionesCliente.some(
      (c) => {

        if (estadoFiltro === "ganadas") {
          return c.estado === "Ganada";
        }

        if (estadoFiltro === "pendientes") {
          return (
            c.estado !== "Ganada" &&
            c.estado !== "Perdida"
          );
        }

        if (estadoFiltro === "perdidas") {
          return c.estado === "Perdida";
        }

        return true;

      }
    );

  if (!tieneEstado) {
    return false;
  }

}

    const grupoFiltro =
      GRUPOS_PRIORIDAD[prioridadFiltro];

    if (
      grupoFiltro !== undefined &&
      getPrioridadCliente(cliente.id).grupo !== grupoFiltro
    ) {
      return false;
    }

    const nombreComercial =
      cliente.nombreComercial
        ?.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") || "";

    const nombre =
      cliente.nombre
        ?.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") || "";

    const telefono =
      cliente.telefono
        ?.toLowerCase() || "";

    const nit =
      cliente.nit
        ?.toLowerCase() || "";

    const tipo =
      cliente.tipo
        ?.toLowerCase() || "";

const estado=
      cliente.estado
        ?.toLowerCase() || "";
    return (

      nombreComercial.includes(textoBusqueda) ||

      nombre.includes(textoBusqueda) ||

      telefono.includes(textoBusqueda) ||

      nit.includes(textoBusqueda) ||

      tipo.includes(textoBusqueda) ||
     
      estado.includes(textoBusqueda) 

    );

  }
);

  const clientesOrdenados = [...clientesFiltrados].sort((a, b) => {
    const prioridadA = getPrioridadCliente(a.id);
    const prioridadB = getPrioridadCliente(b.id);

    if (prioridadA.grupo !== prioridadB.grupo) {
      return prioridadA.grupo - prioridadB.grupo;
    }

    if (prioridadA.fechaGestion && prioridadB.fechaGestion) {
      const fechaA = new Date(prioridadA.fechaGestion);
      const fechaB = new Date(prioridadB.fechaGestion);

      if (fechaA.getTime() !== fechaB.getTime()) {
        return fechaA - fechaB;
      }
    }

    return (a.nombreComercial || "").localeCompare(b.nombreComercial || "");
  });

  const editarCliente = (cliente) => {
 
/*
  console.log("CLIENTE EDITAR");

  console.log(cliente);   
*/
  setClienteEditando(cliente);

  setFormCliente({

  ...cliente,

  contactoNombre:
    cliente.contactos?.[0]?.nombre || "",

  contactoCargo:
    cliente.contactos?.[0]?.cargo || "",

  contactoCelular:
    cliente.contactos?.[0]?.celular || "",

  contactoEmail:
    cliente.contactos?.[0]?.email || ""

});

  setMostrarOtroCultivo(
  cliente.cultivo === "Otros"
    );

  setShowModalCliente(true);

};
  
  if (!usuarioLogueado) {
  return <Navigate to="/login" replace />;
}


  return (
  <>
    <div className="usuario-logueado">

  <div className="usuario-info">
    👤 {usuarioLogueado?.nombre}
    {" - "}
    {usuarioLogueado?.perfil}
  </div>


<div className="indicadores">

  <div className="indicador-card">
    📋 Prospectos: {totalProspectos}
  </div>

  <div className="indicador-card">
    🏢 Clientes: {totalClientes}
  </div>

  <div className="indicador-card">
    📄 Cotizaciones: {totalCotizaciones}
  </div>

</div>








</div>
      <h3 className="titulo-seccion">Clientes</h3>

      {(
  prioridadFiltro ||
  estadoFiltro ||
  comercialFiltro ||
  fechaDesdeFiltro ||
  fechaHastaFiltro
) && (

<div
  className="alert alert-info d-flex justify-content-between align-items-center"
>

  <div>

    <strong>
      🔎 Filtros activos
    </strong>

    <br />

    {nombreComercialFiltro &&
      <>Comercial: {nombreComercialFiltro} | </>
    }

    {estadoFiltro &&
      <>Estado: {estadoFiltro} | </>
    }

    {prioridadFiltro &&
      <>Prioridad: {prioridadFiltro} | </>
    }

    {fechaDesdeFiltro &&
      <>Desde: {fechaDesdeFiltro} </>
    }

    {fechaHastaFiltro &&
      <>Hasta: {fechaHastaFiltro}</>
    }

  </div>

  <Button
    size="sm"
    variant="outline-primary"
    onClick={() =>
      navigate("/clientes")
    }
  >
    Limpiar filtros
  </Button>

</div>

)}





      <div className="botones-principales"></div>
      <div>
      <Button

        onClick={() => {

        setClienteEditando(null);

        setFormCliente(clienteInicial);

        setMostrarOtroCultivo(false);

        setShowModalCliente(true);

      }}
      >

        ➕ Nuevo Prospecto

      </Button>

  {
    usuarioLogueado?.perfil === "ADMIN" && (

      <>

        <Button
          variant="primary"
          onClick={() =>
            fileClientesRef.current.click()
          }
        >
          📥 Importar Clientes ERP
        </Button>

        <Button
          variant="success"
          onClick={() =>
            fileCotizacionesRef.current.click()
          }
        >
          📥 Importar Cotizaciones ERP
        </Button>

      </>

    )
  }

  </div>

    <input
    type="file"
    accept=".xlsx,.xls"
    ref={fileClientesRef}
    onChange={importarClientesERP}
    style={{ display: "none" }}
    />

    <input
    type="file"
    accept=".xlsx,.xls"
    ref={fileCotizacionesRef}
    onChange={importarCotizacionesERP}
    style={{ display: "none" }}
    />

   







      <Form.Control
        type="text"
        placeholder="Buscar cliente..."
        value={busqueda}
        onChange={(e) =>
          setBusqueda(e.target.value)}

        style={{
          marginBottom: "15px",
          maxWidth: "300px"
        }}
      />
        

      <div className="leyenda-prioridades">
      <span>
        <i className="leyenda-punto leyenda-red" />
        Atrasadas
      </span>

      <span>
        <i className="leyenda-punto leyenda-yellow" />
        Para hoy
      </span>

      <span>
        <i className="leyenda-punto leyenda-orange" />
        Sin programación
      </span>

      <span>
        <i className="leyenda-punto leyenda-green" />
        Futuras
      </span>

      <span>
        <i className="leyenda-punto leyenda-blue" />
        Exitosas
      </span>

      <span>
        <i className="leyenda-punto leyenda-gray" />
        Perdidas
      </span>
    </div>

    <Table striped bordered hover responsive>
      
      
  <thead>

    <tr>

      <th>Estado</th>

      <th>Nombre Ccial / Cliente</th>

      <th>Razón Social</th>

      <th>Tipo</th>
      
      <th>Estado Cliente</th>

      <th>Teléfono</th>

      <th>Último Seguimiento</th>

      <th>Abiertas</th>

      <th>Acciones</th>

    </tr>

  </thead>

  <tbody>

    {clientesOrdenados.map((cliente) => {

      const estado = getEstadoCliente(cliente.id);

      return (

        <tr key={cliente.id}>

          <td>

            <div
              className={`estado-dot estado-${estado}`}
            />

          </td>

          <td>

            <strong>
              {cliente.nombreComercial}
            </strong>

          </td>  

          <td>
              {cliente.nombre}
          </td> 

          <td>
              {cliente.tipo}
          </td>

          <td>
            {cliente.estado}
          </td>   

          <td>
            {cliente.telefono}
          </td>

          <td>
            {getUltimoComentario(cliente.id)}
          </td>

          <td>
            {getCotizacionesAbiertas(cliente.id)}
          </td>

          <td>
            <div
              style={{
                display:"flex",
                gap: "5px",
                flexWrap: "nowwrap"
              }}
              >
            
                <Button
                  size="sm"
                  onClick={() =>
                    navigate(`/cliente/${cliente.id}`)
                  }
                >

                  Gestión

                </Button>
              
                <Button
                  size="sm"
                  variant="success"
                  style={{ marginLeft: "5px" }}

                  onClick={() => editarCliente(cliente)}
                >

                  Editar

                </Button>  
            </div>
          </td>

        </tr>

      );

    })}

  </tbody>

</Table>

  <Modal
      show={showModalCliente}
      onHide={() => setShowModalCliente(false)}
    >

      <Modal.Header closeButton>

        <Modal.Title>
          Nuevo Prospecto
        </Modal.Title>

      </Modal.Header>

      <Modal.Body>

      <Form>

        <Form.Group className="mb-3">
            
            <Form.Label>
              Nit o C.C.
            </Form.Label>

            <Form.Control
              type="text"
              name="nit"
              value={formCliente.nit}
              onChange={handleChangeCliente}
              placeholder="Ingrese nit o cedula"
            />

        </Form.Group>

        <Form.Group className="mb-3">

            <Form.Label>
              Nombre o Razón Social
            </Form.Label>

            <Form.Control
              type="text"
              name="nombre"
              placeholder="Ingrese nombre"
              value={formCliente.nombre}
              onChange={handleChangeCliente}
              placeholder="Ingrese nombre"
            />

        </Form.Group>

        <Form.Group className="mb-3">

            <Form.Label>
              Nombre Comercial
            </Form.Label>

            <Form.Control
              type="text"
              name="nombreComercial"
              value={formCliente.nombreComercial}
              onChange={handleChangeCliente}
              placeholder="Ingrese nombre comercial"

            />

        </Form.Group>

        <Form.Group className="mb-3">

          <Form.Label>
            Cultivo
          </Form.Label>

          <Form.Select
            name="cultivo"
            value={formCliente.cultivo}
            onChange={handleChangeCliente}
          >

            <option value="">
              Seleccione cultivo
            </option>

            {cultivos.map((cultivo) => (

              <option
                key={cultivo}
                value={cultivo}
              >

                {cultivo}

              </option>

            ))}
        
          </Form.Select>
        </Form.Group>
          {mostrarOtroCultivo && (

          <Form.Group className="mb-3">

            <Form.Label>
              <strong> Especifique cultivo</strong>
              
            </Form.Label>

            <Form.Control
              type="text"
              name="cultivoOtro"
              value={formCliente.cultivoOtro}
              onChange={handleChangeCliente}
              placeholder="Ingrese cultivo"
            />

          </Form.Group>

          )}

        




          <Form.Group className="mb-3">
            
            <Form.Label>
              Telefono
            </Form.Label>
            
            <Form.Control
              type="tel"
              name="telefono"
              value={formCliente.telefono}
              onChange={handleChangeCliente}
              placeholder="Ingrese telefono"
            
            />

          </Form.Group>

        <Form.Group className="mb-3">
            
            <Form.Label>
              Correo Electrónico 
            </Form.Label>
            
            <Form.Control
              type="e-mail"
              name="email"
              value={formCliente.email}
              onChange={handleChangeCliente}
              placeholder="Ingrese correo electronico"
            
            />

        </Form.Group>

        <Form.Group className="mb-3">
            
            <Form.Label>
              Ciudad
            </Form.Label>

            <Form.Control
              type="text"
              name="ciudad"
              value={formCliente.ciudad}
              onChange={handleChangeCliente}
              placeholder="Ingrese ciudad"
            />

        </Form.Group>

        <Form.Group className="mb-3">
            <Form.Label>
              Observaciones
            </Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="observacion"
              value={formCliente.observacion}
              onChange={handleChangeCliente}
              placeholder="Ingrese observaciones"
              style={{
                resize: "none",
                overflowY: "scroll"
              }}
              
            />
        </Form.Group>  
        
        <Form.Group className="mb-3">

        <Form.Label>
          Estado
        </Form.Label>

        <Form.Select
          name="estado"
          value={formCliente.estado}
          onChange={handleChangeCliente}
        >

          <option value="ACTIVO">
            ACTIVO
          </option>

          <option value="INACTIVO">
            INACTIVO
          </option>

        </Form.Select>

      </Form.Group>

        <hr />

      <h5 className="titulo-seccion">Contacto Principal</h5> 

      <Form.Group className="mb-3">

        <Form.Label>
          Nombre Contacto
        </Form.Label>

        <Form.Control
          type="text"
          name="contactoNombre"
          value={formCliente.contactoNombre}
          onChange={handleChangeCliente}
          placeholder="Ingrese nombre contacto"
        />

      </Form.Group> 
         
      <Form.Group className="mb-3">

        <Form.Label>
          Cargo
        </Form.Label>

        <Form.Control
          type="text"
          name="contactoCargo"
          value={formCliente.contactoCargo}
          onChange={handleChangeCliente}
          placeholder="Ingrese cargo"
        />

      </Form.Group>

      <Form.Group className="mb-3">

      <Form.Label>
        Celular Contacto
      </Form.Label>

      <Form.Control
        type="text"
        name="contactoCelular"
        value={formCliente.contactoCelular}
        onChange={handleChangeCliente}
        placeholder="Ingrese celular"
      />

    </Form.Group>
    
    <Form.Group className="mb-3">

      <Form.Label>
        Email Contacto
      </Form.Label>

      <Form.Control
        type="email"
        name="contactoEmail"
        value={formCliente.contactoEmail}
        onChange={handleChangeCliente}
        placeholder="Ingrese email contacto"
      />

    </Form.Group>





    </Form>

      </Modal.Body>

      <Modal.Footer>

        <Button
        onClick={guardarProspecto}
      >

        Guardar

      </Button>      

        <Button
          variant="secondary"
          onClick={() => setShowModalCliente(false)}
        >

          Cerrar

        </Button>

      </Modal.Footer>

    </Modal>
  


  </>
);
};

export default Clientes;
