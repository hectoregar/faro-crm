import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "react-bootstrap";
import "../styles/Clientes.css";

function Dashboard() {
  
  const [clientes, setClientes] =
    useState([]);

  const [cotizaciones, setCotizaciones] = useState([]);

  const [seguimientos, setSeguimientos] = useState([]);

  const [fechaDesde, setFechaDesde] =
  useState("");

  const [fechaHasta, setFechaHasta] =
  useState("");

  const [fechaDesdeFiltro,
  setFechaDesdeFiltro] =
  useState("");

  const [fechaHastaFiltro,
    setFechaHastaFiltro] =
    useState("");

  const [comercialSeleccionado,
    setComercialSeleccionado
    ] = useState("");

    const navigate = useNavigate();

  useEffect(() => {

    
    const dataClientes =
      JSON.parse(
        localStorage.getItem(
          "clientes-prod"
        )
      ) || [];

    const dataCotizaciones =
      JSON.parse(
        localStorage.getItem(
          "cotizaciones-prod"
        )
      ) || [];

    

    const dataSeguimientos = JSON.parse( localStorage.getItem("seguimientos-prod") ) || [];
    
    setClientes(dataClientes);

    setCotizaciones(
      dataCotizaciones
    );

    setSeguimientos(
      dataSeguimientos
    );

  }, []);


  const usuarioLogueado =
  JSON.parse(
    localStorage.getItem(
      "usuario-logueado"
    )
  );

console.log(usuarioLogueado);

  const comerciales = cotizaciones
  .filter(
    (c) =>
      c.vendedorNit &&
      c.vendedor
  )
  .filter(
    (comercial, index, array) =>
      index ===
      array.findIndex(
        (c) =>
          String(c.vendedorNit) ===
          String(comercial.vendedorNit)
      )
  );

  const clientesVisibles =
  usuarioLogueado?.perfil === "ADMIN"
    ? comercialSeleccionado
      ? clientes.filter(
          (c) =>
            String(c.responsable) ===
            String(comercialSeleccionado)
        )
      : clientes
    : clientes.filter(
        (c) =>
          String(c.responsable) ===
          String(usuarioLogueado.vendedorNit)
      );

  const cotizacionesVisibles =
    usuarioLogueado?.perfil === "ADMIN"
      ? comercialSeleccionado
        ? cotizaciones.filter(
            (c) =>
              String(c.vendedorNit) ===
              String(comercialSeleccionado)
          )
        : cotizaciones
      : cotizaciones.filter(
          (c) =>
            String(c.vendedorNit) ===
            String(usuarioLogueado.vendedorNit)
        );

  console.log(
    "COMERCIAL SELECCIONADO:",
    comercialSeleccionado
  );

  console.log(
    "COTIZACIONES VISIBLES:",
    cotizacionesVisibles.length
  );



     console.log(
  "FECHAS ERP:"
    );

    console.log(
      cotizacionesVisibles.map(
        c => c.fecha
      )
    );

  const getPrioridadCotizacionDashboard = (cotizacion) => {
    if (cotizacion.estado === "Ganada") {
      return "blue";
    }

    if (cotizacion.estado === "Perdida") {
      return "gray";
    }

    const seguimientosCotizacion = seguimientos
      .filter(
        (s) =>
          String(s.numeroCotizacion) ===
          String(cotizacion.numeroCotizacion)
      )
      .sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

    const ultimoSeguimiento = seguimientosCotizacion[0];

    if (!ultimoSeguimiento?.proximaGestion) {
      return "orange";
    }

    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    const proximaGestion = new Date(
      `${ultimoSeguimiento.proximaGestion}T00:00:00`
    );
    proximaGestion.setHours(0, 0, 0, 0);

    if (proximaGestion < hoy) {
      return "red";
    }

    if (proximaGestion.getTime() === hoy.getTime()) {
      return "yellow";
    }

    return "green";
  };




  const cotizacionesPeriodo =
  cotizacionesVisibles.filter(
    (c) => {

      if (
        !fechaDesdeFiltro &&
        !fechaHastaFiltro
      ) {
        return true;
      }

      const fechaCot =
        new Date(c.fecha);

      if (
        fechaDesdeFiltro &&
        fechaCot <
        new Date(fechaDesdeFiltro)
      ) {
        return false;
      }

      if (
        fechaHastaFiltro &&
        fechaCot >
        new Date(fechaHastaFiltro)
      ) {
        return false;
      }

      return true;

    }
  );

  const totalClientes =
  clientesVisibles.filter(
    c => c.tipo === "CLIENTE"
  ).length;

const totalProspectos =
  clientesVisibles.filter(
    c => c.tipo === "PROSPECTO"
  ).length;

const totalCotizaciones =
  cotizacionesPeriodo.length;

const exitosas =
  cotizacionesPeriodo.filter(
    c => c.estado === "Ganada"
  ).length;

const perdidas =
  cotizacionesPeriodo.filter(
    c => c.estado === "Perdida"
  ).length;

const pendientes =
  cotizacionesPeriodo.filter(
    c =>
      c.estado !== "Ganada" &&
      c.estado !== "Perdida"
  ).length;

  const cotizacionesAbiertasDashboard =
  cotizacionesPeriodo.filter(
    (c) =>
      c.estado !== "Ganada" &&
      c.estado !== "Perdida"
  );

  const atrasadasDashboard =
    cotizacionesAbiertasDashboard.filter(
      (c) =>
        getPrioridadCotizacionDashboard(c) === "red"
    ).length;

  const paraHoyDashboard =
    cotizacionesAbiertasDashboard.filter(
      (c) =>
        getPrioridadCotizacionDashboard(c) === "yellow"
    ).length;

  const sinProgramacionDashboard =
    cotizacionesAbiertasDashboard.filter(
      (c) =>
        getPrioridadCotizacionDashboard(c) === "orange"
    ).length;

  const futurasDashboard =
    cotizacionesAbiertasDashboard.filter(
      (c) =>
        getPrioridadCotizacionDashboard(c) === "green"
    ).length;

    console.log(
      "VISIBLES:",
      cotizacionesPeriodo.length
    );

    console.log(
      "PERIODO:",
      cotizacionesPeriodo.length
    );

    console.log(
      "DESDE FILTRO:",
      fechaDesdeFiltro
    );

    console.log(
      "HASTA FILTRO:",
      fechaHastaFiltro
    );

  const aplicarFiltro = () => {
    
  console.log("DESDE:", fechaDesde);
  console.log("HASTA:", fechaHasta);
  setFechaDesdeFiltro(
    fechaDesde
  );

  setFechaHastaFiltro(
    fechaHasta
  );
  

};

const limpiarFiltro = () => {

  setFechaDesde("");
  setFechaHasta("");

  setFechaDesdeFiltro("");
  setFechaHastaFiltro("");

};




const efectividad =
  totalCotizaciones > 0
    ? (
        (exitosas /
          totalCotizaciones) * 100
      ).toFixed(1)
    : 0;

  const valorCotizado =
  cotizacionesPeriodo.reduce(
    (acum, c) =>
      acum + Number(c.valor || 0),
    0
  );

const valorExitoso =
  cotizacionesPeriodo
    .filter(
      c => c.estado === "Ganada"
    )
    .reduce(
      (acum, c) =>
        acum + Number(c.valor || 0),
      0
    );

const valorPendiente =
  cotizacionesPeriodo
    .filter(
      c =>
        c.estado !== "Ganada" &&
        c.estado !== "Perdida"
    )
    .reduce(
      (acum, c) =>
        acum + Number(c.valor || 0),
      0
    ); 
  
  const porcentajeMontoPendiente =
  valorCotizado > 0
    ? (
        (valorPendiente / valorCotizado) * 100
      ).toFixed(1)
    : 0;

 const irACotizaciones = (filtro) => {

    const params =
      new URLSearchParams();

    params.set(
      "prioridad",
      filtro
    );

    if (
      usuarioLogueado?.perfil === "ADMIN" &&
      comercialSeleccionado
    ) {

      params.set(
        "comercial",
        comercialSeleccionado
      );

    }

    if (fechaDesdeFiltro) {
      params.set(
        "desde",
        fechaDesdeFiltro
      );
    }

    if (fechaHastaFiltro) {
      params.set(
        "hasta",
        fechaHastaFiltro
      );
    }

    navigate(
      `/clientes?${params.toString()}`
    );

  };

const irACotizacionesEstado = (estado) => {

  const params =
    new URLSearchParams();

  params.set(
    "estado",
    estado
  );

  if (
    usuarioLogueado?.perfil === "ADMIN" &&
    comercialSeleccionado
  ) {

    params.set(
      "comercial",
      comercialSeleccionado
    );

  }

  if (fechaDesdeFiltro) {
    params.set(
      "desde",
      fechaDesdeFiltro
    );
  }

  if (fechaHastaFiltro) {
    params.set(
      "hasta",
      fechaHastaFiltro
    );
  }

  navigate(
    `/clientes?${params.toString()}`
  );

};





console.log("USUARIO");
console.log(usuarioLogueado);

console.log("VENDEDOR NIT");
console.log(
  usuarioLogueado.vendedorNit
);


  return (

  <div>

      <h2>
        📊 Dashboard Comercial</h2>

      {usuarioLogueado?.perfil === "ADMIN" && (

        <div className="campo-filtro">

          <label>Comercial</label>

          <select
            value={comercialSeleccionado}
            onChange={(e) =>
              setComercialSeleccionado(
                e.target.value
              )
            }
          >

            <option value="">
              Todos
            </option>

            {comerciales.map((comercial) => (

              <option
                key={comercial.vendedorNit}
                value={comercial.vendedorNit}
              >
                {comercial.vendedor}
              </option>

            ))}

          </select>

        </div>

      )}

    <div className="filtros-dashboard">

    <div className="campo-filtro">
      <label>Desde</label>
      <input
        type="date"
        value={fechaDesde}
        onChange={(e) =>
          setFechaDesde(e.target.value)}
      />
    </div>

    <div className="campo-filtro">
      <label>Hasta</label>
      <input
        type="date"
        value={fechaHasta}
        onChange={(e) =>
          setFechaHasta(e.target.value)}
      />
    </div>
    
    
    <Button
      type="button"
      onClick={aplicarFiltro}
    >
      Aplicar
    </Button>

        <Button
          type="button"
          onClick={limpiarFiltro }
        >
          Limpiar
        </Button>
  </div>

      <hr />

      <div className="indicadores">

        <div className="indicador-card">
          📋 Prospectos:
          {totalProspectos}
        </div>

        <div className="indicador-card">
          🏢 Clientes:
          {totalClientes}
        </div>

        <div className="indicador-card">
          📄 Cotizaciones:
          {totalCotizaciones}
        </div>
      </div>
  <div className="indicadores">

  <div
    className="indicador-card"
    onClick={() =>
      irACotizacionesEstado("ganadas")
    }
    style={{ cursor: "pointer" }}
  >
    🔵 Exitosas: {exitosas}
  </div>

  <div
    className="indicador-card"
    onClick={() =>
      irACotizacionesEstado("pendientes")
    }
    style={{ cursor: "pointer" }}
  >
    ⏳ Pendientes: {pendientes}
  </div>

  <div
    className="indicador-card"
    onClick={() =>
      irACotizacionesEstado("perdidas")
    }
    style={{ cursor: "pointer" }}
  >
    ⚫ Perdidas: {perdidas}
  </div>

    <div className="indicador-card">
      📈 Efectividad:
      {efectividad}%
    </div>
  </div>

   <div className="indicadores">

    <div className="indicador-card"
      onClick={() =>
        irACotizaciones("atrasadas")
      }
      style={{ cursor: "pointer" }}
    >
      🔴 Atrasadas: {atrasadasDashboard}
    </div>

    <div
      className="indicador-card"
      onClick={() =>
        irACotizaciones("hoy")
      }
      style={{ cursor: "pointer" }}
    >
      🟡 Para hoy: {paraHoyDashboard}
    </div>

    <div className="indicador-card"
      onClick={() =>
      irACotizaciones("sinProgramacion")
    }
      style={{ cursor: "pointer" }}
    >
      🟠 Sin programación: {sinProgramacionDashboard}
    </div>

    <div className="indicador-card"
      onClick={() =>
      irACotizaciones("futuras")
    }
      style={{ cursor: "pointer" }}
    >   
      🟢 Futuras: {futurasDashboard}
    </div>
  </div>

  <div className="indicadores">
      <div className="indicador-card">
        💰 Monto cotizado:{" "}
        ${valorCotizado.toLocaleString("es-CO")}
      </div>

        <div className="indicador-card">
          ⏳ Monto pendiente:{" "}
          ${valorPendiente.toLocaleString("es-CO")}
        </div>

    <div className="indicador-card">
    🎯 Monto pendiente: {porcentajeMontoPendiente}%
    </div>
  </div>

  

</div>

  );

}

export default Dashboard;
