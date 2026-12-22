const ETIQUETAS_ROL = { admin: 'Administrador', operador: 'Operador' };
const ETIQUETAS_EVENTO = {
  inscripcion_creada: 'Inscripción creada',
  inscripcion_modificada: 'Inscripción modificada',
  inscripcion_eliminada: 'Inscripción eliminada',
  inscripcion_finalizada: 'Inscripción finalizada',
  inscripcion_anulada: 'Inscripción anulada',
  constancia_reenviada: 'Constancia reenviada',
  acreditacion_reenviada: 'Acreditación reenviada',
  acreditacion_verificada: 'Acreditación verificada',
  ponente_creado: 'Ponente creado',
  ponente_modificado: 'Ponente modificado',
  ponente_eliminado: 'Ponente eliminado',
  auspiciante_creado: 'Auspiciante creado',
  auspiciante_eliminado: 'Auspiciante eliminado',
  materiales_actualizados: 'Materiales actualizados',
  materiales_enviados: 'Materiales enviados',
  usuario_creado: 'Usuario creado',
  usuario_modificado: 'Usuario modificado',
  usuario_eliminado: 'Usuario eliminado',
  notificacion_creada: 'Notificación creada',
  notificacion_modificada: 'Notificación modificada',
  notificacion_eliminada: 'Notificación eliminada',
  config_modificada: 'Configuración modificada',
  encuentro_modificado: 'Registro del encuentro modificado',
  encuentro_ocultado: 'Registro del encuentro ocultado',
};
const ETIQUETAS_ALIMENTACION = {
  sin_restriccion: 'Sin restricción',
  vegano: 'Vegano',
  sin_tacc: 'Sin TACC',
  sin_lactosa: 'Sin lactosa',
  otro: 'Otro',
};
const TITULOS_VISTA = {
  dashboard: 'Dashboard',
  inscripciones: 'Inscripciones',
  ponentes: 'Ponentes',
  auspiciantes: 'Auspiciantes',
  materiales: 'Materiales por taller',
  programa: 'Programa del Encuentro',
  encuentro: 'Importar listado',
  pagos: 'Gestión de pagos y cuotas',
  notificaciones: 'Notificaciones a la app móvil',
  asignaciones: 'Asignaciones',
  acreditaciones: 'Acreditaciones',
  comidas: 'Gestión de Menús',
  asistencias: 'Asistencias',
  certificados: 'Certificados',
  eventos: 'Registro de eventos',
  usuarios: 'Usuarios',
  permisos: 'Permisos del sistema',
};
const ETIQUETAS_PAGO = {
  no_pagado: 'No pagado',
  pago_parcial: 'Pago parcial',
  pago_completo: 'Pago completo',
};
const TZ_SALTA = 'America/Argentina/Salta';

function el(id) {
  return document.getElementById(id);
}

const vistaLogin = el('vistaLogin');
const vistaPanel = el('vistaPanel');
const formLogin = el('formLogin');
const mensajeLogin = el('mensajeLogin');
const mensajePanel = el('mensajePanel');
const mensajeEncuentro = el('mensajeEncuentro');
const mensajeUsuarios = el('mensajeUsuarios');
const resumenEncuentro = el('resumenEncuentro');
const formImportarEncuentro = el('formImportarEncuentro');
const archivoEncuentro = el('archivoEncuentro');
const botonImportar = el('botonImportar');
const botonVaciarEncuentro = el('botonVaciarEncuentro');
const botonSalir = el('botonSalir');
const resumenInscripciones = el('resumenInscripciones');
const resumenEventos = el('resumenEventos');
const resumenAcreditaciones = el('resumenAcreditaciones');
const resumenComidas = el('resumenComidas');
const modalEditar = el('modalEditarInscripcion');
const modalEditarInfo = el('modalEditarInfo');
const modalEditarTalleres = el('modalEditarTalleres');
const botonGuardarEdicion = el('botonGuardarEdicion');
const botonCancelarEdicion = el('botonCancelarEdicion');
const modalUsuario = el('modalUsuario');
const modalUsuarioTitulo = el('modalUsuarioTitulo');
const modalUsuarioUsername = el('modalUsuarioUsername');
const modalUsuarioNombre = el('modalUsuarioNombre');
const modalUsuarioPassword = el('modalUsuarioPassword');
const modalUsuarioRol = el('modalUsuarioRol');
const modalUsuarioActivo = el('modalUsuarioActivo');
const botonGuardarUsuario = el('botonGuardarUsuario');
const botonCancelarUsuario = el('botonCancelarUsuario');
const modalQr = el('modalQr');
const qrInfo = el('qrInfo');
const qrImagen = el('qrImagen');
const qrPdfLink = el('qrPdfLink');
const qrPulseraPngLink = el('qrPulseraPngLink');
const qrPulseraPdfLink = el('qrPulseraPdfLink');
const botonReenviarQr = el('botonReenviarQr');
const botonCerrarQr = el('botonCerrarQr');
const buscarDni = el('buscarDni');
const filtroPago = el('filtroPago');
const modalPonente = el('modalPonente');
const formPonente = el('formPonente');
const resumenEncuentroLista = el('resumenEncuentroLista');
const buscarEncuentro = el('buscarEncuentro');
const modalEncuentro = el('modalEncuentro');
const modalEncuentroDni = el('encuentroDni');
const modalEncuentroMarcaTemporal = el('encuentroMarcaTemporal');
const modalEncuentroApellido = el('encuentroApellido');
const modalEncuentroNombre = el('encuentroNombre');
const modalEncuentroEmail = el('encuentroEmail');
const modalEncuentroNacimiento = el('encuentroNacimiento');
const modalEncuentroTelefono = el('encuentroTelefono');
const modalEncuentroProvincia = el('encuentroProvincia');
const modalEncuentroCiudad = el('encuentroCiudad');
const modalEncuentroOcupacion = el('encuentroOcupacion');
const modalEncuentroOpcionPago = el('encuentroOpcionPago');
const botonGuardarEncuentro = el('botonGuardarEncuentro');
const botonCancelarEncuentro = el('botonCancelarEncuentro');
const mensajeEncuentroModal = el('mensajeEncuentroModal');

let talleresActuales = [];
let inscripcionEditando = null;
let talleresEditando = [];
let usuarioEditando = null;
let miSesion = null;
let vistaActiva = 'dashboard';
let dniQrActual = null;
let ponenteEditandoId = null;
let encuentroPersonas = [];
let encuentroEditando = null;
let asistentesData = [];
let asistenteEditando = null;
let eventosData = [];
let eventosPaginaActual = 1;
const EVENTOS_POR_PAGINA = 20;

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text || '';
  return div.innerHTML;
}

function mostrarMensaje(elNodo, texto, tipo) {
  elNodo.textContent = texto || '';
  elNodo.className = `mensaje visible ${tipo || ''}`;
}

async function api(uri, opciones = {}) {
  const res = await fetch(uri, {
    credentials: 'same-origin',
    cache: 'no-store',
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-cache' },
    ...opciones,
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

function formatearFecha(valor) {
  if (!valor) return '';
  const str = String(valor).trim();
  const iso = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (iso) {
    return `${iso[3].padStart(2, '0')}/${iso[2].padStart(2, '0')}/${iso[1]}`;
  }
  // Si es fecha+hora (ISO con T o con hora), formatear en Salta como DD/MM/AAAA - HH:MM
  if (/[T ]\d{1,2}:\d{2}/.test(str)) {
    const fecha = new Date(str);
    if (!Number.isNaN(fecha.getTime())) {
      return new Intl.DateTimeFormat('es-AR', { timeZone: TZ_SALTA, day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }).format(fecha).replace(',', ' -');
    }
  }
  const partes = str.split(/[/\-]/);
  if (partes.length >= 3 && !/[T:]/.test(str)) {
    const d = partes[0].padStart(2, '0');
    const m = partes[1].padStart(2, '0');
    const y = partes[2].length === 2 ? `20${partes[2]}` : partes[2];
    return `${d}/${m}/${y}`;
  }
  const fecha = new Date(str);
  if (Number.isNaN(fecha.getTime())) return valor;
  return new Intl.DateTimeFormat('es-AR', { timeZone: TZ_SALTA, day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }).format(fecha).replace(',', ' -');
}

function mostrarLogin() {
  vistaLogin.hidden = false;
  vistaPanel.hidden = true;
  // Al salir del sistema (logout o sesión vencida) se cierra la ficha y se
  // limpia ?ficha= de la URL, para que al volver a entrar no quede predeterminada.
  cerrarFichaAsistente();
  miSesion = null;
  const sb = el('sidebar');
  const ov = el('sidebarOverlay');
  const tb = document.querySelector('.app-topbar');
  if (sb) sb.hidden = true;
  if (ov) ov.hidden = true;
  if (tb) tb.hidden = true;
  document.body.classList.add('is-login');
}

function mostrarPanel() {
  vistaLogin.hidden = true;
  vistaPanel.hidden = false;
  const esAdmin = miSesion && miSesion.rol === 'admin';
  for (const tab of document.querySelectorAll('.tab-admin')) tab.hidden = !esAdmin;
  const puedeAcreditar = esAdmin || Boolean(miSesion && miSesion.perm_acreditacion);
  for (const tab of document.querySelectorAll('.tab-acreditacion')) tab.hidden = !puedeAcreditar;
  const esAdminOSuperior = miSesion && (miSesion.rol === 'admin' || miSesion.rol === 'superior');
  for (const tab of document.querySelectorAll('[data-vista="asignaciones"]')) tab.hidden = !esAdminOSuperior;
  const vistasSinPermiso = ['eventos', 'usuarios', 'permisos'];
  if (!puedeAcreditar) vistasSinPermiso.push('acreditaciones', 'comidas', 'asistencias');
  if (!esAdminOSuperior) vistasSinPermiso.push('asignaciones');
  // certificados visible para todos autenticados; control fino en backend por perm_certificados, pero no ocultamos aquí
  if (vistasSinPermiso.includes(vistaActiva)) {
    cambiarVista('dashboard');
  } else {
    cambiarVista(vistaActiva);
  }
  const textoUsuario = `${miSesion.nombre || miSesion.usuario} · ${ETIQUETAS_ROL[miSesion.rol] || miSesion.rol}`;
  el('usuarioActual').textContent = textoUsuario;
  const sidebarInfo = el('sidebarUserInfo');
  if (sidebarInfo) sidebarInfo.textContent = textoUsuario;
  const sb = el('sidebar');
  const ov = el('sidebarOverlay');
  const tb = document.querySelector('.app-topbar');
  if (sb) sb.hidden = false;
  if (ov) ov.hidden = false;
  if (tb) tb.hidden = false;
  document.body.classList.remove('is-login');
  // sync sidebar collapsed state
  const collapsed = localStorage.getItem('dramatiza-sidebar') === 'collapsed';
  document.body.classList.toggle('sidebar-collapsed', collapsed && window.innerWidth > 860);
}

let intervaloAcreditaciones = null;
let intervaloComidas = null;

function detenerPollingAcreditaciones() {
  if (intervaloAcreditaciones) { clearInterval(intervaloAcreditaciones); intervaloAcreditaciones = null; }
  if (intervaloComidas) { clearInterval(intervaloComidas); intervaloComidas = null; }
}

function cambiarVista(vista) {
  vistaActiva = vista;
  detenerPollingAcreditaciones();
  // Cambiar de módulo: si no hay ficha abierta, la URL no debe conservar ?ficha=.
  if (!fichaDniActual) quitarParamFicha();
  for (const tab of document.querySelectorAll('.tab')) {
    tab.classList.toggle('activo', tab.dataset.vista === vista);
  }
  for (const nombre of Object.keys(TITULOS_VISTA)) {
    const contenedor = el(`vista${nombre[0].toUpperCase()}${nombre.slice(1)}`);
    if (contenedor) contenedor.hidden = nombre !== vista;
  }
  const titulo = el('tituloPanel');
  if (titulo) titulo.textContent = TITULOS_VISTA[vista] || 'Panel';
  // cerrar sidebar en móvil
  if (window.innerWidth <= 860) {
    const sb = el('sidebar');
    const ov = el('sidebarOverlay');
    if (sb) sb.classList.remove('open');
    if (ov) ov.classList.remove('visible');
  }
  if (vista === 'dashboard') {
    cargarDashboard();
  }
  if (vista === 'ponentes') {
    cargarPonentes();
  }
  if (vista === 'auspiciantes') {
    cargarAuspiciantes();
  }
  if (vista === 'materiales') {
    cargarMateriales();
  }
  if (vista === 'programa') {
    cargarProgramaAdmin();
  }
  if (vista === 'acreditaciones') {
    cargarAcreditaciones();
    intervaloAcreditaciones = setInterval(() => {
      if (vistaActiva === 'acreditaciones' && !document.hidden) cargarAcreditaciones(true);
    }, 15000);
  }
  if (vista === 'comidas') {
    cargarComidas();
    intervaloComidas = setInterval(() => {
      if (vistaActiva === 'comidas' && !document.hidden) cargarComidas(true);
    }, 15000);
  }
  if (vista === 'asistencias') {
    initVistaAsistencias();
  }
  if (vista === 'inscripciones') {
    cargarInscripciones();
    if (subTabInscripcionActiva() === 'encuentro') renderEncuentroPersonas(encuentroPersonas);
  }
  if (vista === 'pagos') {
    cargarPagos();
  }
  if (vista === 'notificaciones') {
    cargarNotificaciones();
  }
  if (vista === 'asignaciones') {
    cargarAsignacionesAdmin();
  }
  if (vista === 'certificados') {
    cargarCertificados();
  }
}

for (const tab of document.querySelectorAll('.tab')) {
  tab.addEventListener('click', () => cambiarVista(tab.dataset.vista));
}

/* ── Sidebar custom ligero ─────────────────────────────── */
(function initSidebar() {
  const btn = el('btnToggleSidebar');
  const sidebar = el('sidebar');
  const overlay = el('sidebarOverlay');
  const filter = el('sidebarFilter');
  if (!btn || !sidebar) return;
  const toggle = () => {
    if (window.innerWidth <= 860) {
      const open = sidebar.classList.toggle('open');
      if (overlay) overlay.classList.toggle('visible', open);
    } else {
      const collapsed = document.body.classList.toggle('sidebar-collapsed');
      localStorage.setItem('dramatiza-sidebar', collapsed ? 'collapsed' : 'expanded');
    }
  };
  btn.addEventListener('click', toggle);
  if (overlay) overlay.addEventListener('click', () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('visible');
  });
  if (filter) {
    filter.addEventListener('input', () => {
      const q = filter.value.trim().toLowerCase();
      for (const link of document.querySelectorAll('.sidebar-link')) {
        const txt = (link.textContent || '').toLowerCase();
        // no ocultar si es título filtrado, solo links
        link.style.display = !q || txt.includes(q) ? '' : 'none';
      }
      for (const title of document.querySelectorAll('.sidebar-section-title')) {
        // ocultar título si todos sus links siguientes están ocultos
        let next = title.nextElementSibling;
        let hasVisible = false;
        while (next && !next.classList.contains('sidebar-section-title') && !next.classList.contains('sidebar-footer')) {
          if (next.classList.contains('sidebar-link') && next.style.display !== 'none' && !next.hidden) { hasVisible = true; break; }
          next = next.nextElementSibling;
        }
        title.style.display = hasVisible || !q ? '' : 'none';
      }
    });
  }
  // Ver más dashboard
  const btnVer = el('btnVerInscripciones');
  if (btnVer) btnVer.addEventListener('click', () => cambiarVista('inscripciones'));
  const btnActDash = el('botonActualizarDashboard');
  if (btnActDash) btnActDash.addEventListener('click', () => cargarDashboard());
})();

function subTabInscripcionActiva() {
  return (document.querySelector('#subTabsInscripciones .sub-tab.activo') || {}).dataset?.sub || 'talleres';
}

function activarSubTabInscripcion(sub) {
  const activa = subTabInscripcionActiva();
  if (activa === sub) return;
  for (const btn of document.querySelectorAll('#subTabsInscripciones .sub-tab')) {
    btn.classList.toggle('activo', btn.dataset.sub === sub);
  }
  el('subInscripcionesTalleres').hidden = sub !== 'talleres';
  el('subInscripcionesAsistentes').hidden = sub !== 'asistentes';
  el('subInscripcionesEncuentro').hidden = sub !== 'encuentro';
  el('subInscripcionesMasivas').hidden = sub !== 'masivas';
  if (sub === 'encuentro') renderEncuentroPersonas(encuentroPersonas);
  if (sub === 'asistentes') {
    if (!asistentesData.length) cargarAsistentes();
    else renderAsistentes(asistentesData);
  }
  if (sub === 'masivas') initAccionesMasivas();
}

document.querySelectorAll('#subTabsInscripciones .sub-tab').forEach((btn) => {
  btn.addEventListener('click', () => activarSubTabInscripcion(btn.dataset.sub));
});

/* ── Acciones masivas (Inscripciones): mover A→B y alta en bloque ────── */
let masivasPreviewAlta = [];

function nombreLargoTaller(t) {
  if (!t) return '';
  const esPrincipalDePar = talleresActuales.some((x) => Number(x.pareja_id) === Number(t.id));
  return t.nombre + (t.pareja_id ? ' — 2° parte' : esPrincipalDePar ? ' — 2 días' : '');
}

function etiquetaOpcionTaller(t, conCupo) {
  const meta = [t.fecha ? formatearFecha(t.fecha) : '', t.hora].filter(Boolean).join(' ');
  const partes = [nombreLargoTaller(t), meta];
  if (conCupo) {
    const libres = Number(t.cupo) - Number(t.inscriptos || 0);
    partes.push(libres > 0 ? `${libres} lugar(es) libre(s)` : 'SIN CUPO');
  }
  return partes.filter(Boolean).join(' · ');
}

function poblarSelectsMasivas() {
  const prev = {
    desde: el('moverDesde').value,
    hacia: el('moverHacia').value,
    alta: el('altaTaller').value,
  };
  const combos = [
    [el('moverDesde'), 'desde'],
    [el('moverHacia'), 'hacia'],
    [el('altaTaller'), 'alta'],
  ];
  for (const [sel, clave] of combos) {
    sel.innerHTML = '';
    const ph = document.createElement('option');
    ph.value = '';
    ph.textContent = 'Elegí un taller…';
    sel.appendChild(ph);
    for (const t of talleresActuales) {
      const o = document.createElement('option');
      o.value = t.id;
      o.textContent = etiquetaOpcionTaller(t, true);
      sel.appendChild(o);
    }
    if (prev[clave] && talleresActuales.some((t) => String(t.id) === prev[clave])) sel.value = prev[clave];
  }
  actualizarCupoDestinoMover();
}

function initAccionesMasivas() {
  poblarSelectsMasivas();
  const panel = el('subInscripcionesMasivas');
  if (panel && !panel.dataset.listo) {
    panel.dataset.listo = '1';
    el('botonCargarOrigen').addEventListener('click', cargarListadoOrigenMasiva);
    el('botonMoverSeleccion').addEventListener('click', moverSeleccionMasiva);
    el('botonPrevisualizarAlta').addEventListener('click', previsualizarAltaMasiva);
    el('botonConfirmarAlta').addEventListener('click', confirmarAltaMasiva);
    el('moverHacia').addEventListener('change', actualizarCupoDestinoMover);
    el('moverDesde').addEventListener('change', () => { el('moverListado').innerHTML = ''; el('moverInfoOrigen').textContent = ''; actualizarConteoMover(); });
  }
}

function idsOrigenConPareja(desde) {
  const ids = new Set([Number(desde)]);
  const tDes = talleresActuales.find((x) => Number(x.id) === Number(desde));
  if (tDes && tDes.pareja_id) ids.add(Number(tDes.pareja_id));
  for (const x of talleresActuales) if (Number(x.pareja_id) === Number(desde)) ids.add(Number(x.id));
  return ids;
}

function actualizarCupoDestinoMover() {
  const t = talleresActuales.find((x) => String(x.id) === String(el('moverHacia').value));
  const span = el('moverCupoDestino');
  if (!t) { span.textContent = ''; return; }
  const libres = Number(t.cupo) - Number(t.inscriptos || 0);
  span.textContent = `Destino "${nombreLargoTaller(t)}": ${libres > 0 ? `${libres} lugar(es) libre(s)` : 'SIN CUPO (el servidor rechazará si no entra)'}`;
}

async function cargarListadoOrigenMasiva() {
  const desde = Number(el('moverDesde').value);
  const hacia = Number(el('moverHacia').value);
  const cont = el('moverListado');
  const info = el('moverInfoOrigen');
  mostrarMensaje(el('mensajeMasivas'), '', '');
  cont.innerHTML = '';
  info.textContent = '';
  if (!desde || !hacia) {
    mostrarMensaje(el('mensajeMasivas'), 'Elegí los talleres origen y destino.', 'error');
    return;
  }
  if (desde === hacia) {
    mostrarMensaje(el('mensajeMasivas'), 'El origen y el destino no pueden ser el mismo taller.', 'error');
    return;
  }
  const origenIds = idsOrigenConPareja(desde);
  const inscripciones = window.__inscripcionesActuales || [];
  const porDni = new Map();
  for (const i of inscripciones) {
    if (!origenIds.has(Number(i.taller_id))) continue;
    const dni = String(i.dni || '');
    if (dni && !porDni.has(dni)) porDni.set(dni, { dni, nombre: i.nombre || '', apellido: i.apellido || '', email: i.email || '' });
  }
  const lista = [...porDni.values()].sort((a, b) => a.apellido.localeCompare(b.apellido, 'es') || a.nombre.localeCompare(b.nombre, 'es'));
  const tOrigen = talleresActuales.find((x) => String(x.id) === String(desde));
  info.textContent = `${lista.length} inscripto(s) distintos en "${nombreLargoTaller(tOrigen)}"${origenIds.size > 1 ? ' (ambas partes del par se quitan juntas)' : ''}. Tildá a quiénes mover.`;
  actualizarCupoDestinoMover();
  if (!lista.length) {
    cont.innerHTML = '<p class="ayuda">No hay inscriptos en ese taller.</p>';
    actualizarConteoMover();
    return;
  }
  const wrap = document.createElement('div');
  wrap.className = 'tabla-envoltura';
  const tabla = document.createElement('table');
  tabla.id = 'tablaMoverOrigen';
  tabla.innerHTML = '<thead><tr><th style="width:2.2rem;"><input type="checkbox" id="moverTodos" aria-label="Seleccionar todos"></th><th>DNI</th><th>Apellido y nombre</th></tr></thead><tbody></tbody>';
  const tbody = tabla.querySelector('tbody');
  for (const p of lista) {
    const fila = document.createElement('tr');
    const tdC = document.createElement('td');
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.dataset.dni = p.dni;
    cb.addEventListener('change', actualizarConteoMover);
    tdC.appendChild(cb);
    fila.appendChild(tdC);
    const tdD = document.createElement('td');
    tdD.textContent = p.dni;
    fila.appendChild(tdD);
    const tdN = document.createElement('td');
    tdN.textContent = `${p.apellido}${p.apellido && p.nombre ? ', ' : ''}${p.nombre}`.replace(/^,\s*/, '') || '—';
    fila.appendChild(tdN);
    tbody.appendChild(fila);
  }
  tabla.querySelector('#moverTodos').addEventListener('change', (e) => {
    for (const cb of tabla.querySelectorAll('tbody input[type=checkbox]')) cb.checked = e.target.checked;
    actualizarConteoMover();
  });
  wrap.appendChild(tabla);
  cont.appendChild(wrap);
  actualizarConteoMover();
}

function actualizarConteoMover() {
  const cont = el('moverListado');
  const n = cont ? cont.querySelectorAll('tbody input[type=checkbox]:checked').length : 0;
  const btn = el('botonMoverSeleccion');
  btn.textContent = `Mover seleccionados (${n})`;
  btn.disabled = n === 0;
}

async function moverSeleccionMasiva() {
  const desde = Number(el('moverDesde').value);
  const hacia = Number(el('moverHacia').value);
  const dnis = [...el('moverListado').querySelectorAll('tbody input[type=checkbox]:checked')].map((c) => c.dataset.dni);
  if (!dnis.length) return;
  const tOrigen = talleresActuales.find((x) => String(x.id) === String(desde));
  const tDestino = talleresActuales.find((x) => String(x.id) === String(hacia));
  const ok = window.confirm(`¿Mover ${dnis.length} inscripto(s) de\n"${nombreLargoTaller(tOrigen)}"\na "${nombreLargoTaller(tDestino)}"?\n\nSe quitan del origen y se agregan al destino (validando cupo y horario). Queda registrado en Eventos.`);
  if (!ok) return;
  const btn = el('botonMoverSeleccion');
  btn.disabled = true;
  const r = await api('/api/admin/inscripciones/mover', { method: 'POST', body: JSON.stringify({ desde, hacia, dnis }) });
  btn.disabled = false;
  if (!r.ok) {
    mostrarMensaje(el('mensajeMasivas'), r.data.error || 'No se pudo mover el grupo.', 'error');
    return;
  }
  const partes = [`Movidos: ${r.data.movidos}`];
  if (Array.isArray(r.data.omitidos) && r.data.omitidos.length) partes.push(`ya estaban: ${r.data.omitidos.length}`);
  if (Array.isArray(r.data.no_inscriptos) && r.data.no_inscriptos.length) partes.push(`no inscriptos en origen: ${r.data.no_inscriptos.length}`);
  if (Array.isArray(r.data.errores) && r.data.errores.length) partes.push(`errores: ${r.data.errores.map((e) => `${e.dni} (${e.error})`).join(', ')}`);
  const conError = Array.isArray(r.data.errores) && r.data.errores.length;
  mostrarMensaje(el('mensajeMasivas'), partes.join(' · '), conError ? 'error' : 'ok');
  await cargarDatos();
  poblarSelectsMasivas();
  await cargarListadoOrigenMasiva();
}

function parsearPersonasAlta(texto) {
  const filas = [];
  const lineas = String(texto || '').split(/\r?\n/);
  lineas.forEach((linea, idx) => {
    const l = linea.trim();
    if (!l) return;
    const campos = l.split(/[\t;,]/).map((c) => c.trim());
    const dni = String(campos[0] || '').replace(/\D/g, '');
    const errores = [];
    if (!/^\d{7,8}$/.test(dni)) errores.push('DNI inválido');
    const resto = campos.slice(1).filter((c) => c !== '');
    let apellido = '';
    let nombre = '';
    if (resto.length >= 2) {
      apellido = resto[0];
      nombre = resto.slice(1).join(' ');
    } else if (resto.length === 1) {
      const esp = resto[0].indexOf(' ');
      if (esp > 0) { apellido = resto[0].slice(0, esp); nombre = resto[0].slice(esp + 1); }
      else apellido = resto[0];
    } else {
      errores.push('Falta apellido y nombre');
    }
    filas.push({ linea: idx + 1, dni, nombre, apellido, errores, yaInscripto: false });
  });
  const existentes = new Set((window.__inscripcionesActuales || []).map((i) => String(i.dni)));
  const vistos = new Set();
  for (const f of filas) {
    f.yaInscripto = existentes.has(f.dni);
    if (vistos.has(f.dni)) f.errores.push('DNI repetido en la lista');
    vistos.add(f.dni);
  }
  return filas;
}

function previsualizarAltaMasiva() {
  mostrarMensaje(el('mensajeMasivas'), '', '');
  const tallerId = el('altaTaller').value;
  masivasPreviewAlta = parsearPersonasAlta(el('altaTexto').value);
  const cont = el('altaPreview');
  const resumen = el('altaResumen');
  const btn = el('botonConfirmarAlta');
  cont.innerHTML = '';
  if (!masivasPreviewAlta.length) {
    resumen.textContent = '';
    btn.disabled = true;
    btn.textContent = 'Dar de alta (0)';
    mostrarMensaje(el('mensajeMasivas'), 'Pegá al menos una línea con DNI, apellido y nombre.', 'error');
    return;
  }
  if (!tallerId) {
    resumen.textContent = '';
    btn.disabled = true;
    mostrarMensaje(el('mensajeMasivas'), 'Elegí el taller destino.', 'error');
    return;
  }
  const validas = masivasPreviewAlta.filter((f) => !f.errores.length);
  const conError = masivasPreviewAlta.length - validas;
  const nuevas = validas.filter((f) => !f.yaInscripto).length;
  const existentes = validas.length - nuevas;
  resumen.textContent = `${validas.length} lista(s) para dar de alta · ${nuevas} nueva(s) · ${existentes} ya inscripta(s) en el sistema${conError ? ` · ${conError} con error` : ''}`;
  btn.textContent = `Dar de alta (${validas.length})`;
  btn.disabled = validas.length === 0;
  const wrap = document.createElement('div');
  wrap.className = 'tabla-envoltura';
  const tabla = document.createElement('table');
  tabla.id = 'tablaAltaPreview';
  tabla.innerHTML = '<thead><tr><th style="width:2.6rem;">N°</th><th>Línea</th><th>DNI</th><th>Apellido</th><th>Nombre</th><th>Estado</th></tr></thead><tbody></tbody>';
  const tbody = tabla.querySelector('tbody');
  masivasPreviewAlta.forEach((f, i) => {
    const fila = document.createElement('tr');
    const celdas = [i + 1, f.linea, f.dni || '—', f.apellido || '—', f.nombre || '—'];
    for (const v of celdas) {
      const td = document.createElement('td');
      td.textContent = v;
      fila.appendChild(td);
    }
    const tdE = document.createElement('td');
    if (f.errores.length) {
      tdE.innerHTML = `<span class="badge badge-pago no_pagado">${escapeHtml(f.errores.join(' · '))}</span>`;
    } else {
      tdE.innerHTML = f.yaInscripto
        ? '<span class="badge badge-pago pago_parcial">Ya inscripta — se agrega el taller</span>'
        : '<span class="badge badge-pago pago_completo">Nueva</span>';
    }
    fila.appendChild(tdE);
    tbody.appendChild(fila);
  });
  wrap.appendChild(tabla);
  cont.appendChild(wrap);
}

async function confirmarAltaMasiva() {
  const tallerId = Number(el('altaTaller').value);
  const validas = masivasPreviewAlta.filter((f) => !f.errores.length);
  if (!tallerId || !validas.length) return;
  const t = talleresActuales.find((x) => String(x.id) === String(tallerId));
  const ok = window.confirm(`¿Dar de alta ${validas.length} persona(s) en "${nombreLargoTaller(t)}"?\n\nSe crean las inscripciones (o se agrega el taller a quien ya existe), validando cupo y horario. Queda registrado en Eventos.`);
  if (!ok) return;
  const btn = el('botonConfirmarAlta');
  btn.disabled = true;
  const r = await api('/api/admin/inscripciones/alta-masiva', {
    method: 'POST',
    body: JSON.stringify({
      taller_id: tallerId,
      personas: validas.map((f) => ({ dni: f.dni, nombre: f.nombre, apellido: f.apellido })),
    }),
  });
  btn.disabled = false;
  if (!r.ok) {
    mostrarMensaje(el('mensajeMasivas'), r.data.error || 'No se pudo completar el alta masiva.', 'error');
    return;
  }
  const partes = [`Creadas: ${r.data.creadas}`, `actualizadas: ${r.data.actualizadas}`, `ya estaban: ${r.data.ya_estaban}`];
  if (Array.isArray(r.data.errores) && r.data.errores.length) partes.push(`errores: ${r.data.errores.map((e) => `${e.dni} (${e.error})`).join(', ')}`);
  const conError = Array.isArray(r.data.errores) && r.data.errores.length;
  mostrarMensaje(el('mensajeMasivas'), partes.join(' · '), conError ? 'error' : 'ok');
  await cargarDatos();
  poblarSelectsMasivas();
  previsualizarAltaMasiva();
}

function subTabPagosActiva() {
  return (document.querySelector('#subTabsPagos .sub-tab.activo') || {}).dataset?.sub || 'plan';
}

function activarSubTabPagos(sub) {
  if (subTabPagosActiva() === sub) return;
  for (const btn of document.querySelectorAll('#subTabsPagos .sub-tab')) {
    btn.classList.toggle('activo', btn.dataset.sub === sub);
  }
  el('subPagosPlan').hidden = sub !== 'plan';
  el('subPagosAsignar').hidden = sub !== 'asignar';
  el('subPagosDevoluciones').hidden = sub !== 'devoluciones';
  el('pagosSeccionAsistentes').hidden = sub === 'devoluciones';
  if (sub === 'devoluciones') cargarDevoluciones();
}

document.querySelectorAll('#subTabsPagos .sub-tab').forEach((btn) => {
  btn.addEventListener('click', () => activarSubTabPagos(btn.dataset.sub));
});

function subTabEventosActiva() {
  return (document.querySelector('#subTabsEventos .sub-tab.activo') || {}).dataset?.sub || 'registro';
}

function activarSubTabEventos(sub) {
  if (subTabEventosActiva() === sub) return;
  for (const btn of document.querySelectorAll('#subTabsEventos .sub-tab')) {
    btn.classList.toggle('activo', btn.dataset.sub === sub);
  }
  el('subEventosRegistro').hidden = sub !== 'registro';
  el('subEventosBackup').hidden = sub !== 'backup';
}

document.querySelectorAll('#subTabsEventos .sub-tab').forEach((btn) => {
  btn.addEventListener('click', () => activarSubTabEventos(btn.dataset.sub));
});

async function descargarBackup(formato) {
  const mensaje = el('mensajeBackup');
  const boton = formato === 'json' ? el('botonBackupJson') : el('botonBackupSql');
  const textoOriginal = boton ? boton.textContent : '';
  if (boton) {
    boton.disabled = true;
    boton.textContent = 'Generando…';
  }
  mostrarMensaje(mensaje, '', '');
  try {
    const res = await fetch(`/api/admin/backup.${formato}`, { credentials: 'same-origin', cache: 'no-store' });
    if (!res.ok) {
      let msg = 'No se pudo generar la copia de seguridad.';
      try { msg = (await res.json()).error || msg; } catch (_) { /* sin cuerpo JSON */ }
      mostrarMensaje(mensaje, msg, 'error');
      return;
    }
    const blob = await res.blob();
    const cd = res.headers.get('Content-Disposition') || '';
    const nombre = (cd.match(/filename="([^"]+)"/) || [])[1] || `backup-dramatiza.${formato}`;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = nombre;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    const mb = blob.size / (1024 * 1024);
    mostrarMensaje(mensaje, `Copia descargada: ${nombre} (${mb >= 1 ? `${mb.toFixed(2)} MB` : `${Math.max(1, Math.round(blob.size / 1024))} KB`}).`, 'ok');
  } catch (e) {
    mostrarMensaje(mensaje, `No se pudo descargar la copia: ${e.message || e}`, 'error');
  } finally {
    if (boton) {
      boton.disabled = false;
      boton.textContent = textoOriginal;
    }
  }
}

el('botonBackupSql')?.addEventListener('click', () => descargarBackup('sql'));
el('botonBackupJson')?.addEventListener('click', () => descargarBackup('json'));

function bloquesHorario(t) {
  const mFecha = String(t.fecha || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
  const mHora = String(t.hora || '').trim().match(/(\d{1,2}):(\d{2})/);
  if (!mFecha || !mHora) return [];
  const durHs = Number(t.duracion_hs) || 3;
  const numDias = durHs >= 6 ? 2 : 1;
  const inicio = new Date(Number(mFecha[1]), Number(mFecha[2]) - 1, Number(mFecha[3]), Number(mHora[1]), Number(mHora[2]));
  if (Number.isNaN(inicio.getTime())) return [];
  const durMs = durHs * 3600 * 1000;
  const bloques = [];
  for (let i = 0; i < numDias; i++) {
    const s = new Date(inicio.getTime() + i * 86400000);
    bloques.push([s.getTime(), s.getTime() + durMs]);
  }
  return bloques;
}

function talleresSeSuperponenEdicion(a, b) {
  const ba = bloquesHorario(a);
  const bb = bloquesHorario(b);
  for (const x of ba) {
    for (const y of bb) {
      if (x[0] < y[1] && y[0] < x[1]) return true;
    }
  }
  return false;
}

function actualizarConflictoEdicion() {
  const aviso = el('modalEditarConflicto');
  const seleccionados = [...modalEditarTalleres.querySelectorAll('input[type="checkbox"]:checked')].map((c) => Number(c.value));
  const byId = new Map(talleresActuales.map((t) => [Number(t.id), t]));
  const extra = seleccionados.map((id) => byId.get(id)).filter(Boolean);
  const pares = [];
  for (let i = 0; i < extra.length; i++) {
    for (let j = i + 1; j < extra.length; j++) {
      if (talleresSeSuperponenEdicion(extra[i], extra[j])) pares.push([extra[i], extra[j]]);
    }
  }
  if (pares.length === 0) {
    aviso.hidden = true;
    aviso.innerHTML = '';
    return;
  }
  const filas = pares.map(([a, b]) => `• ${a.nombre} ↔ ${b.nombre}`).join('<br>');
  aviso.innerHTML = `<strong>⚠ Conflicto de horarios:</strong><br>${filas}`;
  aviso.hidden = false;
}

function abrirModalEdicion(inscripcion, filas = []) {
  inscripcionEditando = inscripcion;
  talleresEditando = filas.map((f) => Number(f.taller_id));
  modalEditarInfo.textContent =
    `${inscripcion.nombre} ${inscripcion.apellido} (DNI ${inscripcion.dni})`;

  modalEditarTalleres.innerHTML = '';
  for (const t of talleresActuales) {
    const id = Number(t.id);
    const marcado = talleresEditando.includes(id);
    const lleno = t.inscriptos >= t.cupo && !marcado;

    const label = document.createElement('label');
    label.className = 'opcion-taller' + (lleno ? ' opcion-taller-lleno' : '');
    if (lleno) label.title = 'No hay más cupos disponibles';
    const check = document.createElement('input');
    check.type = 'checkbox';
    check.value = id;
    check.checked = marcado;
    check.disabled = lleno;
    const span = document.createElement('span');
    const etiqueta = lleno
      ? `${t.nombre} — No hay más cupos disponibles`
      : `${t.nombre} — ${t.cupo - t.inscriptos} cupos`;
    span.textContent = etiqueta;
    label.appendChild(check);
    label.appendChild(span);
    if (lleno) {
      label.addEventListener('click', (e) => {
        e.preventDefault();
        alert('No hay más cupos disponibles');
      });
    }
    modalEditarTalleres.appendChild(label);
  }

  actualizarConflictoEdicion();
  modalEditar.hidden = false;
  modalEditar.setAttribute('aria-hidden', 'false');
}

function cerrarModalEdicion() {
  modalEditar.hidden = true;
  modalEditar.setAttribute('aria-hidden', 'true');
  inscripcionEditando = null;
  talleresEditando = [];
}

botonCancelarEdicion.addEventListener('click', cerrarModalEdicion);
modalEditarTalleres.addEventListener('change', actualizarConflictoEdicion);

botonGuardarEdicion.addEventListener('click', async () => {
  if (!inscripcionEditando) return;
  const seleccionados = [...modalEditarTalleres.querySelectorAll('input[type="checkbox"]:checked')].map(
    (c) => Number(c.value)
  );
  if (seleccionados.length === 0) {
    mostrarMensaje(mensajePanel, 'Debés seleccionar al menos un taller.', 'error');
    return;
  }
  botonGuardarEdicion.disabled = true;
  const res = await api('/api/admin/inscripciones-talleres', {
    method: 'PUT',
    body: JSON.stringify({ dni: inscripcionEditando.dni, talleres: seleccionados }),
  });
  if (!res.ok) {
    const msg = res.data.error || 'No se pudieron actualizar los talleres.';
    mostrarMensaje(mensajePanel, msg, 'error');
    if (String(msg).toLowerCase().includes('cupo') || String(msg).toLowerCase().includes('no hay más cupos')) {
      alert('No hay más cupos disponibles');
    }
  } else {
    mostrarMensaje(mensajePanel, 'Talleres actualizados.', 'ok');
    cerrarModalEdicion();
    await cargarDatos();
  }
  botonGuardarEdicion.disabled = false;
});

function renderInscripciones(inscripciones) {
  const cuerpo = document.querySelector('#tablaInscripciones tbody');
  cuerpo.innerHTML = '';

  const porDniResumen = new Map();
  for (const i of inscripciones) {
    if (!porDniResumen.has(i.dni)) porDniResumen.set(i.dni, []);
    porDniResumen.get(i.dni).push(i);
  }
  const personas = [...porDniResumen.keys()];
  const enEncuentro = personas.filter((d) => porDniResumen.get(d).some((i) => i.en_encuentro)).length;
  let completos = 0;
  let parciales = 0;
  let noPagados = 0;
  for (const d of personas) {
    const estados = porDniResumen.get(d).map((i) => i.estado_pago || 'no_pagado');
    if (estados.every((e) => e === 'pago_completo')) completos++;
    else if (estados.some((e) => e === 'pago_parcial')) parciales++;
    else noPagados++;
  }
  resumenInscripciones.textContent =
    `Personas: ${personas.length} ` +
    `en encuentro: ${enEncuentro} · pagos: ${completos} completo(s) · ${parciales} parcial(es) · ${noPagados} no pagado(s).`;

  const dniFiltro = buscarDni.value.trim().replace(/\D/g, '');
  const pagoFiltro = filtroPago.value;
  const visibles = inscripciones.filter(
    (i) => (!dniFiltro || i.dni.includes(dniFiltro)) && (!pagoFiltro || i.estado_pago === pagoFiltro)
  );

  if (visibles.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 6;
    td.textContent = dniFiltro || pagoFiltro ? 'Sin resultados para el filtro.' : 'No hay inscripciones.';
    td.style.color = 'var(--color-texto-suave)';
    td.style.textAlign = 'center';
    td.style.padding = '1.2rem';
    tr.appendChild(td);
    cuerpo.appendChild(tr);
    return;
  }

  const grupos = [];
  const porDni = new Map();
  for (const i of visibles) {
    if (!porDni.has(i.dni)) {
      porDni.set(i.dni, []);
      grupos.push(i.dni);
    }
    porDni.get(i.dni).push(i);
  }

  for (const dni of grupos) {
    const filas = porDni.get(dni);
    const i = filas[0];

    // Fila 1: DNI, Nombre y Apellido, email, telefono
    const tr1 = document.createElement('tr');
    tr1.className = 'fila-inscripcion fila1';

    const tdDni = document.createElement('td');
    tdDni.className = 'celda-dni';
    tdDni.textContent = i.dni;

    const tdNombre = document.createElement('td');
    tdNombre.textContent = `${i.nombre} ${i.apellido}`;
    tdNombre.style.fontWeight = '600';

    const tdEmail = document.createElement('td');
    tdEmail.textContent = i.email;
    tdEmail.style.fontSize = '0.85rem';
    tdEmail.style.wordBreak = 'break-all';

    const tdTelefono = document.createElement('td');
    tdTelefono.textContent = i.telefono || '—';
    tdTelefono.colSpan = 3;
    tdTelefono.style.whiteSpace = 'nowrap';

    tr1.append(tdDni, tdNombre, tdEmail, tdTelefono);

    // Fila 2: Alimentación, talleres, encuentro, pago, fecha y botones
    const tr2 = document.createElement('tr');
    tr2.className = 'fila-inscripcion fila2';

    const tdAlimentacion = document.createElement('td');
    const alimKey = i.alimentacion || 'sin_restriccion';
    const badgeAlim = document.createElement('span');
    badgeAlim.className = `badge badge-alim ${alimKey}`;
    badgeAlim.textContent = ETIQUETAS_ALIMENTACION[alimKey] || alimKey || '—';
    badgeAlim.title = ETIQUETAS_ALIMENTACION[alimKey] || alimKey;
    tdAlimentacion.appendChild(badgeAlim);
    tdAlimentacion.style.whiteSpace = 'nowrap';

    const tdTaller = document.createElement('td');
    const talleresUnicos = [...new Map(filas.map((f) => [f.taller, f])).values()];
    const totalSesiones = filas.length;
    const divTalleres = document.createElement('div');
    divTalleres.className = 'lista-talleres-inscripcion';
    for (const ft of talleresUnicos) {
      const span = document.createElement('div');
      span.className = 'chip-taller';
      span.textContent = ft.taller;
      span.title = ft.taller;
      divTalleres.appendChild(span);
    }
    if (totalSesiones > talleresUnicos.length) {
      const span = document.createElement('div');
      span.className = 'chip-taller chip-taller-mas';
      span.textContent = `+${totalSesiones - talleresUnicos.length} sesión(es)`;
      divTalleres.appendChild(span);
    }
    if (talleresUnicos.length === 0) {
      divTalleres.textContent = '—';
    }
    tdTaller.appendChild(divTalleres);

    const tdEncuentro = document.createElement('td');
    const enEnc = filas.some((f) => f.en_encuentro);
    const badgeEnc = document.createElement('span');
    badgeEnc.className = `badge ${enEnc ? 'badge-encuentro-si' : 'badge-encuentro-no'}`;
    badgeEnc.textContent = enEnc ? '✓ En encuentro' : '○ Sin encuentro';
    tdEncuentro.appendChild(badgeEnc);

    const tdPago = document.createElement('td');
    const spanPago = document.createElement('span');
    const estadoKey = i.estado_pago || 'no_pagado';
    const iconPago = estadoKey === 'pago_completo' ? '✓' : estadoKey === 'pago_parcial' ? '◐' : '✕';
    spanPago.className = `badge badge-pago ${estadoKey}`;
    spanPago.textContent = `${iconPago} ${ETIQUETAS_PAGO[estadoKey] || '—'}`;
    tdPago.appendChild(spanPago);

    const tdFecha = document.createElement('td');
    tdFecha.textContent = formatearFecha(i.creado_en);
    tdFecha.title = i.creado_en || '';
    tdFecha.style.whiteSpace = 'nowrap';
    tdFecha.style.fontSize = '0.82rem';

    const tdAccion = document.createElement('td');
    const contenedorAcciones = document.createElement('div');
    contenedorAcciones.className = 'acciones-fila';

    const botonEditar = document.createElement('button');
    botonEditar.type = 'button';
    botonEditar.className = 'boton boton-chico';
    botonEditar.textContent = 'Editar';
    botonEditar.addEventListener('click', () => abrirModalEdicion(i, filas));
    contenedorAcciones.appendChild(botonEditar);

    const botonQr = document.createElement('button');
    botonQr.type = 'button';
    botonQr.className = 'boton boton-chico boton-qr';
    botonQr.textContent = 'QR';
    botonQr.addEventListener('click', () => abrirModalQr(i.dni));
    contenedorAcciones.appendChild(botonQr);

    const botonEliminar = document.createElement('button');
    botonEliminar.type = 'button';
    botonEliminar.className = 'boton boton-peligro boton-chico';
    botonEliminar.textContent = 'Eliminar';
    botonEliminar.addEventListener('click', async () => {
      if (!window.confirm(`¿Eliminar la inscripción de ${i.nombre} ${i.apellido}?`)) return;
      botonEliminar.disabled = true;
      const res = await api(`/api/admin/inscripciones/${i.id}`, { method: 'DELETE' });
      if (!res.ok) {
        mostrarMensaje(mensajePanel, res.data.error || 'No se pudo eliminar.', 'error');
      } else {
        mostrarMensaje(mensajePanel, 'Inscripción eliminada.', 'ok');
        await cargarDatos();
      }
      botonEliminar.disabled = false;
    });
    contenedorAcciones.appendChild(botonEliminar);
    tdAccion.appendChild(contenedorAcciones);

    tr2.append(tdAlimentacion, tdTaller, tdEncuentro, tdPago, tdFecha, tdAccion);
    cuerpo.appendChild(tr1);
    cuerpo.appendChild(tr2);
  }
}

function formatearMarcaTemporal(valor) {
  if (!valor) return '—';
  const texto = String(valor).trim();
  const pad = (n) => String(n).padStart(2, '0');
  const mFechaHora = texto.match(/(\d{1,2})[/.](\d{1,2})[/.](\d{2,4})\s+(\d{1,2}):(\d{2})(?::(\d{2}))?/);
  if (mFechaHora) {
    const [, d, m, y, h, min] = mFechaHora;
    const anio = y.length === 2 ? `20${y}` : y;
    return `${pad(d)}/${pad(m)}/${anio} - ${pad(h)}:${pad(min)}`;
  }
  const mFecha = texto.match(/^(\d{1,2})[/.](\d{1,2})[/.](\d{2,4})$/);
  if (mFecha) {
    const [, d, m, y] = mFecha;
    const anio = y.length === 2 ? `20${y}` : y;
    return `${pad(d)}/${pad(m)}/${anio} - 00:00`;
  }
  const d = new Date(texto);
  if (!Number.isNaN(d.getTime())) {
    return new Intl.DateTimeFormat('es-AR', { timeZone: TZ_SALTA, day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }).format(d).replace(',', ' -');
  }
  return texto;
}

function formatearFechaNacimiento(valor) {
  if (!valor) return '—';
  const texto = String(valor).trim();
  const pad = (n) => String(n).padStart(2, '0');
  const mIso = texto.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (mIso) {
    const [, y, m, d] = mIso;
    return `${pad(d)}/${pad(m)}/${y}`;
  }
  const mFecha = texto.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2,4})$/);
  if (mFecha) {
    const [, d, m, y] = mFecha;
    const anio = y.length === 2 ? `20${y}` : y;
    return `${pad(d)}/${pad(m)}/${anio}`;
  }
  return texto;
}

function renderEncuentroPersonas(lista) {
  encuentroPersonas = Array.isArray(lista) ? lista : [];
  const cuerpo = document.querySelector('#tablaEncuentroPersonas tbody');
  cuerpo.innerHTML = '';

  const conTalleres = encuentroPersonas.filter((p) => p.tiene_talleres).length;
  const sinTalleres = encuentroPersonas.length - conTalleres;
  resumenEncuentroLista.textContent =
    `Personas importadas: ${encuentroPersonas.length} · inscriptas a talleres: ${conTalleres} · sin talleres: ${sinTalleres}.`;

  const q = buscarEncuentro.value.trim().toLowerCase();
  const filtroEstado = (el('filtroEncuentroEstado')?.value || '').trim();
  const visibles = encuentroPersonas.filter((p) => {
    if (filtroEstado === 'sin_taller' && p.tiene_talleres) return false;
    if (filtroEstado === 'con_taller' && !p.tiene_talleres) return false;
    if (!q) return true;
    return String(p.dni || '').includes(q) ||
      String(p.apellido || '').toLowerCase().includes(q) ||
      String(p.nombre || '').toLowerCase().includes(q) ||
      `${p.nombre || ''} ${p.apellido || ''}`.toLowerCase().includes(q) ||
      String(p.email || '').toLowerCase().includes(q);
  });

  if (visibles.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 13;
    const hayFiltro = Boolean(q || filtroEstado);
    td.textContent = hayFiltro ? 'Sin resultados para el filtro.' : 'No hay personas importadas del encuentro.';
    td.style.color = 'var(--color-texto-suave)';
    tr.appendChild(td);
    cuerpo.appendChild(tr);
    return;
  }

  for (const p of visibles) {
    const tr = document.createElement('tr');

    const tdEstado = document.createElement('td');
    const badgeEstado = document.createElement('span');
    badgeEstado.className = `badge ${p.tiene_talleres ? 'badge-encuentro-si' : 'badge-encuentro-no'}`;
    badgeEstado.textContent = p.tiene_talleres ? '✓ Con taller' : '○ Sin taller';
    badgeEstado.title = p.tiene_talleres ? 'Inscripto a talleres' : 'Sin inscribir a talleres';
    tdEstado.appendChild(badgeEstado);

    const tdMarca = document.createElement('td');
    tdMarca.textContent = formatearMarcaTemporal(p.marca_temporal || p.creado_en);
    tdMarca.style.whiteSpace = 'nowrap';
    tdMarca.style.fontSize = '0.78rem';
    tdMarca.title = p.marca_temporal || p.creado_en || '';

    const tdEmail = document.createElement('td');
    tdEmail.textContent = p.email || '—';
    tdEmail.title = p.email || '';
    tdEmail.style.maxWidth = '150px';
    tdEmail.style.overflow = 'hidden';
    tdEmail.style.textOverflow = 'ellipsis';
    tdEmail.style.whiteSpace = 'nowrap';
    tdEmail.style.fontSize = '0.78rem';

    const tdNombre = document.createElement('td');
    tdNombre.textContent = [p.apellido, p.nombre].filter(Boolean).join(', ') || '—';
    tdNombre.title = [p.apellido, p.nombre].filter(Boolean).join(', ') || '';
    tdNombre.style.fontWeight = '600';
    tdNombre.style.minWidth = '130px';

    const tdDni = document.createElement('td');
    tdDni.className = 'celda-dni';
    tdDni.textContent = p.dni;

    const tdNacimiento = document.createElement('td');
    tdNacimiento.textContent = formatearFechaNacimiento(p.fecha_nacimiento);
    tdNacimiento.style.whiteSpace = 'nowrap';
    tdNacimiento.style.fontSize = '0.78rem';

    const tdTelefono = document.createElement('td');
    tdTelefono.textContent = p.telefono || '—';
    tdTelefono.style.whiteSpace = 'nowrap';
    tdTelefono.style.fontSize = '0.78rem';

    const tdProvincia = document.createElement('td');
    tdProvincia.textContent = p.provincia || '—';
    tdProvincia.title = p.provincia || '';
    tdProvincia.style.fontSize = '0.78rem';

    const tdCiudad = document.createElement('td');
    tdCiudad.textContent = p.ciudad || '—';
    tdCiudad.title = p.ciudad || '';
    tdCiudad.style.fontSize = '0.78rem';

    const tdOcupacion = document.createElement('td');
    tdOcupacion.textContent = p.ocupacion || '—';
    tdOcupacion.title = p.ocupacion || '';
    tdOcupacion.style.fontSize = '0.78rem';
    tdOcupacion.style.maxWidth = '110px';
    tdOcupacion.style.overflow = 'hidden';
    tdOcupacion.style.textOverflow = 'ellipsis';
    tdOcupacion.style.whiteSpace = 'nowrap';

    const tdOpcionPago = document.createElement('td');
    tdOpcionPago.textContent = p.opcion_pago || '—';
    tdOpcionPago.title = p.opcion_pago || '';
    tdOpcionPago.style.fontSize = '0.78rem';
    tdOpcionPago.style.maxWidth = '100px';
    tdOpcionPago.style.overflow = 'hidden';
    tdOpcionPago.style.textOverflow = 'ellipsis';
    tdOpcionPago.style.whiteSpace = 'nowrap';

    const tdComprobante = document.createElement('td');
    tdComprobante.style.fontSize = '0.78rem';
    tdComprobante.style.textAlign = 'center';
    if (p.comprobante) {
      const a = document.createElement('a');
      a.href = `/api/admin/encuentro/${p.id}/comprobante`;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = p.comprobante_nombre ? p.comprobante_nombre.slice(0,18) : 'Ver';
      a.title = p.comprobante_nombre || p.comprobante;
      a.className = 'badge badge-encuentro-si';
      a.style.textDecoration = 'none';
      tdComprobante.appendChild(a);
      const btnCambiar = document.createElement('button');
      btnCambiar.type = 'button';
      btnCambiar.className = 'boton boton-chico boton-secundario';
      btnCambiar.textContent = 'Reemplazar';
      btnCambiar.style.fontSize = '0.68rem';
      btnCambiar.style.padding = '0.1rem 0.3rem';
      btnCambiar.style.marginLeft = '0.3rem';
      btnCambiar.title = 'Reemplazar comprobante';
      btnCambiar.addEventListener('click', () => triggerSubirComprobanteEncuentro(p));
      tdComprobante.appendChild(btnCambiar);
    } else {
      const badge = document.createElement('span');
      badge.textContent = '○ Sin comprobante';
      badge.className = 'badge badge-encuentro-no';
      badge.style.fontSize = '0.72rem';
      tdComprobante.appendChild(badge);
      tdComprobante.appendChild(document.createElement('br'));
      const btnSubir = document.createElement('button');
      btnSubir.type = 'button';
      btnSubir.className = 'boton boton-chico';
      btnSubir.textContent = 'Subir';
      btnSubir.style.fontSize = '0.68rem';
      btnSubir.style.padding = '0.1rem 0.35rem';
      btnSubir.style.marginTop = '0.2rem';
      btnSubir.title = 'Agregar comprobante a la ficha del asistente';
      btnSubir.addEventListener('click', () => triggerSubirComprobanteEncuentro(p));
      tdComprobante.appendChild(btnSubir);
    }

    const tdAccion = document.createElement('td');
    const contenedorAcciones = document.createElement('div');
    contenedorAcciones.className = 'acciones-fila';

    const botonEditar = document.createElement('button');
    botonEditar.type = 'button';
    botonEditar.className = 'boton boton-chico';
    botonEditar.textContent = 'Editar';
    botonEditar.addEventListener('click', () => abrirModalEncuentro(p));
    contenedorAcciones.appendChild(botonEditar);

    const botonOcultar = document.createElement('button');
    botonOcultar.type = 'button';
    botonOcultar.className = 'boton boton-peligro boton-chico';
    botonOcultar.textContent = 'Eliminar';
    botonOcultar.addEventListener('click', async () => {
      const nombre = [p.apellido, p.nombre].filter(Boolean).join(', ') || p.dni;
      if (!window.confirm(`¿Ocultar el registro de ${nombre}? No se borra, solo se oculta del listado.`)) return;
      botonOcultar.disabled = true;
      const res = await api(`/api/admin/encuentro/${p.id}`, { method: 'DELETE' });
      if (!res.ok) {
        mostrarMensaje(mensajePanel, res.data.error || 'No se pudo ocultar el registro.', 'error');
      } else {
        mostrarMensaje(mensajePanel, 'Registro ocultado del listado.', 'ok');
        await cargarDatos();
      }
      botonOcultar.disabled = false;
    });
    contenedorAcciones.appendChild(botonOcultar);

    tdAccion.appendChild(contenedorAcciones);

    tr.append(
      tdEstado,
      tdMarca,
      tdEmail,
      tdNombre,
      tdDni,
      tdNacimiento,
      tdTelefono,
      tdProvincia,
      tdCiudad,
      tdOcupacion,
      tdOpcionPago,
      tdComprobante,
      tdAccion
    );
    cuerpo.appendChild(tr);
  }
}

function abrirModalEncuentro(persona) {
  encuentroEditando = persona;
  mostrarMensaje(mensajeEncuentroModal, '', '');
  modalEncuentroDni.value = persona.dni || '';
  modalEncuentroMarcaTemporal.value = persona.marca_temporal || '';
  modalEncuentroApellido.value = persona.apellido || '';
  modalEncuentroNombre.value = persona.nombre || '';
  modalEncuentroEmail.value = persona.email || '';
  modalEncuentroNacimiento.value = persona.fecha_nacimiento || '';
  modalEncuentroTelefono.value = persona.telefono || '';
  modalEncuentroProvincia.value = persona.provincia || '';
  modalEncuentroCiudad.value = persona.ciudad || '';
  modalEncuentroOcupacion.value = persona.ocupacion || '';
  modalEncuentroOpcionPago.value = persona.opcion_pago || '';
  const box = document.getElementById('encuentroComprobanteBox');
  if (box) {
    box.innerHTML = '';
    if (persona.comprobante) {
      const a = document.createElement('a');
      a.href = `/api/admin/encuentro/${persona.id}/comprobante`;
      a.target = '_blank'; a.rel = 'noopener';
      a.textContent = persona.comprobante_nombre ? `Ver ${persona.comprobante_nombre}` : 'Ver comprobante';
      a.className = 'badge badge-encuentro-si'; a.style.textDecoration = 'none';
      box.appendChild(a);
      const t = document.createElement('span'); t.textContent = ` (${persona.comprobante_tipo || ''})`; t.style.marginLeft = '0.4rem'; box.appendChild(t);
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'boton boton-chico boton-secundario'; btn.textContent = 'Reemplazar';
      btn.style.marginLeft = '0.6rem'; btn.style.fontSize = '0.75rem'; btn.style.padding = '0.15rem 0.4rem';
      btn.addEventListener('click', () => triggerSubirComprobanteEncuentroDesdeModal(persona));
      box.appendChild(btn);
    } else {
      const span = document.createElement('span');
      span.textContent = 'Sin comprobante subido. ';
      span.style.color = 'var(--color-texto-suave)';
      box.appendChild(span);
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'boton boton-chico'; btn.textContent = 'Subir comprobante';
      btn.style.fontSize = '0.75rem'; btn.style.padding = '0.15rem 0.4rem';
      btn.addEventListener('click', () => triggerSubirComprobanteEncuentroDesdeModal(persona));
      box.appendChild(btn);
    }
  }
  modalEncuentro.hidden = false;
  modalEncuentro.setAttribute('aria-hidden', 'false');
}

function cerrarModalEncuentro() {
  modalEncuentro.hidden = true;
  modalEncuentro.setAttribute('aria-hidden', 'true');
  encuentroEditando = null;
  mostrarMensaje(mensajeEncuentroModal, '', '');
}

botonCancelarEncuentro.addEventListener('click', cerrarModalEncuentro);

modalEncuentro.addEventListener('click', (e) => {
  if (e.target === modalEncuentro) cerrarModalEncuentro();
});

botonGuardarEncuentro.addEventListener('click', async () => {
  if (!encuentroEditando) return;
  botonGuardarEncuentro.disabled = true;
  const res = await api(`/api/admin/encuentro/${encuentroEditando.id}`, {
    method: 'PUT',
    body: JSON.stringify({
      nombre: modalEncuentroNombre.value.trim(),
      apellido: modalEncuentroApellido.value.trim(),
      email: modalEncuentroEmail.value.trim(),
      telefono: modalEncuentroTelefono.value.trim(),
      marca_temporal: modalEncuentroMarcaTemporal.value.trim(),
      fecha_nacimiento: modalEncuentroNacimiento.value.trim(),
      provincia: modalEncuentroProvincia.value.trim(),
      ciudad: modalEncuentroCiudad.value.trim(),
      ocupacion: modalEncuentroOcupacion.value.trim(),
      opcion_pago: modalEncuentroOpcionPago.value.trim(),
    }),
  });
  if (!res.ok) {
    mostrarMensaje(mensajeEncuentroModal, res.data.error || 'No se pudo guardar el registro.', 'error');
  } else {
    mostrarMensaje(mensajeEncuentroModal, 'Registro actualizado.', 'ok');
    cerrarModalEncuentro();
    await cargarDatos();
    if (subTabInscripcionActiva() === 'encuentro') renderEncuentroPersonas(encuentroPersonas);
  }
  botonGuardarEncuentro.disabled = false;
});

buscarEncuentro.addEventListener('input', () => renderEncuentroPersonas(encuentroPersonas));
el('filtroEncuentroEstado')?.addEventListener('change', () => renderEncuentroPersonas(encuentroPersonas));

el('botonActualizarEncuentro').addEventListener('click', async () => {
  const res = await api('/api/admin/encuentro');
  if (!res.ok) {
    mostrarMensaje(mensajePanel, res.data.error || 'No se pudieron cargar las personas importadas.', 'error');
    return;
  }
  renderEncuentroPersonas(res.data.personas || []);
});

// ── Asistentes (CRUD dentro de Inscripciones) ────────────────────────
const resumenAsistentes = el('resumenAsistentes');
const buscarAsistente = el('buscarAsistente');
const filtroAsistenteTaller = el('filtroAsistenteTaller');
const modalAsistente = el('modalAsistente');
const mensajeAsistenteModal = el('mensajeAsistenteModal');
const asistenteDni = el('asistenteDni');
const asistenteApellido = el('asistenteApellido');
const asistenteNombre = el('asistenteNombre');
const asistenteEmail = el('asistenteEmail');
const asistenteTelefono = el('asistenteTelefono');
const asistenteAlimentacion = el('asistenteAlimentacion');
const modalAsistenteTalleres = el('modalAsistenteTalleres');
const modalAsistenteConflicto = el('modalAsistenteConflicto');
const botonGuardarAsistente = el('botonGuardarAsistente');
const botonCancelarAsistente = el('botonCancelarAsistente');
const botonNuevoAsistente = el('botonNuevoAsistente');
const botonActualizarAsistentes = el('botonActualizarAsistentes');

function poblarFiltroAsistenteTaller() {
  if (!filtroAsistenteTaller) return;
  const valorActual = filtroAsistenteTaller.value || '';
  // Agrupar talleres de 2 partes: mostrar solo el taller lógico (pareja_id === null) o deduplicar por grupo
  const grupos = new Map();
  for (const t of talleresActuales) {
    const grupoId = t.pareja_id ? Number(t.pareja_id) : Number(t.id);
    if (!grupos.has(grupoId)) {
      const base = String(t.nombre || '').replace(/\s*\(\d+°\s*parte\)\s*$/i, '').trim() || t.nombre;
      grupos.set(grupoId, base);
    }
  }
  const opciones = [...grupos.entries()].sort((a,b) => String(a[1]).localeCompare(String(b[1])));
  filtroAsistenteTaller.innerHTML = '<option value="">Todos</option><option value="__con_taller__">✓ Con talleres</option><option value="__sin_taller__">○ Sin talleres</option>';
  for (const [id, nombre] of opciones) {
    const opt = document.createElement('option');
    opt.value = String(id);
    opt.textContent = nombre;
    filtroAsistenteTaller.appendChild(opt);
  }
  if (valorActual && [...filtroAsistenteTaller.options].some(o=>o.value===valorActual)) {
    filtroAsistenteTaller.value = valorActual;
  }
}

function talleresIdsAgrupadosDeAsistente(a) {
  const ids = String(a.talleres_ids||'').split(',').map(s=>s.trim()).filter(Boolean);
  const grupos = new Set();
  const idAMapa = new Map(talleresActuales.map(t=>[String(t.id), t]));
  for (const id of ids) {
    grupos.add(id);
    const t = idAMapa.get(String(id));
    if (t && t.pareja_id) grupos.add(String(t.pareja_id));
    // si es principal, también considerar su pareja (inscriptos a la 2da parte deben aparecer al filtrar por principal)
    for (const ot of talleresActuales) {
      if (String(ot.pareja_id) === String(id)) grupos.add(String(ot.id));
      if (t && t.pareja_id && String(ot.id) === String(t.pareja_id)) grupos.add(String(ot.id));
    }
  }
  // también añadir grupo lógico
  for (const id of [...grupos]) {
    const t = idAMapa.get(String(id));
    if (t) {
      const g = t.pareja_id ? String(t.pareja_id) : String(t.id);
      grupos.add(g);
    }
  }
  return grupos;
}

let asistentesVisibles = [];

function renderAsistentes(lista) {
  asistentesData = Array.isArray(lista) ? lista : [];
  const cuerpo = document.querySelector('#tablaAsistentes tbody');
  cuerpo.innerHTML = '';
  const totalInscripciones = asistentesData.reduce((s,a)=>s+Number(a.cantidad_talleres||0),0);
  const q = (buscarAsistente.value || '').trim().toLowerCase();
  const tallerFiltro = filtroAsistenteTaller ? String(filtroAsistenteTaller.value || '').trim() : '';
  const visibles = asistentesData.filter(a => {
    const coincideTexto = !q || String(a.dni||'').includes(q) || String(a.apellido||'').toLowerCase().includes(q) || String(a.nombre||'').toLowerCase().includes(q) || String(a.email||'').toLowerCase().includes(q);
    if (!coincideTexto) return false;
    if (!tallerFiltro) return true;
    if (tallerFiltro === '__sin_taller__') return Number(a.cantidad_talleres || 0) === 0;
    if (tallerFiltro === '__con_taller__') return Number(a.cantidad_talleres || 0) > 0;
    const grupos = talleresIdsAgrupadosDeAsistente(a);
    return grupos.has(tallerFiltro);
  });
  if (tallerFiltro || q) {
    const etiquetaFiltro = tallerFiltro === '__sin_taller__' ? ' · Sin talleres' : tallerFiltro === '__con_taller__' ? ' · Con talleres' : tallerFiltro ? ' · filtrado por taller' : '';
    resumenAsistentes.textContent = `Asistentes: ${visibles.length} de ${asistentesData.length}${etiquetaFiltro}${q ? ' · búsqueda' : ''}.`;
  } else {
    resumenAsistentes.textContent = `Asistentes: ${asistentesData.length} `;
  }
  asistentesVisibles = visibles;
  if (visibles.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 10;
    td.textContent = (q || tallerFiltro) ? 'Sin resultados para el filtro.' : 'No hay asistentes inscriptos.';
    td.style.color = 'var(--color-texto-suave)';
    tr.appendChild(td);
    cuerpo.appendChild(tr);
    return;
  }
  for (const a of visibles) {
    const tr = document.createElement('tr');
    const tdDni = document.createElement('td'); tdDni.className='celda-dni'; tdDni.textContent=a.dni; tdDni.title = `DNI ${a.dni}`;
    const tdNombre = document.createElement('td'); tdNombre.textContent=`${a.apellido}, ${a.nombre}`.replace(/^,\s*/,'') || '—'; tdNombre.title = `${a.apellido}, ${a.nombre}`; tdNombre.style.fontWeight='600'; tdNombre.style.textAlign='left';
    const tdEmail = document.createElement('td'); tdEmail.textContent=a.email||'—'; tdEmail.title = a.email||''; tdEmail.style.maxWidth='180px'; tdEmail.style.overflow='hidden'; tdEmail.style.textOverflow='ellipsis'; tdEmail.style.whiteSpace='nowrap'; tdEmail.style.fontSize='0.82rem'; tdEmail.style.textAlign='left';
    const tdTel = document.createElement('td'); tdTel.textContent=a.telefono||'—'; tdTel.style.whiteSpace='nowrap'; tdTel.style.fontSize='0.82rem';
    const tdAlim = document.createElement('td');
    const alimKey2 = a.alimentacion || 'sin_restriccion';
    const badge2 = document.createElement('span');
    badge2.className = `badge badge-alim ${alimKey2}`;
    badge2.textContent = ETIQUETAS_ALIMENTACION[alimKey2] || alimKey2;
    badge2.title = ETIQUETAS_ALIMENTACION[alimKey2] || alimKey2;
    tdAlim.appendChild(badge2);
    const tdTalleres = document.createElement('td');
    const divTalleres = document.createElement('div'); divTalleres.className='lista-talleres-inscripcion';
    const nombres = String(a.talleres_nombres||'').split(',').map(s=>s.trim()).filter(Boolean);
    for (const n of nombres.slice(0,3)) { const chip=document.createElement('div'); chip.className='chip-taller'; chip.textContent=n; chip.title=n; divTalleres.appendChild(chip); }
    if (nombres.length>3) { const more=document.createElement('div'); more.className='chip-taller chip-taller-mas'; more.textContent=`+${nombres.length-3} más`; more.title = nombres.slice(3).join(', '); divTalleres.appendChild(more); }
    if (!nombres.length) { const sin=document.createElement('span'); sin.className='badge badge-encuentro-no'; sin.textContent='○ Sin taller'; sin.title='Inscripta al encuentro, sin talleres'; divTalleres.appendChild(sin); }
    tdTalleres.appendChild(divTalleres);
    const tdEncuentro = document.createElement('td');
    const enEnc2 = Boolean(a.en_encuentro);
    const badgeEnc2 = document.createElement('span');
    badgeEnc2.className = `badge ${enEnc2 ? 'badge-encuentro-si' : 'badge-encuentro-no'}`;
    badgeEnc2.textContent = enEnc2 ? '✓ Sí' : '○ No';
    tdEncuentro.appendChild(badgeEnc2);
    const tdPago = document.createElement('td');
    const spanPago2=document.createElement('span');
    const estadoKey2 = a.estado_pago||'no_pagado';
    const icon2 = estadoKey2 === 'pago_completo' ? '✓' : estadoKey2 === 'pago_parcial' ? '◐' : '✕';
    spanPago2.className=`badge badge-pago ${estadoKey2}`;
    spanPago2.textContent=`${icon2} ${ETIQUETAS_PAGO[estadoKey2]||'—'}`;
    tdPago.appendChild(spanPago2);
    const tdFecha = document.createElement('td'); tdFecha.textContent=formatearFecha(a.creado_en); tdFecha.title = a.creado_en||''; tdFecha.style.whiteSpace='nowrap'; tdFecha.style.fontSize='0.82rem';
    const tdAcc = document.createElement('td'); const cont=document.createElement('div'); cont.className='acciones-fila';
    const btnFicha=document.createElement('button'); btnFicha.type='button'; btnFicha.className='boton boton-chico'; btnFicha.textContent='Ficha'; btnFicha.title='Ver ficha completa'; btnFicha.addEventListener('click',()=>abrirFichaAsistente(a.dni)); cont.appendChild(btnFicha);
    const btnEdit=document.createElement('button'); btnEdit.type='button'; btnEdit.className='boton boton-chico'; btnEdit.textContent='Editar'; btnEdit.addEventListener('click',()=>abrirModalAsistente(a)); cont.appendChild(btnEdit);
    const btnDel=document.createElement('button'); btnDel.type='button'; btnDel.className='boton boton-peligro boton-chico'; btnDel.textContent='Eliminar'; btnDel.addEventListener('click', async()=>{
      if(!window.confirm(`¿Eliminar asistente ${a.apellido}, ${a.nombre} (DNI ${a.dni}) y todas sus inscripciones?`)) return;
      btnDel.disabled=true;
      const res=await api(`/api/admin/asistentes/${encodeURIComponent(a.dni)}`,{method:'DELETE'});
      if(!res.ok){ mostrarMensaje(mensajePanel,res.data.error||'No se pudo eliminar.','error'); } else { mostrarMensaje(mensajePanel,'Asistente eliminado.','ok'); await cargarDatos(); await cargarAsistentes(); }
      btnDel.disabled=false;
    }); cont.appendChild(btnDel);
    tdAcc.appendChild(cont);
    // click en fila abre ficha (excepto botones)
    tr.style.cursor='pointer';
    tr.title='Click para ver ficha';
    tr.addEventListener('click', (e)=>{ if(e.target.closest('button')) return; abrirFichaAsistente(a.dni); });
    tr.append(tdDni,tdNombre,tdEmail,tdTel,tdAlim,tdTalleres,tdEncuentro,tdPago,tdFecha,tdAcc);
    cuerpo.appendChild(tr);
  }
}

async function cargarAsistentes() {
  resumenAsistentes.textContent='Cargando…';
  if (!talleresActuales.length) {
    try { const r = await api('/api/admin/talleres'); if (r.ok) { talleresActuales = r.data; poblarFiltroAsistenteTaller(); } } catch(_){}
  } else {
    poblarFiltroAsistenteTaller();
  }
  const res=await api('/api/admin/asistentes');
  if(!res.ok){ resumenAsistentes.textContent=res.data.error||'No se pudieron cargar los asistentes.'; return; }
  renderAsistentes(res.data);
}

function fechaGuionCorta(valor) {
  return String(formatearFecha(valor)).split(' - ')[0].replace(/\//g, '-');
}

async function exportarAsistentesExcel() {
  const q = (buscarAsistente.value || '').trim();
  const taller = filtroAsistenteTaller ? String(filtroAsistenteTaller.value || '').trim() : '';
  const params = new URLSearchParams();
  if (q) params.set('q', q);
  if (taller) params.set('taller', taller);
  mostrarMensaje(mensajePanel, 'Generando Excel de asistentes…', 'info');
  try {
    const res = await fetch(`/api/admin/asistentes/export/xlsx${params.toString() ? `?${params.toString()}` : ''}`, { credentials: 'same-origin' });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      mostrarMensaje(mensajePanel, data.error || 'No se pudo exportar.', 'error');
      return;
    }
    const blob = await res.blob();
    const cd = res.headers.get('content-disposition') || '';
    const nombre = (cd.match(/filename="([^"]+)"/) || [])[1] || 'asistentes.xlsx';
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = nombre;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    mostrarMensaje(mensajePanel, `Excel descargado: ${nombre}.`, 'ok');
  } catch (e) {
    mostrarMensaje(mensajePanel, 'Error de red al exportar.', 'error');
  }
}

function imprimirAsistentes() {
  const filas = (asistentesVisibles && asistentesVisibles.length ? asistentesVisibles : []).map((a) => {
    const nombre = `${a.apellido || ''}, ${a.nombre || ''}`.replace(/^,\s*/, '') || '—';
    return `<tr><td>${escapeHtml(a.dni || '')}</td><td>${escapeHtml(nombre)}</td><td>${escapeHtml(a.email || '—')}</td><td>${escapeHtml(a.telefono || '—')}</td><td>${escapeHtml(ETIQUETAS_ALIMENTACION[a.alimentacion] || a.alimentacion || '—')}</td><td>${Number(a.cantidad_talleres || 0) > 0 ? 'SÍ' : 'NO'}</td><td>${escapeHtml(ETIQUETAS_PAGO[a.estado_pago] || a.estado_pago || '—')}</td><td>${escapeHtml(fechaGuionCorta(a.creado_en))}</td></tr>`;
  }).join('');
  const ahora = new Date().toLocaleString('es-AR');
  const win = window.open('', '_blank');
  if (!win) { mostrarMensaje(mensajePanel, 'El navegador bloqueó la ventana de impresión.', 'error'); return; }
  win.document.write(`<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Listado de asistentes</title><style>body{font-family:Arial,Helvetica,sans-serif;color:#111;margin:24px;}h1{font-size:18px;margin:0 0 4px;}p{font-size:12px;color:#555;margin:0 0 12px;}table{width:100%;border-collapse:collapse;font-size:11px;}th,td{border:1px solid #999;padding:4px 6px;text-align:left;}th{background:#eee;}</style></head><body><h1>Listado de asistentes — Encuentro Dramatiza Salta 2026</h1><p>${asistentesVisibles.length} asistente(s) · Generado ${ahora}</p><table><thead><tr><th>DNI</th><th>Apellido y nombre</th><th>Correo</th><th>Teléfono</th><th>Alimentación</th><th>Insc. talleres</th><th>Pago</th><th>Fecha</th></tr></thead><tbody>${filas || '<tr><td colspan="8">Sin resultados para el filtro.</td></tr>'}</tbody></table><script>window.onload=()=>{window.print();};</scr${''}ipt></body></html>`);
  win.document.close();
}

el('botonExportarAsistentes')?.addEventListener('click', exportarAsistentesExcel);
el('botonImprimirAsistentes')?.addEventListener('click', imprimirAsistentes);

function actualizarConflictoAsistente(){
  const aviso=modalAsistenteConflicto;
  const seleccionados=[...modalAsistenteTalleres.querySelectorAll('input[type="checkbox"]:checked')].map(c=>Number(c.value));
  const byId=new Map(talleresActuales.map(t=>[Number(t.id),t]));
  const extra=seleccionados.map(id=>byId.get(id)).filter(Boolean);
  const pares=[];
  for(let i=0;i<extra.length;i++) for(let j=i+1;j<extra.length;j++) if(talleresSeSuperponenEdicion(extra[i],extra[j])) pares.push([extra[i],extra[j]]);
  if(pares.length===0){ aviso.hidden=true; aviso.innerHTML=''; return; }
  aviso.innerHTML=`<strong>⚠ Conflicto de horarios:</strong><br>${pares.map(([a,b])=>`• ${escapeHtml(a.nombre)} ↔ ${escapeHtml(b.nombre)}`).join('<br>')}`;
  aviso.hidden=false;
}

async function abrirModalAsistente(asistente){
  asistenteEditando = asistente || null;
  const esNuevo=!asistenteEditando;
  el('modalAsistenteTitulo').textContent= esNuevo ? 'Nuevo asistente' : 'Editar asistente';
  mostrarMensaje(mensajeAsistenteModal,'','');
  asistenteDni.value = asistente ? asistente.dni : '';
  asistenteDni.disabled = !esNuevo;
  asistenteApellido.value = asistente ? asistente.apellido : '';
  asistenteNombre.value = asistente ? asistente.nombre : '';
  asistenteEmail.value = asistente ? asistente.email : '';
  asistenteTelefono.value = asistente ? asistente.telefono : '';
  asistenteAlimentacion.value = asistente ? (asistente.alimentacion||'sin_restriccion') : 'sin_restriccion';
  if(!talleresActuales.length){
    try{ const r=await api('/api/admin/talleres'); if(r.ok) talleresActuales=r.data; }catch(_){}
  }
  modalAsistenteTalleres.innerHTML='';
  const idsActuales = asistente ? String(asistente.talleres_ids||'').split(',').map(s=>Number(s.trim())).filter(n=>n>0) : [];
  for(const t of talleresActuales){
    const id=Number(t.id);
    const marcado=idsActuales.includes(id);
    const lleno=t.inscriptos>=t.cupo && !marcado;
    const label=document.createElement('label'); label.className='opcion-taller'+(lleno?' opcion-taller-lleno':'');
    if (lleno) label.title = 'No hay más cupos disponibles';
    const check=document.createElement('input'); check.type='checkbox'; check.value=id; check.checked=marcado; check.disabled=lleno;
    const span=document.createElement('span'); span.textContent= lleno ? `${t.nombre} — No hay más cupos disponibles` : `${t.nombre} — ${t.cupo - t.inscriptos} cupos`;
    label.appendChild(check); label.appendChild(span);
    if (lleno) {
      label.addEventListener('click', (e) => {
        e.preventDefault();
        alert('No hay más cupos disponibles');
      });
    }
    modalAsistenteTalleres.appendChild(label);
  }
  actualizarConflictoAsistente();
  modalAsistente.hidden=false; modalAsistente.setAttribute('aria-hidden','false');
}
function cerrarModalAsistente(){
  modalAsistente.hidden=true; modalAsistente.setAttribute('aria-hidden','true');
  asistenteEditando=null; mostrarMensaje(mensajeAsistenteModal,'','');
}
botonCancelarAsistente.addEventListener('click', cerrarModalAsistente);
modalAsistente.addEventListener('click', (e)=>{ if(e.target===modalAsistente) cerrarModalAsistente(); });
modalAsistenteTalleres.addEventListener('change', actualizarConflictoAsistente);
botonNuevoAsistente.addEventListener('click', ()=>abrirModalAsistente(null));
botonActualizarAsistentes.addEventListener('click', cargarAsistentes);
buscarAsistente.addEventListener('input', ()=>renderAsistentes(asistentesData));
if (filtroAsistenteTaller) filtroAsistenteTaller.addEventListener('change', ()=>renderAsistentes(asistentesData));
botonGuardarAsistente.addEventListener('click', async()=>{
  const dni=String(asistenteDni.value||'').trim().replace(/\D/g,'');
  const apellido=String(asistenteApellido.value||'').trim();
  const nombre=String(asistenteNombre.value||'').trim();
  const email=String(asistenteEmail.value||'').trim();
  const telefono=String(asistenteTelefono.value||'').trim();
  const alimentacion=String(asistenteAlimentacion.value||'sin_restriccion').trim();
  const seleccionados=[...modalAsistenteTalleres.querySelectorAll('input[type="checkbox"]:checked')].map(c=>Number(c.value));
  if(!/^\d{7,8}$/.test(dni)){ mostrarMensaje(mensajeAsistenteModal,'DNI inválido (7 u 8 dígitos).','error'); return; }
  if(apellido.length<2 || nombre.length<2){ mostrarMensaje(mensajeAsistenteModal,'Nombre y apellido requeridos.','error'); return; }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ mostrarMensaje(mensajeAsistenteModal,'Email inválido.','error'); return; }
  const esNuevo=!asistenteEditando;
  if(seleccionados.length===0 && esNuevo){ mostrarMensaje(mensajeAsistenteModal,'Seleccioná al menos un taller.','error'); return; }
  if(seleccionados.length===0 && !esNuevo){
    if(!window.confirm('Vas a dejar a esta persona sin talleres (quedará solo como inscripta al encuentro). ¿Continuar?')) return;
  }
  botonGuardarAsistente.disabled=true;
  const url= esNuevo ? '/api/admin/asistentes' : `/api/admin/asistentes/${encodeURIComponent(dni)}`;
  const method= esNuevo ? 'POST':'PUT';
  const payload={ dni, nombre, apellido, email, telefono, alimentacion, talleres: seleccionados };
  if(!esNuevo) { payload.dni=dni; }
  const res=await api(url,{method, body:JSON.stringify(payload)});
  if(!res.ok){
    const msg=res.data.error||'No se pudo guardar.';
    mostrarMensaje(mensajeAsistenteModal,msg,'error');
    if (String(msg).toLowerCase().includes('cupo') || String(msg).toLowerCase().includes('no hay más cupos')) {
      alert('No hay más cupos disponibles');
    }
  }
  else { mostrarMensaje(mensajePanel, esNuevo?'Asistente creado.':'Asistente actualizado.','ok'); cerrarModalAsistente(); await cargarDatos(); await cargarAsistentes(); if(subTabInscripcionActiva()==='talleres'){ await cargarInscripciones(); } }
  botonGuardarAsistente.disabled=false;
});

// ── Ficha de asistente ───────────────────────────────────────────────
let fichaDniActual = null;
let fichaDataActual = null;
const modalFicha = el('modalFichaAsistente');
const fichaCargando = el('fichaCargando');
const fichaError = el('fichaError');
const fichaDatos = el('fichaDatos');

function cerrarFichaAsistente(){
  if(modalFicha){ modalFicha.hidden=true; modalFicha.setAttribute('aria-hidden','true'); }
  fichaDniActual=null;
  fichaDataActual=null;
  // La URL no debe conservar ?ficha= con la ficha cerrada: si queda, al recargar,
  // al volver a entrar o al cambiar de módulo se reabriría sola.
  quitarParamFicha();
}

// Quita solo el parámetro ?ficha= conservando el resto de la URL.
function quitarParamFicha(){
  if(!location.search || location.search.indexOf('ficha=') === -1) return;
  const params = new URLSearchParams(location.search);
  params.delete('ficha');
  const query = params.toString();
  history.replaceState(null, '', location.pathname + (query ? `?${query}` : '') + location.hash);
}

// Link compartido (admin.html?ficha=DNI): se captura el DNI y se limpia la URL
// apenas arranca la página, para que no quede "predeterminada" en el navegador.
// La ficha se abre después del login y el parámetro solo existe mientras está abierta.
let fichaPendienteLink = null;
(function capturarFichaDelLink(){
  const dni = new URLSearchParams(location.search).get('ficha');
  if(dni && /^\d{7,8}$/.test(String(dni).replace(/\D/g,''))) fichaPendienteLink = String(dni).replace(/\D/g,'');
  quitarParamFicha();
})();
el('botonCerrarFicha')?.addEventListener('click', cerrarFichaAsistente);
modalFicha?.addEventListener('click', (e)=>{ if(e.target===modalFicha) cerrarFichaAsistente(); });
el('botonFichaEditar')?.addEventListener('click', ()=>{
  if(!fichaDniActual) return;
  const a = asistentesData.find(x=> String(x.dni)===String(fichaDniActual));
  cerrarFichaAsistente();
  abrirModalAsistente(a || { dni: fichaDniActual });
});
el('botonFichaQr')?.addEventListener('click', ()=>{
  if(fichaDniActual) abrirModalQr(fichaDniActual);
});
el('botonFichaCopiarLink')?.addEventListener('click', async()=>{
  if(!fichaDniActual) return;
  const url = `${location.origin}${location.pathname}?ficha=${encodeURIComponent(fichaDniActual)}`;
  try{ await navigator.clipboard.writeText(url); mostrarMensaje(mensajePanel,'Link copiado: '+url,'ok'); } catch(_){ prompt('Copiá el link:', url); }
});
el('botonFichaEliminar')?.addEventListener('click', async()=>{
  if(!fichaDniActual) return;
  const dni = fichaDniActual;
  if(!window.confirm(`¿Eliminar asistente DNI ${dni} y todas sus inscripciones?\n\nSi solo querés liberarle el cupo (baja de talleres) CONSERVANDO a la persona, usá "Liberar todos los cupos" en la sección Talleres.`)) return;
  const res = await api(`/api/admin/asistentes/${encodeURIComponent(dni)}`,{method:'DELETE'});
  if(!res.ok){ mostrarMensaje(fichaError, res.data.error||'No se pudo eliminar.','error'); fichaError.hidden=false; } else { mostrarMensaje(mensajePanel,'Asistente eliminado.','ok'); cerrarFichaAsistente(); await cargarDatos(); await cargarAsistentes(); }
});

async function abrirFichaAsistente(dni){
  const dniLimpio = String(dni||'').replace(/\D/g,'');
  if(!/^\d{7,8}$/.test(dniLimpio)) return;
  fichaDniActual = dniLimpio;
  if(modalFicha){ modalFicha.hidden=false; modalFicha.setAttribute('aria-hidden','false'); }
  fichaCargando.hidden=false; fichaCargando.textContent='Cargando ficha…';
  fichaError.hidden=true; fichaError.textContent='';
  fichaDatos.hidden=true;
  el('tituloModalFicha').textContent = `Ficha — DNI ${dniLimpio}`;
  try{
    const res = await api(`/api/admin/asistentes/${encodeURIComponent(dniLimpio)}/ficha`);
    if(!res.ok){ throw new Error(res.data.error||'No se pudo cargar la ficha.'); }
    await renderFicha(res.data);
    fichaCargando.hidden=true;
    fichaDatos.hidden=false;
    history.replaceState(null,'', `${location.pathname}?ficha=${encodeURIComponent(dniLimpio)}`);
  }catch(e){
    fichaCargando.hidden=true;
    fichaError.textContent = e.message || String(e);
    fichaError.hidden=false;
    fichaError.className='mensaje visible error';
  }
}

async function renderFicha(f){
  const esc = escapeHtml;
  // Datos personales
  const dp = el('fichaDatosPersonales');
  dp.innerHTML = `
    <div><strong>DNI:</strong> ${esc(f.dni)}</div>
    <div><strong>Nombre:</strong> ${esc(f.apellido)}, ${esc(f.nombre)}</div>
    <div><strong>Email:</strong> ${esc(f.email||'—')} </div>
    <div><strong>Tel:</strong> ${esc(f.telefono||'—')}</div>
    <div><strong>Alimentación:</strong> ${esc(ETIQUETAS_ALIMENTACION[f.alimentacion]||f.alimentacion)}</div>
    <div><strong>Creado:</strong> ${esc(formatearFecha(f.creado_en)||'—')}</div>
    ${f.encuentro ? `<div style="margin-top:6px; font-size:0.85rem; color:var(--color-texto-suave);">Prov: ${esc(f.encuentro.provincia||'—')} · Ciudad: ${esc(f.encuentro.ciudad||'—')} · Ocup: ${esc(f.encuentro.ocupacion||'—')}</div>` : ''}
  `;
  // Estado
  const est = el('fichaEstado');
  const badgePago = `<span class="badge badge-pago ${f.estado_pago}">${esc(ETIQUETAS_PAGO[f.estado_pago]||f.estado_pago)}</span>`;
  const badgeEnc = f.en_encuentro ? '<span class="badge badge-encuentro-si">✓ En encuentro</span>' : '<span class="badge badge-encuentro-no">○ Sin encuentro</span>';
  const eleg = f.elegibilidad ? (f.elegibilidad.elegible ? '<span class="badge badge-encuentro-si">Elegible certificado</span>' : '<span class="badge badge-encuentro-no">No elegible</span>') : '';
  est.innerHTML = `${badgePago} ${badgeEnc} ${eleg}<div style="margin-top:6px;">QR: ${f.qr_code ? `<code>${esc(f.qr_code)}</code>` : '— (sin acreditar)'}</div>`;
  const qrPrev = el('fichaQrPreview');
  if(f.qr_code){
    qrPrev.innerHTML = `<img src="/api/admin/acreditacion/${encodeURIComponent(f.dni)}/png" alt="QR" style="width:140px;height:140px; border:1px solid var(--color-borde); border-radius:8px; object-fit:contain; background:#fff;"><div style="margin-top:4px;"><a href="/api/admin/acreditacion/${encodeURIComponent(f.dni)}/pdf" target="_blank" class="ayuda">Descargar PDF</a></div><div style="margin-top:4px; padding-top:4px; border-top:1px dashed var(--color-borde);"><span class="ayuda">Pulsera Tyvek (QR solo DNI 1,8cm):</span><br><a href="/api/admin/acreditacion/${encodeURIComponent(f.dni)}/pulsera/png" target="_blank" class="ayuda">QR pulsera</a> · <a href="/api/admin/acreditacion/${encodeURIComponent(f.dni)}/pulsera/pdf" target="_blank" class="ayuda">PDF plantilla</a></div>`;
  } else { qrPrev.innerHTML = '<span class="ayuda">Sin QR — Finalizá la inscripción</span>'; }
  // Talleres — lectura + edición directa en ficha
  const ft = el('fichaTalleres');
  const talleresIdsActuales = new Set((f.talleres||[]).map(t=> Number(t.id)));
  const renderFichaTalleresLectura = ()=>{
    if(!f.talleres || !f.talleres.length) return '<span class="ayuda">Sin talleres — cupos ya liberados (la persona se conserva)</span>';
    return '<div class="lista-talleres-inscripcion">'+ f.talleres.map(t=> `<div class="chip-taller" title="${esc(t.fecha)} ${esc(t.hora)}"><span>${esc(t.taller)}<span style="font-size:0.75rem; color:var(--color-texto-suave); margin-left:6px;">${esc(t.fecha||'')} ${esc(t.hora||'')} ${esc(t.lugar||'')}</span></span><button type="button" class="boton boton-secundario boton-chico btn-ficha-liberar-uno" data-taller="${Number(t.id)}" title="Liberar este cupo (la persona se conserva)">Liberar</button></div>`).join('') + '</div>';
  };
  let fichaEditTalleres = false;
  const liberarCuposFicha = async(tallerId)=>{
    const esUno = Number.isInteger(Number(tallerId)) && Number(tallerId) > 0;
    const nombreTaller = esUno ? ((f.talleres||[]).find(t=> Number(t.id)===Number(tallerId))?.taller || `taller #${tallerId}`) : '';
    const msgConfirm = esUno
      ? `¿Liberar el cupo de "${nombreTaller}"? (Si es taller de 2 partes, se liberan ambas juntas)\n\nLa persona SE CONSERVA (queda en Encuentro/Asistentes como "sin taller" si no le quedan más). El cupo queda libre y se registra en el historial.`
      : (f.encuentro
        ? `¿Dar de baja a ${f.apellido}, ${f.nombre} de TODOS los talleres?\n\nSe liberan los cupos pero la persona SE CONSERVA (queda como inscripta al encuentro, "sin talleres"). Queda registro en el historial.`
        : `¿Dar de baja a ${f.apellido}, ${f.nombre} de TODOS los talleres?\n\nATENCIÓN: no figura en el encuentro, por lo que desaparecerá del listado de asistentes (se conserva el historial). ¿Continuar?`);
    if(!window.confirm(msgConfirm)) return;
    const msgEl = document.getElementById('fichaTalleresMsg');
    try{
      const res = await api(`/api/admin/asistentes/${encodeURIComponent(f.dni)}/liberar-talleres`, { method:'POST', body: JSON.stringify(esUno ? { taller_id: Number(tallerId) } : {}) });
      if(!res.ok) throw new Error(res.data.error || 'No se pudo liberar el cupo.');
      const d = res.data || {};
      if(msgEl){ msgEl.textContent = esUno ? `Cupo liberado: ${nombreTaller}.` : `Baja de talleres registrada (${d.liberados||0} cupo(s) liberados). La persona se conserva${d.quedaSinTalleres ? ' — quedó sin talleres' : ''}.`; msgEl.className='mensaje visible ok'; }
      const nueva = await api(`/api/admin/asistentes/${encodeURIComponent(f.dni)}/ficha`);
      if(nueva.ok){ Object.assign(f, nueva.data); await renderFicha(f); }
      await cargarAsistentes();
      if(typeof cargarDatos === 'function') await cargarDatos();
    }catch(e){
      if(msgEl){ msgEl.textContent = e.message || String(e); msgEl.className='mensaje visible error'; }
    }
  };
  const dibujarFichaTalleres = ()=>{
    if(!fichaEditTalleres){
      ft.innerHTML = renderFichaTalleresLectura() + `<div style="margin-top:8px; display:flex; gap:8px; flex-wrap:wrap;"><button type="button" class="boton boton-secundario boton-chico" id="btnFichaEditarTalleres">Editar talleres</button>${(f.talleres && f.talleres.length) ? '<button type="button" class="boton boton-secundario boton-chico" id="btnFichaLiberarTodos" title="Da de baja todos los talleres, libera los cupos y conserva a la persona">Liberar todos los cupos</button>' : ''}</div><div id="fichaTalleresConflicto" class="aviso-conflicto" hidden></div><div id="fichaTalleresMsg" class="mensaje" style="margin-top:6px;"></div>`;
      const btn = document.getElementById('btnFichaEditarTalleres');
      if(btn) btn.addEventListener('click', ()=>{ fichaEditTalleres=true; dibujarFichaTalleres(); });
      const btnLib = document.getElementById('btnFichaLiberarTodos');
      if(btnLib) btnLib.addEventListener('click', ()=> liberarCuposFicha(null));
      ft.querySelectorAll('.btn-ficha-liberar-uno').forEach(b=> b.addEventListener('click', ()=> liberarCuposFicha(Number(b.dataset.taller))));
      return;
    }
    // modo edición
    if(!talleresActuales.length){
      ft.innerHTML = '<span class="ayuda">Cargando talleres…</span>';
      api('/api/admin/talleres').then(r=>{ if(r.ok) talleresActuales=r.data; dibujarFichaTalleres(); });
      return;
    }
    const checks = talleresActuales.map(t=>{
      const id=Number(t.id);
      const marcado=talleresIdsActuales.has(id);
      const lleno = Number(t.inscriptos)>=Number(t.cupo) && !marcado;
      const disabled = lleno ? 'disabled' : '';
      const etiqueta = lleno ? `${esc(t.nombre)} — Sin cupo` : `${esc(t.nombre)} — ${Number(t.cupo)-Number(t.inscriptos)} libres ${esc(t.fecha||'') } ${esc(t.hora||'')}`;
      return `<label class="opcion-taller ${lleno?'opcion-taller-lleno':''}" title="${lleno?'Sin cupo':''}"><input type="checkbox" value="${id}" ${marcado?'checked':''} ${disabled}> <span>${etiqueta}</span></label>`;
    }).join('');
    ft.innerHTML = `<div class="talleres-multiple" id="fichaTalleresChecks" style="max-height:220px; overflow:auto; border:1px solid var(--color-borde); border-radius:8px; padding:8px;">${checks}</div><div id="fichaTalleresConflicto" class="aviso-conflicto" hidden></div><div style="margin-top:8px; display:flex; gap:8px;"><button type="button" class="boton boton-chico" id="btnFichaGuardarTalleres">Guardar talleres</button><button type="button" class="boton boton-secundario boton-chico" id="btnFichaCancelarTalleres">Cancelar</button></div><div id="fichaTalleresMsg" class="mensaje" style="margin-top:6px;"></div>`;
    const actualizarConflictoFicha = ()=>{
      const aviso = document.getElementById('fichaTalleresConflicto');
      const sel=[...document.querySelectorAll('#fichaTalleresChecks input:checked')].map(c=> Number(c.value));
      const byId=new Map(talleresActuales.map(t=>[Number(t.id),t]));
      const extra=sel.map(id=>byId.get(id)).filter(Boolean);
      const pares=[]; for(let i=0;i<extra.length;i++) for(let j=i+1;j<extra.length;j++) if(talleresSeSuperponenEdicion(extra[i],extra[j])) pares.push([extra[i],extra[j]]);
      if(pares.length){ aviso.innerHTML=`<strong>⚠ Conflicto:</strong><br>${pares.map(([a,b])=>`• ${esc(a.nombre)} ↔ ${esc(b.nombre)}`).join('<br>')}`; aviso.hidden=false; } else { aviso.hidden=true; aviso.innerHTML=''; }
    };
    document.getElementById('fichaTalleresChecks')?.addEventListener('change', actualizarConflictoFicha);
    actualizarConflictoFicha();
    document.getElementById('btnFichaCancelarTalleres')?.addEventListener('click', ()=>{ fichaEditTalleres=false; dibujarFichaTalleres(); });
    document.getElementById('btnFichaGuardarTalleres')?.addEventListener('click', async()=>{
      const sel=[...document.querySelectorAll('#fichaTalleresChecks input:checked')].map(c=> Number(c.value));
      if(sel.length===0){
        if(!f.encuentro){ const m=document.getElementById('fichaTalleresMsg'); m.textContent='Seleccioná al menos un taller.'; m.className='mensaje visible error'; return; }
        if(!window.confirm('Vas a dejar a esta persona sin talleres (quedará solo como inscripta al encuentro). ¿Continuar?')) return;
      }
      const btn=document.getElementById('btnFichaGuardarTalleres'); btn.disabled=true;
      const res=await api(`/api/admin/asistentes/${encodeURIComponent(f.dni)}`,{method:'PUT', body:JSON.stringify({ nombre:f.nombre, apellido:f.apellido, email:f.email, telefono:f.telefono||'', alimentacion:f.alimentacion||'sin_restriccion', talleres: sel })});
      const msgEl=document.getElementById('fichaTalleresMsg');
      if(!res.ok){ msgEl.textContent=res.data.error||'No se pudo guardar.'; msgEl.className='mensaje visible error'; if(String(msgEl.textContent).toLowerCase().includes('cupo')) alert('No hay más cupos disponibles'); }
      else { msgEl.textContent='Talleres actualizados.'; msgEl.className='mensaje visible ok'; fichaEditTalleres=false; const nueva=await api(`/api/admin/asistentes/${encodeURIComponent(f.dni)}/ficha`); if(nueva.ok){ Object.assign(f, nueva.data); await renderFicha(f); await cargarAsistentes(); } else { setTimeout(()=> dibujarFichaTalleres(), 500); } }
      btn.disabled=false;
    });
  };
  dibujarFichaTalleres();
  // Encuentro
  const fe = el('fichaEncuentro');
  if(!f.encuentro){ fe.innerHTML='<span class="ayuda">No figura en el listado del encuentro</span>'; }
  else {
    const e = f.encuentro;
    fe.innerHTML = `
      <div><strong>DNI:</strong> ${esc(e.dni)} · <strong>Marca:</strong> ${esc(e.marca_temporal||e.creado_en||'—')}</div>
      <div><strong>Nombre:</strong> ${esc(e.apellido||'')}, ${esc(e.nombre||'')}</div>
      <div><strong>Email:</strong> ${esc(e.email||'—')} · <strong>Tel:</strong> ${esc(e.telefono||'—')}</div>
      <div><strong>Nac:</strong> ${esc(e.fecha_nacimiento||'—')} · <strong>Prov:</strong> ${esc(e.provincia||'—')} · <strong>Ciudad:</strong> ${esc(e.ciudad||'—')}</div>
      <div><strong>Ocupación:</strong> ${esc(e.ocupacion||'—')} · <strong>Opción pago:</strong> ${esc(e.opcion_pago||'—')} · <strong>Pago sheet:</strong> ${esc(e.pago||'—')}</div>
    `;
  }
  // Pagos — edición directa (asignar plan, cuotas, tallerista)
  const fp = el('fichaPagos');
  let fichaPlanesDisponibles = null;
  const cargarPlanesDisponibles = async()=>{
    if(fichaPlanesDisponibles) return fichaPlanesDisponibles;
    const r=await api('/api/admin/pagos/planes');
    fichaPlanesDisponibles = r.ok && Array.isArray(r.data) ? r.data : [];
    return fichaPlanesDisponibles;
  };
  const dibujarFichaPagos = async()=>{
    const planesAct = f.planes || [];
    let html = '';
    if(!planesAct.length){
      html += '<div class="ayuda" style="margin-bottom:8px;">Sin plan asignado</div>';
    } else {
      html += planesAct.map(pl=> {
        const pagadas = Array.isArray(pl.pagos)? pl.pagos.length:0;
        const total = Number(pl.cantidadCuotas)||0;
        const pct = total? Math.round(pagadas/total*100):0;
        const cuotas = Array.isArray(pl.cuotasDetalle)? pl.cuotasDetalle.map((c)=>{
          const pag = Array.isArray(pl.pagos) && pl.pagos.find(p=> Number(p.numero)===Number(c.numero));
          const checked = pag ? 'checked' : '';
          return `<label style="display:flex; align-items:center; gap:8px; padding:4px 0; border-bottom:1px solid var(--color-borde);"><input type="checkbox" data-plan="${pl.asistentePlanId}" data-num="${c.numero}" data-monto="${c.monto}" ${checked}> <span>Cuota ${c.numero} — $${esc(String(c.monto))}</span> <span style="margin-left:auto; font-size:0.80rem; color:var(--color-texto-suave);">${pag? '✓ '+esc(pag.fecha||'pagada'): '○ pendiente'}</span></label>`;
        }).join('') : '<span class="ayuda">Sin detalle</span>';
        return `<div style="border:1px solid var(--color-borde); border-radius:8px; padding:8px; margin-bottom:8px;">
          <div style="display:flex; gap:8px; align-items:center;"><strong>${esc(pl.planNombre||('Plan #'+pl.planId))}</strong> <label style="margin-left:auto; font-size:0.85rem;"><input type="checkbox" data-tallerista-plan="${pl.asistentePlanId}" ${pl.esTallerista?'checked':''}> Tallerista 50%</label></div>
          <div style="font-size:0.85rem; color:var(--color-texto-suave);">Total $${esc(String(pl.montoTotal))} · ${pagadas}/${total} cuotas (${pct}%)</div>
          <div style="margin-top:6px;">${cuotas}</div>
        </div>`;
      }).join('');
    }
    const planesDisp = await cargarPlanesDisponibles();
    const opciones = planesDisp.map(p=> `<option value="${p.id}">${esc(p.nombre)} — $${esc(String(p.monto_total))} · ${esc(String(p.cantidad_cuotas))} cuotas${p.es_tallerista?' (tallerista)':''}</option>`).join('');
    html += `<div style="margin-top:8px; border-top:1px solid var(--color-borde); padding-top:8px;">
      <div style="font-weight:600; margin-bottom:6px;">Asignar / cambiar plan</div>
      <div style="display:flex; gap:8px; align-items:flex-end; flex-wrap:wrap;">
        <div class="campo" style="min-width:200px; flex:1;"><label>Plan</label><select id="fichaSelectPlan"><option value="">-- elegir plan --</option>${opciones}</select></div>
        <label style="display:flex; align-items:center; gap:6px; font-size:0.90rem;"><input type="checkbox" id="fichaCheckTallerista"> Tallerista 50%</label>
        <button type="button" class="boton boton-secundario boton-chico" id="btnFichaAsignarPlan">Asignar plan</button>
      </div>
      <div id="fichaPagosMsg" class="mensaje" style="margin-top:6px;"></div>
    </div>`;
    fp.innerHTML = html;
    // listeners cuotas
    fp.querySelectorAll('input[data-plan][data-num]').forEach(chk=>{
      chk.addEventListener('change', async()=>{
        const planId=Number(chk.dataset.plan);
        const num=Number(chk.dataset.num);
        const monto=Number(chk.dataset.monto)||0;
        chk.disabled=true;
        let res;
        if(chk.checked){
          const hoy=new Date().toISOString().slice(0,10);
          res=await api('/api/admin/pagos/cuota',{method:'POST', body:JSON.stringify({ asistente_plan_id: planId, numero_cuota: num, monto, fecha_pago: hoy })});
        } else {
          res=await api('/api/admin/pagos/cuota',{method:'DELETE', body:JSON.stringify({ asistente_plan_id: planId, numero_cuota: num })});
        }
        const msgEl=document.getElementById('fichaPagosMsg');
        if(!res.ok){ msgEl.textContent=res.data.error||'No se pudo actualizar cuota.'; msgEl.className='mensaje visible error'; chk.checked=!chk.checked; }
        else {
          msgEl.textContent= chk.checked ? `Cuota ${num} marcada pagada.` : `Cuota ${num} marcada pendiente.`;
          msgEl.className='mensaje visible ok';
          const nueva=await api(`/api/admin/asistentes/${encodeURIComponent(f.dni)}/ficha`); if(nueva.ok){ Object.assign(f, nueva.data); await dibujarFichaPagos(); await cargarAsistentes(); }
        }
        chk.disabled=false;
      });
    });
    fp.querySelectorAll('input[data-tallerista-plan]').forEach(chk=>{
      chk.addEventListener('change', async()=>{
        const planId=Number(chk.dataset.talleristaPlan);
        chk.disabled=true;
        const res=await api(`/api/admin/pagos/${planId}/tallerista`,{method:'PUT', body:JSON.stringify({ es_tallerista: chk.checked })});
        const msgEl=document.getElementById('fichaPagosMsg');
        if(!res.ok){ msgEl.textContent=res.data.error||'No se pudo actualizar tallerista.'; msgEl.className='mensaje visible error'; chk.checked=!chk.checked; }
        else { msgEl.textContent= chk.checked ? 'Marcado como tallerista (50%).' : 'Quitada marca tallerista.'; msgEl.className='mensaje visible ok'; const nueva=await api(`/api/admin/asistentes/${encodeURIComponent(f.dni)}/ficha`); if(nueva.ok){ Object.assign(f, nueva.data); await dibujarFichaPagos(); await cargarAsistentes(); } }
        chk.disabled=false;
      });
    });
    const btnAsignar=document.getElementById('btnFichaAsignarPlan');
    if(btnAsignar){
      btnAsignar.addEventListener('click', async()=>{
        const sel=document.getElementById('fichaSelectPlan');
        const planId=Number(sel.value);
        if(!planId){ const m=document.getElementById('fichaPagosMsg'); m.textContent='Elegí un plan.'; m.className='mensaje visible error'; return; }
        const esTallerista=document.getElementById('fichaCheckTallerista')?.checked || false;
        btnAsignar.disabled=true;
        const res=await api('/api/admin/pagos/asignar',{method:'POST', body:JSON.stringify({ dni: f.dni, plan_id: planId, es_tallerista: esTallerista })});
        const msgEl=document.getElementById('fichaPagosMsg');
        if(!res.ok){ msgEl.textContent=res.data.error||'No se pudo asignar plan.'; msgEl.className='mensaje visible error'; }
        else { msgEl.textContent='Plan asignado.'; msgEl.className='mensaje visible ok'; const nueva=await api(`/api/admin/asistentes/${encodeURIComponent(f.dni)}/ficha`); if(nueva.ok){ Object.assign(f, nueva.data); await dibujarFichaPagos(); await cargarAsistentes(); } }
        btnAsignar.disabled=false;
      });
    }
  };
  await dibujarFichaPagos();
  // Asistencia talleres
  const fa = el('fichaAsistencia');
  if(f.elegibilidad && Array.isArray(f.elegibilidad.asistencias) && f.elegibilidad.asistencias.length){
    fa.innerHTML = f.elegibilidad.asistencias.map(a=> `<div style="display:flex; justify-content:space-between; padding:4px 0; border-bottom:1px solid var(--color-borde);"><span>${esc(a.taller)}</span><span>${a.tieneIngreso?'✓ Ing':'○ Ing'} / ${a.tieneEgreso?'✓ Egr':'○ Egr'} ${a.completo?'<span class="badge badge-encuentro-si">OK</span>':'<span class="badge badge-encuentro-no">Falta</span>'}</span></div>`).join('') + (f.elegibilidad.elegible? '<div style="margin-top:6px; color:var(--color-ok);">✓ Elegible para certificado</div>' : '<div style="margin-top:6px; color:var(--color-peligro);">Requiere ingreso+egreso por taller</div>');
  } else if(f.asistenciasTalleres && f.asistenciasTalleres.length){
    const fmt = (iso)=> formatearFecha(iso)||iso||'';
    fa.innerHTML = f.asistenciasTalleres.map(r=> `<div style="padding:2px 0; border-bottom:1px solid var(--color-borde);">${esc(r.tipo)} — taller #${r.taller_id}${r.bloque_id? ' bloq '+r.bloque_id:''} — ${esc(fmt(r.registrado_en))} <span class="ayuda">por ${esc(r.usuario||'—')}</span></div>`).join('');
  } else { fa.innerHTML='<span class="ayuda">Sin registros de asistencia</span>'; }
  // Acreditaciones
  const fac = el('fichaAcreditaciones');
  if(!f.acreditaciones || !f.acreditaciones.length){ fac.innerHTML='<span class="ayuda">Nunca acreditado</span>'; }
  else { fac.innerHTML = f.acreditaciones.map(a=> `<div style="padding:4px 0; border-bottom:1px solid var(--color-borde);">${esc(formatearFecha(a.registrado_en))} — <code>${esc(a.qr_code||'—')}</code> <span class="ayuda">por ${esc(a.usuario||'—')}</span></div>`).join(''); }
  // Comidas
  const fc = el('fichaComidas');
  if(!f.comidas || !f.comidas.length){ fc.innerHTML='<span class="ayuda">Sin retiros de desayuno/merienda</span>'; }
  else { fc.innerHTML = f.comidas.map(c=> `<div style="padding:4px 0; border-bottom:1px solid var(--color-borde);">${esc(formatearFecha(c.registrado_en))} — ${esc(c.titulo)} <span class="ayuda">${esc(c.dia)} ${esc(c.hora_inicio||'')}–${esc(c.hora_fin||'')}</span></div>`).join(''); }
  // Certificados
  const fcert = el('fichaCertificados');
  if(!f.certificados || !f.certificados.length){ fcert.innerHTML='<span class="ayuda">Sin certificados emitidos</span>'; }
  else { fcert.innerHTML = f.certificados.map(c=> `<div style="padding:4px 0; border-bottom:1px solid var(--color-borde);"><code>${esc(c.codigo)}</code> — ${esc(c.tipo)} — ${esc(formatearFecha(c.creado_en))} <a href="/verificar.html?c=${encodeURIComponent(c.codigo)}" target="_blank">Verificar</a></div>`).join(''); }
  // Eventos
  const fev = el('fichaEventos');
  if(!f.eventos || !f.eventos.length){ fev.innerHTML='<span class="ayuda">Sin eventos</span>'; }
  else { fev.innerHTML = f.eventos.map(ev=> `<div style="padding:3px 0; border-bottom:1px solid var(--color-borde);"><span class="badge badge-encuentro-si" style="font-size:0.70rem;">${esc(ev.tipo)}</span> ${esc(ev.detalle||'')} <span class="ayuda">— ${esc(ev.usuario||'—')} ${esc(formatearFecha(ev.creado_en)||'')}</span></div>`).join(''); }
}

function checkFichaQuery(){
  // Con la ficha abierta el parámetro cumple su rol (recargar vuelve a abrirla):
  // no se toca ni se reabre.
  if(fichaDniActual) return;
  const params = new URLSearchParams(location.search);
  const dni = fichaPendienteLink || params.get('ficha');
  fichaPendienteLink = null;
  if(dni && /^\d{7,8}$/.test(String(dni).replace(/\D/g,''))){
    quitarParamFicha();
    // asegurar que el panel de asistentes esté visible (dramatiza-1 agrupa en sub-pestañas)
    if (typeof activarSubTabInscripcion === 'function') activarSubTabInscripcion('asistentes');
    setTimeout(()=> abrirFichaAsistente(dni), 600);
  }
}
// llamar al cargar datos luego de login
const _cargarDatosOrig = cargarDatos;
cargarDatos = async function(){
  const r = await _cargarDatosOrig.apply(this, arguments);
  checkFichaQuery();
  return r;
};

function renderEventos(eventos) {
  eventosData = Array.isArray(eventos) ? eventos : [];
  eventosPaginaActual = 1;
  poblarFiltroEventoTipo();
  renderPaginaEventos();
}

function etiquetaEvento(tipo) {
  return ETIQUETAS_EVENTO[tipo] || tipo || '—';
}

function poblarFiltroEventoTipo() {
  const sel = el('filtroEventoTipo');
  if (!sel) return;
  const actual = sel.value || '';
  const tipos = [...new Set(eventosData.map((ev) => String(ev.tipo || '')))].filter(Boolean).sort();
  sel.innerHTML = '';
  const optTodos = document.createElement('option');
  optTodos.value = '';
  optTodos.textContent = 'Todos';
  sel.appendChild(optTodos);
  for (const t of tipos) {
    const opt = document.createElement('option');
    opt.value = t;
    opt.textContent = etiquetaEvento(t);
    sel.appendChild(opt);
  }
  if (actual && tipos.includes(actual)) sel.value = actual;
}

function obtenerEventosFiltrados() {
  const tipo = (el('filtroEventoTipo')?.value || '').trim();
  const q = (el('buscarEvento')?.value || '').trim().toLowerCase();
  return eventosData.filter((ev) => {
    if (tipo && String(ev.tipo || '') !== tipo) return false;
    if (!q) return true;
    const hay = `${ev.detalle || ''} ${ev.usuario || ''} ${etiquetaEvento(ev.tipo)}`.toLowerCase();
    return hay.includes(q);
  });
}

function renderPaginaEventos() {
  const cuerpo = document.querySelector('#tablaEventos tbody');
  cuerpo.innerHTML = '';
  const filtrados = obtenerEventosFiltrados();
  const total = filtrados.length;
  const totalPaginas = Math.max(1, Math.ceil(total / EVENTOS_POR_PAGINA));
  if (eventosPaginaActual > totalPaginas) eventosPaginaActual = totalPaginas;
  if (eventosPaginaActual < 1) eventosPaginaActual = 1;

  if (total === 0) {
    resumenEventos.textContent = eventosData.length > 0
      ? `Sin resultados para el filtro (de ${eventosData.length} evento(s)).`
      : 'Total: 0 evento(s).';
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 4;
    td.textContent = eventosData.length > 0 ? 'Sin resultados para el filtro aplicado.' : 'No hay eventos registrados.';
    td.style.color = 'var(--color-texto-suave)';
    td.style.textAlign = 'center';
    td.style.padding = '1.2rem';
    tr.appendChild(td);
    cuerpo.appendChild(tr);
    renderPaginacionEventos(total, totalPaginas);
    return;
  }

  const inicio = (eventosPaginaActual - 1) * EVENTOS_POR_PAGINA;
  const fin = Math.min(inicio + EVENTOS_POR_PAGINA, total);
  const sufijoFiltro = total !== eventosData.length ? ` (filtrados de ${eventosData.length})` : '';
  resumenEventos.textContent = total === 0 && eventosData.length > 0
    ? `Sin resultados para el filtro (de ${eventosData.length} evento(s)).`
    : `Total: ${total} evento(s)${sufijoFiltro} · Mostrando ${inicio + 1}–${fin} · Página ${eventosPaginaActual} de ${totalPaginas}.`;
  const paginaEventos = filtrados.slice(inicio, fin);
  for (const ev of paginaEventos) {
    const tr = document.createElement('tr');
    const tdFecha = document.createElement('td');
    tdFecha.textContent = formatearFecha(ev.creado_en);
    tdFecha.style.whiteSpace = 'nowrap';
    tdFecha.style.fontSize = '0.82rem';
    const tdTipo = document.createElement('td');
    const badge = document.createElement('span');
    badge.className = 'badge badge-encuentro-si';
    badge.style.fontSize = '0.75rem';
    badge.textContent = ETIQUETAS_EVENTO[ev.tipo] || ev.tipo;
    tdTipo.appendChild(badge);
    const tdDetalle = document.createElement('td');
    tdDetalle.textContent = ev.detalle || '';
    tdDetalle.style.whiteSpace = 'normal';
    tdDetalle.style.maxWidth = '420px';
    const tdUsuario = document.createElement('td');
    tdUsuario.textContent = ev.usuario || '—';
    tdUsuario.style.whiteSpace = 'nowrap';
    tr.append(tdFecha, tdTipo, tdDetalle, tdUsuario);
    cuerpo.appendChild(tr);
  }
  renderPaginacionEventos(total, totalPaginas);
}

function renderPaginacionEventos(total, totalPaginas) {
  const cont = el('paginacionEventos');
  if (!cont) return;
  cont.innerHTML = '';
  if (total <= EVENTOS_POR_PAGINA) {
    cont.hidden = true;
    return;
  }
  cont.hidden = false;

  const crearBoton = (texto, pagina, disabled = false, activo = false) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = activo ? 'boton boton-chico pag-btn activo' : 'boton boton-secundario boton-chico pag-btn';
    btn.textContent = texto;
    btn.disabled = disabled;
    if (!disabled && !activo) {
      btn.addEventListener('click', () => {
        eventosPaginaActual = pagina;
        renderPaginaEventos();
      });
    }
    return btn;
  };

  cont.appendChild(crearBoton('‹ Anterior', eventosPaginaActual - 1, eventosPaginaActual === 1));

  // ventana de páginas: mostrar hasta 5 números alrededor de la actual
  const ventana = 2;
  let inicioPag = Math.max(1, eventosPaginaActual - ventana);
  let finPag = Math.min(totalPaginas, eventosPaginaActual + ventana);
  if (eventosPaginaActual <= ventana) finPag = Math.min(totalPaginas, 1 + ventana * 2);
  if (eventosPaginaActual > totalPaginas - ventana) inicioPag = Math.max(1, totalPaginas - ventana * 2);

  if (inicioPag > 1) {
    cont.appendChild(crearBoton('1', 1));
    if (inicioPag > 2) {
      const sep = document.createElement('span');
      sep.textContent = '…';
      sep.className = 'pag-sep';
      cont.appendChild(sep);
    }
  }
  for (let p = inicioPag; p <= finPag; p++) {
    cont.appendChild(crearBoton(String(p), p, false, p === eventosPaginaActual));
  }
  if (finPag < totalPaginas) {
    if (finPag < totalPaginas - 1) {
      const sep = document.createElement('span');
      sep.textContent = '…';
      sep.className = 'pag-sep';
      cont.appendChild(sep);
    }
    cont.appendChild(crearBoton(String(totalPaginas), totalPaginas));
  }

  cont.appendChild(crearBoton('Siguiente ›', eventosPaginaActual + 1, eventosPaginaActual === totalPaginas));
}

el('filtroEventoTipo')?.addEventListener('change', () => {
  eventosPaginaActual = 1;
  renderPaginaEventos();
});
el('buscarEvento')?.addEventListener('input', () => {
  eventosPaginaActual = 1;
  renderPaginaEventos();
});

function abrirModalUsuario(usuario) {
  usuarioEditando = usuario || null;
  modalUsuarioTitulo.textContent = usuario ? 'Editar usuario' : 'Nuevo usuario';
  modalUsuarioUsername.value = usuario ? usuario.username : '';
  modalUsuarioUsername.disabled = !!usuario;
  modalUsuarioNombre.value = usuario ? usuario.nombre : '';
  modalUsuarioPassword.value = '';
  modalUsuarioRol.value = usuario ? usuario.rol : 'operador';
  modalUsuarioActivo.checked = usuario ? usuario.activo : true;
  el('permUsuarioInscripciones').checked = usuario ? usuario.perm_inscripciones : true;
  el('permUsuarioTalleres').checked = usuario ? usuario.perm_talleres : true;
  el('permUsuarioEncuentro').checked = usuario ? usuario.perm_encuentro : true;
  el('permUsuarioAcreditacion').checked = usuario ? usuario.perm_acreditacion : true;
  const pc = el('permUsuarioCertificados'); if (pc) pc.checked = usuario ? (usuario.perm_certificados ?? true) : true;
  modalUsuario.hidden = false;
  modalUsuario.setAttribute('aria-hidden', 'false');
}

function cerrarModalUsuario() {
  modalUsuario.hidden = true;
  modalUsuario.setAttribute('aria-hidden', 'true');
  usuarioEditando = null;
}

botonCancelarUsuario.addEventListener('click', cerrarModalUsuario);

botonGuardarUsuario.addEventListener('click', async () => {
  const esNuevo = !usuarioEditando;
  const payload = {
    username: modalUsuarioUsername.value.trim(),
    password: modalUsuarioPassword.value,
    nombre: modalUsuarioNombre.value.trim(),
    rol: modalUsuarioRol.value,
    activo: modalUsuarioActivo.checked,
    perm_inscripciones: el('permUsuarioInscripciones').checked,
    perm_talleres: el('permUsuarioTalleres').checked,
    perm_encuentro: el('permUsuarioEncuentro').checked,
    perm_acreditacion: el('permUsuarioAcreditacion').checked,
    perm_certificados: (el('permUsuarioCertificados')?.checked ?? true),
  };
  if (!esNuevo && !payload.username) delete payload.username;
  if (!esNuevo && !payload.password) delete payload.password;
  botonGuardarUsuario.disabled = true;
  const res = esNuevo
    ? await api('/api/admin/usuarios', { method: 'POST', body: JSON.stringify(payload) })
    : await api(`/api/admin/usuarios/${usuarioEditando.id}`, { method: 'PUT', body: JSON.stringify(payload) });
  if (!res.ok) {
    mostrarMensaje(mensajeUsuarios, res.data.error || 'No se pudo guardar el usuario.', 'error');
  } else {
    mostrarMensaje(mensajeUsuarios, esNuevo ? 'Usuario creado.' : 'Usuario actualizado.', 'ok');
    cerrarModalUsuario();
    await cargarDatos();
  }
  botonGuardarUsuario.disabled = false;
});

function renderUsuarios(usuarios) {
  const cuerpo = document.querySelector('#tablaUsuarios tbody');
  cuerpo.innerHTML = '';

  for (const u of usuarios) {
    const tr = document.createElement('tr');

    const tdUser = document.createElement('td');
    tdUser.textContent = u.username;

    const tdNombre = document.createElement('td');
    tdNombre.textContent = u.nombre || '—';

    const tdRol = document.createElement('td');
    tdRol.textContent = ETIQUETAS_ROL[u.rol] || u.rol;

    const tdEstado = document.createElement('td');
    tdEstado.textContent = u.activo ? 'Activo' : 'Inactivo';
    tdEstado.className = u.activo ? 'encuentro-si' : 'encuentro-no';

    const tdFecha = document.createElement('td');
    tdFecha.textContent = formatearFecha(u.creado_en);

    const tdAcciones = document.createElement('td');
    const contenedorAcciones = document.createElement('div');
    contenedorAcciones.className = 'acciones-fila';

    const esPropio = u.username === miSesion.usuario;

    const botonEditar = document.createElement('button');
    botonEditar.type = 'button';
    botonEditar.className = 'boton boton-chico';
    botonEditar.textContent = 'Editar';
    botonEditar.addEventListener('click', () => abrirModalUsuario(u));
    contenedorAcciones.appendChild(botonEditar);

    if (!esPropio) {
      const botonEliminar = document.createElement('button');
      botonEliminar.type = 'button';
      botonEliminar.className = 'boton boton-peligro boton-chico';
      botonEliminar.textContent = 'Eliminar';
      botonEliminar.addEventListener('click', async () => {
        if (!window.confirm(`¿Eliminar el usuario "${u.username}"?`)) return;
        botonEliminar.disabled = true;
        const res = await api(`/api/admin/usuarios/${u.id}`, { method: 'DELETE' });
        if (!res.ok) {
          mostrarMensaje(mensajeUsuarios, res.data.error || 'No se pudo eliminar.', 'error');
        } else {
          mostrarMensaje(mensajeUsuarios, 'Usuario eliminado.', 'ok');
          await cargarDatos();
        }
        botonEliminar.disabled = false;
      });
      contenedorAcciones.appendChild(botonEliminar);
    }

    tdAcciones.appendChild(contenedorAcciones);

    tr.append(tdUser, tdNombre, tdRol, tdEstado, tdFecha, tdAcciones);
    cuerpo.appendChild(tr);
  }
}

el('botonAgregarUsuario').addEventListener('click', () => abrirModalUsuario(null));

buscarDni.addEventListener('input', () => {
  const listadoActual = window.__inscripcionesActuales || [];
  renderInscripciones(listadoActual);
});

filtroPago.addEventListener('change', () => {
  const listadoActual = window.__inscripcionesActuales || [];
  renderInscripciones(listadoActual);
});

async function abrirModalQr(dni) {
  dniQrActual = dni;
  modalQr.hidden = false;
  modalQr.setAttribute('aria-hidden', 'false');
  qrImagen.src = `/api/admin/acreditacion/${encodeURIComponent(dni)}/png?t=${Date.now()}`;
  qrPdfLink.href = `/api/admin/acreditacion/${encodeURIComponent(dni)}/pdf`;
  if (qrPulseraPngLink) qrPulseraPngLink.href = `/api/admin/acreditacion/${encodeURIComponent(dni)}/pulsera/png`;
  if (qrPulseraPdfLink) qrPulseraPdfLink.href = `/api/admin/acreditacion/${encodeURIComponent(dni)}/pulsera/pdf`;
  qrInfo.textContent = `DNI ${dni} · Cargando acreditación…`;
  try {
    const res = await api(`/api/admin/acreditacion/${encodeURIComponent(dni)}`);
    if (!res.ok || !res.data.encontrado) {
      qrInfo.textContent = `DNI ${dni} · No se encontró acreditación.`;
      return;
    }
    const d = res.data.datos || {};
    const sesiones = (d.sesiones || []).map((s) => `${s.taller}`).join(' · ');
    qrInfo.textContent = `${d.apellido || ''} ${d.nombre || ''} · Código ${d.id}${sesiones ? ` · ${sesiones}` : ''}`;
  } catch (e) {
    qrInfo.textContent = `DNI ${dni} · No se pudo cargar la acreditación.`;
  }
}

function cerrarModalQr() {
  modalQr.hidden = true;
  modalQr.setAttribute('aria-hidden', 'true');
  qrImagen.src = '';
  qrPdfLink.href = '#';
  if (qrPulseraPngLink) qrPulseraPngLink.href = '#';
  if (qrPulseraPdfLink) qrPulseraPdfLink.href = '#';
  dniQrActual = null;
}

botonCerrarQr.addEventListener('click', cerrarModalQr);

botonReenviarQr.addEventListener('click', async () => {
  if (!dniQrActual) return;
  botonReenviarQr.disabled = true;
  const res = await api(`/api/admin/acreditacion/${encodeURIComponent(dniQrActual)}/reenviar`, { method: 'POST' });
  if (!res.ok) {
    mostrarMensaje(mensajePanel, res.data.error || 'No se pudo reenviar la acreditación.', 'error');
  } else {
    mostrarMensaje(mensajePanel, res.data.mensaje || 'Acreditación reenviada.', 'ok');
    await cargarDatos();
  }
  botonReenviarQr.disabled = false;
});

function renderAcreditaciones(datos) {
  const cuerpo = document.querySelector('#tablaAcreditacionesTalleres tbody');
  cuerpo.innerHTML = '';
  const total = Number(datos.total) || 0;
  const inscriptosUnicos = Number(datos.inscriptosUnicos) || 0;
  resumenAcreditaciones.textContent = `Total acreditados: ${total} de ${inscriptosUnicos} inscripto(s).`;

  let porTaller = datos.porTaller || [];
  // El servidor ya unifica talleres de 2 partes en una sola fila (por taller lógico)
  porTaller = [...porTaller].sort((a, b) => String(a.fecha||'').localeCompare(String(b.fecha||'')) || String(a.hora||'').localeCompare(String(b.hora||'')));

  if (porTaller.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 8;
    td.textContent = 'No hay talleres cargados.';
    td.style.color = 'var(--color-texto-suave)';
    tr.appendChild(td);
    cuerpo.appendChild(tr);
    return;
  }

  for (const t of porTaller) {
    const tr = document.createElement('tr');

    const tdTaller = document.createElement('td');
    tdTaller.textContent = t.taller;

    const tdFecha = document.createElement('td');
    tdFecha.textContent = formatearFecha(t.fecha);

    const tdHora = document.createElement('td');
    tdHora.textContent = t.hora || '—';

    const tdCupo = document.createElement('td');
    tdCupo.textContent = t.cupo != null ? t.cupo : '—';
    tdCupo.style.color = 'var(--color-texto-suave)';

    const cupoNum = Number(t.cupo) || 0;
    const inscriptosNum = Number(t.inscriptos) || 0;
    const sobreCupo = cupoNum > 0 && inscriptosNum > cupoNum;
    const libres = Math.max(0, cupoNum - inscriptosNum);
    const tdLibres = document.createElement('td');
    tdLibres.textContent = libres;
    tdLibres.style.fontWeight = libres === 0 ? 'bold' : '';
    tdLibres.className = libres === 0 ? 'cupo-lleno' : '';

    const tdInscriptos = document.createElement('td');
    tdInscriptos.textContent = t.inscriptos;
    if (sobreCupo) {
      tdInscriptos.className = 'sobre-cupo';
      tdInscriptos.title = `Excede el cupo en ${inscriptosNum - cupoNum} (cupo ${cupoNum})`;
      tr.classList.add('fila-sobre-cupo');
      tr.title = `${t.taller}: ${inscriptosNum} inscriptos superan el cupo de ${cupoNum}`;
    }

    const tdAcreditados = document.createElement('td');
    tdAcreditados.textContent = t.acreditados;
    tdAcreditados.style.fontWeight = 'bold';

    const tdPendientes = document.createElement('td');
    const pendientes = Math.max(0, inscriptosNum - Number(t.acreditados));
    tdPendientes.textContent = pendientes;
    tdPendientes.className = pendientes === 0 ? 'encuentro-si' : '';

    tr.append(tdTaller, tdFecha, tdHora, tdCupo, tdLibres, tdInscriptos, tdAcreditados, tdPendientes);
    cuerpo.appendChild(tr);
  }
}

async function cargarAcreditaciones(silencioso = false) {
  if (!silencioso) resumenAcreditaciones.textContent = 'Cargando…';
  const res = await api('/api/admin/acreditaciones/resumen');
  if (!res.ok) {
    if (!silencioso) resumenAcreditaciones.textContent = res.data.error || 'No se pudieron cargar las acreditaciones.';
    return;
  }
  renderAcreditaciones(res.data);
}

el('botonActualizarAcreditaciones').addEventListener('click', cargarAcreditaciones);

const ICONO_CATEGORIA_COMIDA = { desayuno: '☕', merienda: '🫖', otro: '🍽️' };

let _comidasInscriptosCache = [];

function renderTablaInscriptosConDieta() {
  // legacy table
  const cuerpo = document.querySelector('#tablaInscriptosConDieta tbody');
  if (cuerpo) {
    cuerpo.innerHTML = '';
    const filtroDieta = (el('filtroComidasDieta')?.value || '').trim();
    const q = (el('buscarComidasDietas')?.value || '').trim().toLowerCase();
    const visiblesTable = _comidasInscriptosCache.filter(p => {
      if (filtroDieta && p.alimentacion !== filtroDieta) return false;
      if (!q) return true;
      return String(p.dni||'').includes(q) || String(p.apellido||'').toLowerCase().includes(q) || String(p.nombre||'').toLowerCase().includes(q) || `${p.nombre||''} ${p.apellido||''}`.toLowerCase().includes(q);
    });
    if (visiblesTable.length === 0) {
      const tr = document.createElement('tr');
      const td = document.createElement('td');
      td.colSpan = 4;
      td.textContent = _comidasInscriptosCache.length === 0 ? 'Aún no hay inscriptos a talleres.' : 'Sin resultados para el filtro.';
      td.style.color = 'var(--color-texto-suave)';
      tr.appendChild(td);
      cuerpo.appendChild(tr);
    } else {
      for (const p of visiblesTable) {
        const tr = document.createElement('tr');
        const tdDni = document.createElement('td'); tdDni.className='celda-dni'; tdDni.textContent = p.dni;
        const tdNombre = document.createElement('td'); tdNombre.textContent = `${p.apellido}, ${p.nombre}`.replace(/^,\s*/,'') || '—';
        const tdAlim = document.createElement('td'); tdAlim.textContent = ETIQUETAS_ALIMENTACION[p.alimentacion] || p.alimentacion || '—';
        if (p.alimentacion !== 'sin_restriccion') tdAlim.classList.add('encuentro-si');
        const tdEmail = document.createElement('td'); tdEmail.textContent = p.email || '—'; tdEmail.style.fontSize='0.85rem';
        tr.append(tdDni, tdNombre, tdAlim, tdEmail);
        cuerpo.appendChild(tr);
      }
    }
  }
  // cards
  const cardsCont = el('cardsInscriptosConDieta');
  if (!cardsCont) return;
  cardsCont.innerHTML = '';
  const filtroDieta2 = (el('filtroComidasDieta')?.value || '').trim();
  const q2 = (el('buscarComidasDietas')?.value || '').trim().toLowerCase();
  const visibles = _comidasInscriptosCache.filter(p => {
    if (filtroDieta2 && p.alimentacion !== filtroDieta2) return false;
    if (!q2) return true;
    return String(p.dni||'').includes(q2) || String(p.apellido||'').toLowerCase().includes(q2) || String(p.nombre||'').toLowerCase().includes(q2) || `${p.nombre||''} ${p.apellido||''}`.toLowerCase().includes(q2);
  });
  if (visibles.length === 0) {
    const div = document.createElement('div');
    div.className = 'menu-empty';
    div.textContent = _comidasInscriptosCache.length === 0 ? 'Aún no hay inscriptos a talleres.' : 'Sin resultados para el filtro.';
    cardsCont.appendChild(div);
    return;
  }
  const badgeClass = { sin_restriccion:'badge-sin', vegano:'badge-vegano', sin_tacc:'badge-tacc', sin_lactosa:'badge-lactosa', otro:'badge-otro' };
  for (const p of visibles) {
    const card = document.createElement('div');
    card.className = 'menu-card';
    const header = document.createElement('div');
    header.className = 'menu-card-header';
    const titleWrap = document.createElement('div');
    const title = document.createElement('div');
    title.className = 'menu-card-title';
    title.textContent = `${p.apellido}, ${p.nombre}`.replace(/^,\s*/,'') || '—';
    const sub = document.createElement('div');
    sub.className = 'menu-card-subtitle';
    sub.textContent = `DNI ${p.dni} · ${p.email || 'sin email'}`;
    titleWrap.appendChild(title);
    titleWrap.appendChild(sub);
    const badge = document.createElement('span');
    badge.className = 'menu-card-badge ' + (badgeClass[p.alimentacion] || 'badge-sin');
    badge.textContent = ETIQUETAS_ALIMENTACION[p.alimentacion] || p.alimentacion || '—';
    header.appendChild(titleWrap);
    header.appendChild(badge);
    const footer = document.createElement('div');
    footer.className = 'menu-card-footer';
    footer.innerHTML = `<span>📧 ${escapeHtml(p.email || '—')}</span>`;
    card.appendChild(header);
    card.appendChild(footer);
    cardsCont.appendChild(card);
  }
}

function renderComidas(datos) {
  const totalInscriptos = Number(datos.totalInscriptos) || 0;
  const totalInscripcionesTalleres = Number(datos.totalInscripcionesTalleres) || 0;
  const totalAcreditados = Number(datos.total) || 0;
  const dietasInscriptos = datos.inscriptosPorDieta || {};
  // Resumen al estilo Inscripciones: Personas: 65 (253 inscripciones) · desglose por dieta
  const desglose = ['sin_restriccion','vegano','sin_tacc','sin_lactosa','otro'].map(k => `${ETIQUETAS_ALIMENTACION[k]}: ${Number(dietasInscriptos[k]||0)}`).join(' · ');
  resumenComidas.textContent = `Personas: ${totalInscriptos} · ${desglose} · Acreditados: ${totalAcreditados}. Hora del servidor: ${datos.horaServidor || '—'}`;
  const resumenInscriptos = el('resumenComidasInscriptos');
  if (resumenInscriptos) {
    resumenInscriptos.textContent = `Personas: ${totalInscriptos} · Vegano: ${Number(dietasInscriptos.vegano||0)} · Sin TACC: ${Number(dietasInscriptos.sin_tacc||0)} · Sin lactosa: ${Number(dietasInscriptos.sin_lactosa||0)} · Sin restricción: ${Number(dietasInscriptos.sin_restriccion||0)} · Otro: ${Number(dietasInscriptos.otro||0)}`;
  }

  // ── Inscriptos por dieta (global, DNI únicos) ──
  const cuerpoInscriptos = document.querySelector('#tablaInscriptosDieta tbody');
  if (cuerpoInscriptos) {
    cuerpoInscriptos.innerHTML = '';
    const ordenDietas = ['sin_restriccion', 'vegano', 'sin_tacc', 'sin_lactosa', 'otro'];
    const tr = document.createElement('tr');
    const tdTotal = document.createElement('td');
    tdTotal.textContent = totalInscriptos;
    tdTotal.style.fontWeight = 'bold';
    tr.appendChild(tdTotal);
    for (const clave of ordenDietas) {
      const td = document.createElement('td');
      const cantidad = Number(dietasInscriptos[clave] || 0);
      td.textContent = cantidad;
      if (cantidad > 0 && clave !== 'sin_restriccion') td.classList.add('encuentro-si');
      if (clave !== 'sin_restriccion' && cantidad > 0) td.style.fontWeight = 'bold';
      tr.appendChild(td);
    }
    cuerpoInscriptos.appendChild(tr);
    if (totalInscriptos === 0) {
      const tr2 = document.createElement('tr');
      const td = document.createElement('td');
      td.colSpan = 6;
      td.textContent = 'Aún no hay inscriptos a talleres.';
      td.style.color = 'var(--color-texto-suave)';
      td.style.fontSize = '0.85rem';
      tr2.appendChild(td);
      cuerpoInscriptos.appendChild(tr2);
    }
  }
  // cards resumen dieta
  const cardsDieta = el('cardsInscriptosDieta');
  if (cardsDieta) {
    cardsDieta.innerHTML = '';
    cardsDieta.className = 'menu-grid menu-grid--stats';
    const dietConfig = [
      { clave: 'total', label: 'Total inscriptos', valor: totalInscriptos, badge: 'badge-total', icon: '👥' },
      { clave: 'sin_restriccion', label: 'Sin restricción', valor: Number(dietasInscriptos.sin_restriccion||0), badge: 'badge-sin', icon: '🍽️' },
      { clave: 'vegano', label: 'Vegano', valor: Number(dietasInscriptos.vegano||0), badge: 'badge-vegano', icon: '🌱' },
      { clave: 'sin_tacc', label: 'Sin TACC', valor: Number(dietasInscriptos.sin_tacc||0), badge: 'badge-tacc', icon: '🌾' },
      { clave: 'sin_lactosa', label: 'Sin lactosa', valor: Number(dietasInscriptos.sin_lactosa||0), badge: 'badge-lactosa', icon: '🥛' },
      { clave: 'otro', label: 'Otro', valor: Number(dietasInscriptos.otro||0), badge: 'badge-otro', icon: '📝' },
    ];
    for (const d of dietConfig) {
      const card = document.createElement('div');
      card.className = 'menu-card menu-card--' + d.clave;
      const header = document.createElement('div');
      header.className = 'menu-card-header';
      const titleWrap = document.createElement('div');
      const title = document.createElement('div');
      title.className = 'menu-card-title';
      title.textContent = d.label;
      const sub = document.createElement('div');
      sub.className = 'menu-card-subtitle';
      sub.textContent = d.icon + ' ' + d.label;
      titleWrap.appendChild(title);
      const badge = document.createElement('span');
      badge.className = 'menu-card-badge ' + d.badge;
      badge.textContent = d.clave === 'total' ? 'TOTAL' : d.label.toUpperCase();
      header.appendChild(titleWrap);
      header.appendChild(badge);
      const value = document.createElement('div');
      value.className = 'menu-card-value';
      value.textContent = String(d.valor);
      if (d.valor > 0 && d.clave !== 'total' && d.clave !== 'sin_restriccion') value.style.color = 'var(--color-primario)';
      card.appendChild(header);
      card.appendChild(value);
      if (d.clave === 'total') {
        const meta = document.createElement('div');
        meta.className = 'menu-card-subtitle';
        // meta.textContent = `${totalInscripcionesTalleres} inscripciones en talleres`;
        card.appendChild(meta);
      }
      cardsDieta.appendChild(card);
    }
  }

  // ── Listado detallado de quién tiene restricción ──
  _comidasInscriptosCache = Array.isArray(datos.inscriptosConDieta) ? datos.inscriptosConDieta : [];
  renderTablaInscriptosConDieta();

  const cuerpoServicios = document.querySelector('#tablaComidasServicios tbody');
  if (cuerpoServicios) cuerpoServicios.innerHTML = '';
  const servicios = datos.servicios || [];
  if (cuerpoServicios && servicios.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 9;
    td.textContent = 'No hay bloques de desayuno/merienda en el programa.';
    td.style.color = 'var(--color-texto-suave)';
    tr.appendChild(td);
    cuerpoServicios.appendChild(tr);
  }
  if (cuerpoServicios) {
    for (const s of servicios) {
      const tr = document.createElement('tr');
      const icono = ICONO_CATEGORIA_COMIDA[s.categoria] || '';
      const tdTitulo = document.createElement('td');
      tdTitulo.textContent = `${icono} ${s.titulo}`;
      const tdDia = document.createElement('td');
      tdDia.textContent = formatearFecha(s.dia);
      const tdHorario = document.createElement('td');
      tdHorario.textContent = `${s.hora_inicio || ''} – ${s.hora_fin || ''}`;
      const tdTotal = document.createElement('td');
      tdTotal.textContent = s.asistentes;
      tdTotal.style.fontWeight = 'bold';
      const dietas = s.dietas || {};
      const celdasDietas = ['sin_restriccion', 'vegano', 'sin_tacc', 'sin_lactosa', 'otro'].map((clave) => {
        const td = document.createElement('td');
        const cantidad = Number(dietas[clave] || 0);
        td.textContent = cantidad;
        if (cantidad > 0 && clave !== 'sin_restriccion') td.classList.add('encuentro-si');
        return td;
      });
      tr.append(tdTitulo, tdDia, tdHorario, tdTotal, ...celdasDietas);
      cuerpoServicios.appendChild(tr);
    }
  }
  // cards servicios
  const cardsServicios = el('cardsComidasServicios');
  if (cardsServicios) {
    cardsServicios.innerHTML = '';
    if (servicios.length === 0) {
      const div = document.createElement('div');
      div.className = 'menu-empty';
      div.textContent = 'No hay bloques de desayuno/merienda en el programa.';
      cardsServicios.appendChild(div);
    } else {
      for (const s of servicios) {
        const icono = ICONO_CATEGORIA_COMIDA[s.categoria] || '🍽️';
        const card = document.createElement('div');
        card.className = 'menu-card';
        const header = document.createElement('div');
        header.className = 'menu-card-header';
        const titleWrap = document.createElement('div');
        const title = document.createElement('div');
        title.className = 'menu-card-title';
        title.textContent = `${icono} ${s.titulo}`;
        const sub = document.createElement('div');
        sub.className = 'menu-card-subtitle';
        sub.textContent = `${formatearFecha(s.dia)} · ${s.hora_inicio || ''} – ${s.hora_fin || ''}`;
        titleWrap.appendChild(title);
        titleWrap.appendChild(sub);
        const badge = document.createElement('span');
        badge.className = 'menu-card-badge badge-total';
        badge.textContent = `${s.asistentes} retiraron`;
        header.appendChild(titleWrap);
        header.appendChild(badge);
        const meta = document.createElement('div');
        meta.className = 'menu-card-meta';
        const dietas = s.dietas || {};
        for (const clave of ['sin_restriccion','vegano','sin_tacc','sin_lactosa','otro']) {
          const chip = document.createElement('span');
          const val = Number(dietas[clave]||0);
          chip.className = 'menu-chip' + (val>0 && clave!=='sin_restriccion' ? ' menu-chip--highlight' : '');
          chip.innerHTML = `<strong>${val}</strong> ${ETIQUETAS_ALIMENTACION[clave]}`;
          meta.appendChild(chip);
        }
        card.appendChild(header);
        card.appendChild(meta);
        cardsServicios.appendChild(card);
      }
    }
  }

  const cuerpoAsistentes = document.querySelector('#tablaComidasAsistentes tbody');
  if (cuerpoAsistentes) cuerpoAsistentes.innerHTML = '';
  const porAsistente = datos.porAsistente || [];
  if (cuerpoAsistentes && porAsistente.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 7;
    td.textContent = 'Todavía no hay escaneos registrados en desayunos o meriendas.';
    td.style.color = 'var(--color-texto-suave)';
    tr.appendChild(td);
    cuerpoAsistentes.appendChild(tr);
  }
  for (const p of porAsistente) {
    const tr = document.createElement('tr');

    const tdFecha = document.createElement('td');
    tdFecha.textContent = p.fechaAcreditacion || '—';
    if (!p.fechaAcreditacion) tdFecha.style.color = 'var(--color-texto-suave)';

    const tdDni = document.createElement('td');
    tdDni.className = 'celda-dni';
    tdDni.textContent = p.dni;

    const tdNombre = document.createElement('td');
    tdNombre.textContent = `${p.apellido}, ${p.nombre}`.replace(/^,\s*/, '');

    const tdAlimentacion = document.createElement('td');
    tdAlimentacion.textContent = ETIQUETAS_ALIMENTACION[p.alimentacion] || p.alimentacion || '—';

    const tdDesayunos = document.createElement('td');
    tdDesayunos.textContent = p.desayunos;

    const tdMeriendas = document.createElement('td');
    tdMeriendas.textContent = p.meriendas;

    const tdTotal = document.createElement('td');
    tdTotal.textContent = p.total;
    tdTotal.style.fontWeight = 'bold';

    tr.append(tdFecha, tdDni, tdNombre, tdAlimentacion, tdDesayunos, tdMeriendas, tdTotal);
    cuerpoAsistentes.appendChild(tr);
  }
  // cards asistentes
  const cardsAsistentes = el('cardsComidasAsistentes');
  if (cardsAsistentes) {
    cardsAsistentes.innerHTML = '';
    if (porAsistente.length === 0) {
      const div = document.createElement('div');
      div.className = 'menu-empty';
      div.textContent = 'Todavía no hay escaneos registrados en desayunos o meriendas.';
      cardsAsistentes.appendChild(div);
    } else {
      const badgeClass2 = { sin_restriccion:'badge-sin', vegano:'badge-vegano', sin_tacc:'badge-tacc', sin_lactosa:'badge-lactosa', otro:'badge-otro' };
      for (const p of porAsistente) {
        const card = document.createElement('div');
        card.className = 'menu-card';
        const header = document.createElement('div');
        header.className = 'menu-card-header';
        const titleWrap = document.createElement('div');
        const title = document.createElement('div');
        title.className = 'menu-card-title';
        title.textContent = `${p.apellido}, ${p.nombre}`.replace(/^,\s*/,'') || '—';
        const sub = document.createElement('div');
        sub.className = 'menu-card-subtitle';
        sub.textContent = `DNI ${p.dni} · ${p.fechaAcreditacion || 'sin fecha'}`;
        titleWrap.appendChild(title);
        titleWrap.appendChild(sub);
        const badge = document.createElement('span');
        badge.className = 'menu-card-badge ' + (badgeClass2[p.alimentacion] || 'badge-sin');
        badge.textContent = ETIQUETAS_ALIMENTACION[p.alimentacion] || p.alimentacion || '—';
        header.appendChild(titleWrap);
        header.appendChild(badge);
        const meta = document.createElement('div');
        meta.className = 'menu-card-meta';
        const chip1 = document.createElement('span'); chip1.className='menu-chip'; chip1.innerHTML = `☕ <strong>${p.desayunos}</strong> desayunos`;
        const chip2 = document.createElement('span'); chip2.className='menu-chip'; chip2.innerHTML = `🫖 <strong>${p.meriendas}</strong> meriendas`;
        const chip3 = document.createElement('span'); chip3.className='menu-chip menu-chip--highlight'; chip3.innerHTML = `Total <strong>${p.total}</strong>`;
        meta.append(chip1, chip2, chip3);
        card.append(header, meta);
        cardsAsistentes.appendChild(card);
      }
    }
  }
}

async function cargarComidas(silencioso = false) {
  if (!silencioso) resumenComidas.textContent = 'Cargando…';
  const res = await api('/api/admin/comidas/resumen');
  if (!res.ok) {
    if (!silencioso) resumenComidas.textContent = res.data.error || 'No se pudo cargar el recuento de comidas.';
    return;
  }
  renderComidas(res.data);
}

el('botonActualizarComidas').addEventListener('click', () => cargarComidas(false));
el('filtroComidasDieta')?.addEventListener('change', renderTablaInscriptosConDieta);
el('buscarComidasDietas')?.addEventListener('input', renderTablaInscriptosConDieta);

/* ── Módulo Asistencias (web): marcar/anular ingreso-egreso y menú ── */
let asistenciaActual = null;
let planillaTalleres = [];
let planillaActual = null;
let planillaCargada = false;

function initVistaAsistencias() {
  const input = el('buscarAsistenciaDni');
  if (input && !input.dataset.listo) {
    input.dataset.listo = '1';
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') buscarAsistencia(); });
  }
  const subTabs = el('subTabsAsistencias');
  if (subTabs && !subTabs.dataset.listo) {
    subTabs.dataset.listo = '1';
    for (const btn of subTabs.querySelectorAll('.sub-tab')) {
      btn.addEventListener('click', () => activarSubTabAsistencias(btn.dataset.sub));
    }
  }
  const sel = el('planillaTallerSelect');
  if (sel && !sel.dataset.listo) {
    sel.dataset.listo = '1';
    sel.addEventListener('change', cargarPlanillaAsistencia);
    el('botonRecargarPlanilla')?.addEventListener('click', async () => {
      await cargarPlanillaTalleres();
      await cargarPlanillaAsistencia();
    });
    el('botonImprimirPlanilla')?.addEventListener('click', () => window.print());
  }
  mostrarMensaje(el('mensajeAsistencias'), '', '');
  if (!planillaCargada && el('asistenciasSubPlanilla') && !el('asistenciasSubPlanilla').hidden) initPlanillaAsistencia();
  else if (el('asistenciasSubDni') && !el('asistenciasSubDni').hidden && input) input.focus();
}

function activarSubTabAsistencias(sub) {
  const subTabs = el('subTabsAsistencias');
  if (subTabs) for (const b of subTabs.querySelectorAll('.sub-tab')) b.classList.toggle('activo', b.dataset.sub === sub);
  el('asistenciasSubPlanilla').hidden = sub !== 'planilla';
  el('asistenciasSubResumen').hidden = sub !== 'resumen';
  el('asistenciasSubDni').hidden = sub !== 'dni';
  if (sub === 'planilla' && !planillaCargada) initPlanillaAsistencia();
  if (sub === 'resumen') cargarResumenAsistenciasTalleres();
  if (sub === 'dni') el('buscarAsistenciaDni')?.focus();
}

/* ── Resumen por taller: cuáles tienen asistencias y conteos ── */
async function cargarResumenAsistenciasTalleres() {
  const cont = el('resumenAsistenciasContenido');
  if (!cont) return;
  cont.innerHTML = '<p class="ayuda">Cargando resumen…</p>';
  const r = await api('/api/admin/asistencias/resumen-talleres');
  if (!r.ok) {
    cont.innerHTML = '';
    mostrarMensaje(el('mensajeAsistencias'), r.data.error || 'No se pudo cargar el resumen.', 'error');
    return;
  }
  renderResumenAsistenciasTalleres(r.data || {});
}

function renderResumenAsistenciasTalleres(data) {
  const cont = el('resumenAsistenciasContenido');
  cont.innerHTML = '';
  const talleres = Array.isArray(data.talleres) ? data.talleres : [];
  const tot = data.totales || {};
  const linea = document.createElement('p');
  linea.className = 'ayuda';
  linea.style.marginBottom = '0.6rem';
  linea.textContent = `Talleres: ${tot.talleres ?? talleres.length} · Con asistencias: ${tot.con_asistencias ?? 0} · Sin asistencias: ${tot.sin_asistencias ?? 0} · Total ingresos marcados: ${tot.ingresos ?? 0}`;
  cont.appendChild(linea);
  if (!talleres.length) {
    const vacio = document.createElement('p');
    vacio.className = 'ayuda';
    vacio.textContent = 'No hay talleres cargados.';
    cont.appendChild(vacio);
    return;
  }
  const wrap = document.createElement('div');
  wrap.className = 'tabla-envoltura';
  const tabla = document.createElement('table');
  tabla.id = 'tablaResumenAsistencias';
  tabla.innerHTML = '<thead><tr><th style="width:2.6rem;">N°</th><th>Taller</th><th style="text-align:center;">Inscriptos</th><th style="text-align:center;">Ingresos</th><th style="text-align:center;">Egresos</th><th>Estado</th><th></th></tr></thead>';
  const tbody = document.createElement('tbody');
  talleres.forEach((t, i) => {
    const fila = document.createElement('tr');
    const tdN = document.createElement('td');
    tdN.textContent = i + 1;
    fila.appendChild(tdN);
    const tdT = document.createElement('td');
    const nom = document.createElement('div');
    nom.textContent = t.nombre || '(sin nombre)';
    nom.style.fontWeight = '600';
    tdT.appendChild(nom);
    const meta = document.createElement('div');
    meta.className = 'ayuda';
    meta.style.fontSize = '0.75rem';
    meta.textContent = [t.fecha ? formatearFecha(t.fecha) : '', t.hora, t.lugar].filter(Boolean).join(' · ');
    tdT.appendChild(meta);
    fila.appendChild(tdT);
    const celdas = [
      [t.inscriptos, t.inscriptos === 0],
      [t.ingresos, t.ingresos === 0],
      [t.egresos, 0],
    ];
    for (const [valor, sinDato] of celdas) {
      const td = document.createElement('td');
      td.style.textAlign = 'center';
      td.textContent = valor;
      if (sinDato) { td.style.color = 'var(--color-texto-suave)'; td.style.fontWeight = '600'; }
      fila.appendChild(td);
    }
    const tdEstado = document.createElement('td');
    const badge = document.createElement('span');
    badge.className = t.tiene_asistencias ? 'badge badge-pago pago_completo' : 'badge badge-pago no_pagado';
    badge.textContent = t.tiene_asistencias ? 'Con asistencias' : 'Sin asistencias';
    tdEstado.appendChild(badge);
    fila.appendChild(tdEstado);
    const tdAccion = document.createElement('td');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'boton boton-secundario boton-chico';
    btn.textContent = 'Ver planilla';
    btn.addEventListener('click', () => abrirPlanillaDeTaller(t.id));
    tdAccion.appendChild(btn);
    fila.appendChild(tdAccion);
    tbody.appendChild(fila);
  });
  tabla.appendChild(tbody);
  wrap.appendChild(tabla);
  cont.appendChild(wrap);
}

async function abrirPlanillaDeTaller(tallerId) {
  const subTabs = el('subTabsAsistencias');
  if (subTabs) for (const b of subTabs.querySelectorAll('.sub-tab')) b.classList.toggle('activo', b.dataset.sub === 'planilla');
  el('asistenciasSubPlanilla').hidden = false;
  el('asistenciasSubResumen').hidden = true;
  el('asistenciasSubDni').hidden = true;
  if (!planillaCargada) await initPlanillaAsistencia();
  const sel = el('planillaTallerSelect');
  if (!sel) return;
  // El selector usa ids lógicos: si llega una 2° parte (pareja_id), mapearla a su principal
  const logico = planillaTalleres.find((t) => String(t.id) === String(tallerId)
    || (Array.isArray(t.sesiones) && t.sesiones.some((s) => String(s.taller_id) === String(tallerId))));
  sel.value = String(logico ? logico.id : tallerId);
  await cargarPlanillaAsistencia();
}

/* ── Planilla por taller: checkboxes de ingreso/egreso por inscripto ── */
async function initPlanillaAsistencia() {
  await cargarPlanillaTalleres();
  planillaCargada = true;
  const sel = el('planillaTallerSelect');
  if (sel && sel.value) await cargarPlanillaAsistencia();
}

async function cargarPlanillaTalleres() {
  const r = await api('/api/admin/asistencias/planilla/talleres');
  if (!r.ok) {
    mostrarMensaje(el('mensajeAsistencias'), r.data.error || 'No se pudieron cargar los talleres.', 'error');
    return;
  }
  planillaTalleres = Array.isArray(r.data) ? r.data : [];
  const sel = el('planillaTallerSelect');
  if (!sel) return;
  const prev = sel.value;
  sel.innerHTML = '';
  const ph = document.createElement('option');
  ph.value = '';
  ph.textContent = planillaTalleres.length ? 'Elegí un taller…' : 'No hay talleres cargados';
  sel.appendChild(ph);
  for (const t of planillaTalleres) {
    const o = document.createElement('option');
    o.value = t.id;
    const sesiones = Array.isArray(t.sesiones) && t.sesiones.length ? t.sesiones : [{ fecha: t.fecha || '', hora: t.hora || '' }];
    const meta = sesiones.map((s) => [s.fecha ? formatearFecha(s.fecha) : '', s.hora].filter(Boolean).join(' ')).join(' + ');
    const dosDias = t.dos_dias || sesiones.length > 1 ? ' (2 días)' : '';
    o.textContent = [t.nombre + dosDias, meta, typeof t.inscriptos === 'number' ? `(${t.inscriptos} inscriptos)` : ''].filter(Boolean).join(' · ');
    sel.appendChild(o);
  }
  if (prev && planillaTalleres.some((t) => String(t.id) === prev)) sel.value = prev;
}

async function cargarPlanillaAsistencia() {
  const sel = el('planillaTallerSelect');
  const cont = el('planillaContenido');
  const resumen = el('planillaResumen');
  const tallerId = Number(sel && sel.value);
  if (resumen) resumen.textContent = '';
  if (!cont) return;
  if (!tallerId) {
    planillaActual = null;
    cont.innerHTML = '<p class="ayuda">Elegí un taller para ver la planilla de inscriptos.</p>';
    return;
  }
  cont.innerHTML = '<p class="ayuda">Cargando planilla…</p>';
  const r = await api(`/api/admin/asistencias/planilla?taller_id=${tallerId}`);
  if (!r.ok) {
    cont.innerHTML = '';
    planillaActual = null;
    mostrarMensaje(el('mensajeAsistencias'), r.data.error || 'No se pudo cargar la planilla.', 'error');
    return;
  }
  planillaActual = r.data;
  renderPlanillaAsistencia();
}

function nombreCompletoParticipante(p) {
  const completo = `${p.apellido || ''}${p.apellido && p.nombre ? ', ' : ''}${p.nombre || ''}`.trim();
  return completo || (p.no_inscripto ? `DNI ${p.dni} — sin inscripción` : '(sin datos)');
}

function actualizarResumenPlanilla() {
  const resumen = el('planillaResumen');
  if (!resumen) return;
  const est = planillaActual;
  if (!est || !Array.isArray(est.participantes)) { resumen.textContent = ''; return; }
  const sesiones = Array.isArray(est.sesiones) && est.sesiones.length ? est.sesiones : [];
  const partes = [`Inscriptos: ${est.participantes.length}`];
  const contar = (sid) => ({
    ing: est.participantes.filter((p) => p.marcas && p.marcas[sid] && p.marcas[sid].ingreso).length,
    egr: est.participantes.filter((p) => p.marcas && p.marcas[sid] && p.marcas[sid].egreso).length,
  });
  if (sesiones.length > 1) {
    sesiones.forEach((s, i) => {
      const c = contar(s.taller_id);
      const fecha = s.fecha ? formatearFecha(s.fecha) : '';
      partes.push(`Día ${i + 1}${fecha ? ` (${fecha})` : ''}: ${c.ing} ing / ${c.egr} egr`);
    });
  } else {
    const sid = sesiones.length ? sesiones[0].taller_id : undefined;
    const c = sid !== undefined ? contar(sid) : {
      ing: est.participantes.filter((p) => p.ingreso).length,
      egr: est.participantes.filter((p) => p.egreso).length,
    };
    partes.push(`Ingresos: ${c.ing} · Egresos: ${c.egr}`);
  }
  resumen.textContent = partes.join(' · ');
}

function renderPlanillaAsistencia() {
  const cont = el('planillaContenido');
  cont.innerHTML = '';
  const est = planillaActual;
  if (!est) return;
  const t = est.taller || {};
  const sesiones = Array.isArray(est.sesiones) && est.sesiones.length ? est.sesiones : [{ taller_id: t.id, fecha: t.fecha || '', hora: t.hora || '' }];
  const cab = document.createElement('div');
  cab.className = 'tarjeta';
  cab.style.marginBottom = '0.8rem';
  const tit = document.createElement('strong');
  tit.textContent = (t.nombre || 'Taller') + (sesiones.length > 1 ? ' (2 días — planilla unificada)' : '');
  cab.appendChild(tit);
  const sub = document.createElement('div');
  sub.className = 'ayuda';
  const fechas = sesiones.map((s, i) => {
    const partes = [s.fecha ? formatearFecha(s.fecha) : '', s.hora].filter(Boolean).join(' ');
    return sesiones.length > 1 ? `Día ${i + 1}: ${partes}` : partes;
  });
  sub.textContent = [...fechas, t.lugar, t.disertante ? `Dis. ${t.disertante}` : ''].filter(Boolean).join(' · ');
  cab.appendChild(sub);
  cont.appendChild(cab);
  actualizarResumenPlanilla();
  if (!est.participantes.length) {
    const vacio = document.createElement('p');
    vacio.className = 'ayuda';
    vacio.textContent = 'Este taller no tiene inscriptos.';
    cont.appendChild(vacio);
    return;
  }
  const wrap = document.createElement('div');
  wrap.className = 'tabla-envoltura';
  const tabla = document.createElement('table');
  tabla.id = 'tablaPlanillaAsistencia';
  const thead = document.createElement('thead');
  const celdasFila2 = sesiones.map((s, i) => {
    const etiqueta = sesiones.length > 1
      ? `Día ${i + 1}${s.fecha ? ` · ${formatearFecha(s.fecha)}` : ''}${s.hora ? ` ${s.hora}` : ''}`
      : s.fecha || s.hora ? [s.fecha ? formatearFecha(s.fecha) : '', s.hora].filter(Boolean).join(' ') : '';
    return { s, etiqueta };
  });
  if (sesiones.length > 1) {
    const tr1 = document.createElement('tr');
    const fijas = [['N°', 'width:2.6rem;'], ['Apellido y nombre', ''], ['DNI', '']];
    for (const [texto, estilo] of fijas) {
      const th = document.createElement('th');
      th.rowSpan = 2;
      th.style.verticalAlign = 'bottom';
      if (estilo) th.style.width = estilo.replace(';', '');
      th.textContent = texto;
      tr1.appendChild(th);
    }
    for (const c of celdasFila2) {
      const th = document.createElement('th');
      th.colSpan = 2;
      th.style.textAlign = 'center';
      th.textContent = c.etiqueta;
      tr1.appendChild(th);
    }
    const thFirma = document.createElement('th');
    thFirma.className = 'col-firma';
    thFirma.rowSpan = 2;
    thFirma.textContent = 'Firma';
    tr1.appendChild(thFirma);
    const tr2 = document.createElement('tr');
    for (let i = 0; i < sesiones.length; i++) {
      for (const texto of ['Ingreso', 'Egreso']) {
        const th = document.createElement('th');
        th.style.textAlign = 'center';
        th.style.width = '5.2rem';
        th.textContent = texto;
        tr2.appendChild(th);
      }
    }
    thead.appendChild(tr1);
    thead.appendChild(tr2);
  } else {
    thead.innerHTML = '<tr><th style="width:2.6rem;">N°</th><th>Apellido y nombre</th><th>DNI</th><th style="width:5.2rem;text-align:center;">Ingreso</th><th style="width:5.2rem;text-align:center;">Egreso</th><th class="col-firma">Firma</th></tr>';
  }
  tabla.appendChild(thead);
  const tbody = document.createElement('tbody');
  for (const p of est.participantes) {
    const fila = document.createElement('tr');
    if (p.no_inscripto) fila.title = 'DNI con marca de asistencia sin inscripción en este taller';
    const tdN = document.createElement('td');
    tdN.textContent = p.n;
    fila.appendChild(tdN);
    const tdNom = document.createElement('td');
    tdNom.textContent = nombreCompletoParticipante(p);
    fila.appendChild(tdNom);
    const tdDni = document.createElement('td');
    tdDni.textContent = p.dni;
    fila.appendChild(tdDni);
    for (const { s } of celdasFila2) {
      fila.appendChild(celdaCheckPlanilla(p, s, 'ingreso'));
      fila.appendChild(celdaCheckPlanilla(p, s, 'egreso'));
    }
    const tdFirma = document.createElement('td');
    tdFirma.className = 'col-firma';
    fila.appendChild(tdFirma);
    tbody.appendChild(fila);
  }
  tabla.appendChild(tbody);
  wrap.appendChild(tabla);
  cont.appendChild(wrap);
}

function celdaCheckPlanilla(p, sesion, tipo) {
  const td = document.createElement('td');
  td.style.textAlign = 'center';
  const input = document.createElement('input');
  input.type = 'checkbox';
  input.className = 'check-asistencia';
  const marca = p.marcas && p.marcas[sesion.taller_id] ? p.marcas[sesion.taller_id][tipo] : null;
  input.setAttribute('aria-label', `${tipo} DNI ${p.dni}${sesion.fecha ? ` ${sesion.fecha}` : ''}`);
  input.checked = Boolean(marca);
  if (marca) {
    const partes = [marca.usuario ? `por ${marca.usuario}` : '', marca.registrado_en ? formatearFecha(marca.registrado_en) : ''].filter(Boolean);
    if (partes.length) input.title = partes.join(' · ');
  }
  input.addEventListener('change', () => alternarMarcaPlanilla(p, sesion, tipo, input));
  td.appendChild(input);
  return td;
}

async function alternarMarcaPlanilla(p, sesion, tipo, input) {
  const marcado = input.checked;
  const tallerId = sesion.taller_id;
  const donde = sesion.fecha ? ` (${formatearFecha(sesion.fecha)})` : '';
  input.disabled = true;
  let r;
  if (marcado) {
    r = await api('/api/admin/asistencias/taller', { method: 'POST', body: JSON.stringify({ dni: p.dni, taller_id: tallerId, tipo }) });
  } else {
    if (!window.confirm(`¿Anular el ${tipo} de DNI ${p.dni}${donde}? Queda registrado en eventos.`)) {
      input.checked = true;
      input.disabled = false;
      return;
    }
    r = await api(`/api/admin/asistencias/taller?dni=${encodeURIComponent(p.dni)}&taller_id=${tallerId}&tipo=${tipo}`, { method: 'DELETE' });
  }
  input.disabled = false;
  if (!r.ok) {
    input.checked = !marcado;
    mostrarMensaje(el('mensajeAsistencias'), r.data.error || 'No se pudo actualizar la asistencia.', 'error');
    return;
  }
  if (!p.marcas) p.marcas = {};
  if (marcado) {
    p.marcas[tallerId] = p.marcas[tallerId] || { ingreso: null, egreso: null };
    p.marcas[tallerId][tipo] = { registrado_en: new Date().toISOString(), usuario: '' };
  } else if (p.marcas[tallerId]) {
    p.marcas[tallerId][tipo] = null;
  }
  input.title = '';
  actualizarResumenPlanilla();
  mostrarMensaje(el('mensajeAsistencias'), `${tipo === 'ingreso' ? 'Ingreso' : 'Egreso'} ${marcado ? 'registrado' : 'anulado'} ✓${donde}`, 'ok');
}

async function buscarAsistencia() {
  const q = el('buscarAsistenciaDni').value.trim();
  const cand = el('candidatosAsistencia');
  mostrarMensaje(el('mensajeAsistencias'), '', '');
  if (cand) cand.innerHTML = '';
  if (!q) {
    mostrarMensaje(el('mensajeAsistencias'), 'Ingresá un DNI o un nombre para buscar.', 'error');
    return;
  }
  const dig = q.replace(/\D/g, '');
  if (/^\d{7,8}$/.test(dig) && dig === q) {
    await cargarEstadoAsistencia(dig);
    return;
  }
  const r = await api(`/api/admin/asistencias/buscar?q=${encodeURIComponent(q)}`);
  if (!r.ok) {
    mostrarMensaje(el('mensajeAsistencias'), r.data.error || 'No se pudo buscar.', 'error');
    return;
  }
  const lista = r.data || [];
  if (!lista.length) {
    mostrarMensaje(el('mensajeAsistencias'), 'Sin resultados para esa búsqueda.', 'error');
    return;
  }
  if (lista.length === 1) {
    el('buscarAsistenciaDni').value = lista[0].dni;
    await cargarEstadoAsistencia(lista[0].dni);
    return;
  }
  for (const c of lista) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'boton boton-secundario boton-chico';
    b.textContent = `${c.dni} — ${c.apellido}, ${c.nombre}`.replace(/^ — /, '');
    b.addEventListener('click', () => {
      el('buscarAsistenciaDni').value = c.dni;
      if (cand) cand.innerHTML = '';
      cargarEstadoAsistencia(c.dni);
    });
    cand.appendChild(b);
  }
}

async function cargarEstadoAsistencia(dni) {
  const cont = el('tarjetaAsistencia');
  cont.innerHTML = '<p class="ayuda">Cargando…</p>';
  const r = await api(`/api/admin/asistencias/estado?dni=${encodeURIComponent(dni)}`);
  if (!r.ok) {
    cont.innerHTML = '';
    asistenciaActual = null;
    mostrarMensaje(el('mensajeAsistencias'), r.data.error || 'No se pudo cargar el estado.', 'error');
    return;
  }
  if (!r.data || !r.data.encontrado) {
    cont.innerHTML = '';
    asistenciaActual = null;
    mostrarMensaje(el('mensajeAsistencias'), `No se encontró a nadie con DNI ${dni}.`, 'error');
    return;
  }
  asistenciaActual = r.data;
  renderTarjetaAsistencia();
}

function bloqueMarcaAsistencia(titulo, marca, onMarcar, textoMarcar, textoAnular) {
  const wrap = document.createElement('div');
  wrap.style.display = 'flex';
  wrap.style.alignItems = 'center';
  wrap.style.gap = '8px';
  wrap.style.flexWrap = 'wrap';
  const lab = document.createElement('strong');
  lab.textContent = titulo + ': ';
  lab.style.minWidth = '70px';
  wrap.appendChild(lab);
  if (marca) {
    const ok = document.createElement('span');
    ok.className = 'badge badge-pago pago_completo';
    ok.textContent = `✓ ${formatearFecha(marca.registrado_en || marca.creado_en)}`;
    ok.title = marca.usuario ? `Marcado por ${marca.usuario}` : 'Registrado';
    wrap.appendChild(ok);
    if (marca.usuario) {
      const quien = document.createElement('span');
      quien.className = 'ayuda';
      quien.style.fontSize = '0.75rem';
      quien.textContent = `por ${marca.usuario}`;
      wrap.appendChild(quien);
    }
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'boton boton-peligro boton-chico';
    btn.textContent = textoAnular;
    btn.addEventListener('click', onMarcar.anular);
    wrap.appendChild(btn);
  } else {
    const no = document.createElement('span');
    no.className = 'badge badge-pago no_pagado';
    no.textContent = 'Pendiente';
    wrap.appendChild(no);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'boton boton-chico';
    btn.textContent = textoMarcar;
    btn.addEventListener('click', onMarcar.marcar);
    wrap.appendChild(btn);
  }
  return wrap;
}

function renderTarjetaAsistencia() {
  const cont = el('tarjetaAsistencia');
  cont.innerHTML = '';
  const est = asistenciaActual;
  if (!est) return;
  const p = est.persona;
  const tarjeta = document.createElement('div');
  tarjeta.className = 'tarjeta';
  tarjeta.style.marginBottom = '1rem';
  const h = document.createElement('h4');
  h.style.margin = '0 0 4px 0';
  h.textContent = `${p.apellido}, ${p.nombre}`.replace(/^,\s*/, '') || '—';
  const sub = document.createElement('div');
  sub.className = 'ayuda';
  sub.textContent = `DNI ${p.dni}${est.acreditado ? ' · Acreditado' : ' · Sin acreditar'}`;
  const badge = document.createElement('span');
  badge.className = 'badge badge-sin';
  badge.style.marginLeft = '8px';
  badge.textContent = ETIQUETAS_ALIMENTACION[p.alimentacion] || p.alimentacion || '—';
  sub.appendChild(badge);
  tarjeta.appendChild(h);
  tarjeta.appendChild(sub);
  cont.appendChild(tarjeta);

  const hT = document.createElement('h4');
  hT.textContent = 'Talleres (ingreso / egreso)';
  cont.appendChild(hT);
  if (!est.talleres.length) {
    const vacio = document.createElement('p');
    vacio.className = 'ayuda';
    vacio.textContent = 'Sin talleres inscriptos.';
    cont.appendChild(vacio);
  }
  for (const t of est.talleres) {
    const fila = document.createElement('div');
    fila.className = 'tarjeta';
    fila.style.marginBottom = '0.6rem';
    const tit = document.createElement('div');
    tit.innerHTML = `<strong>${escapeHtml(t.taller)}</strong> <span class="ayuda">${escapeHtml([t.fecha, t.hora].filter(Boolean).join(' · '))}</span>`;
    tit.style.marginBottom = '6px';
    fila.appendChild(tit);
    fila.appendChild(bloqueMarcaAsistencia('Ingreso', t.ingreso, {
      marcar: () => marcarTaller(p.dni, t.taller_id, 'ingreso'),
      anular: () => anularTaller(p.dni, t.taller_id, 'ingreso', t.taller),
    }, 'Marcar ingreso', 'Anular ingreso'));
    fila.appendChild(document.createElement('div')).style.height = '6px';
    fila.appendChild(bloqueMarcaAsistencia('Egreso', t.egreso, {
      marcar: () => marcarTaller(p.dni, t.taller_id, 'egreso'),
      anular: () => anularTaller(p.dni, t.taller_id, 'egreso', t.taller),
    }, 'Marcar egreso', 'Anular egreso'));
    cont.appendChild(fila);
  }

  const hM = document.createElement('h4');
  hM.textContent = 'Menús';
  cont.appendChild(hM);
  if (!est.servicios.length) {
    const vacio = document.createElement('p');
    vacio.className = 'ayuda';
    vacio.textContent = 'No hay servicios de comida cargados en el programa.';
    cont.appendChild(vacio);
  }
  for (const s of est.servicios) {
    const fila = document.createElement('div');
    fila.className = 'tarjeta';
    fila.style.marginBottom = '0.6rem';
    const tit = document.createElement('div');
    tit.style.marginBottom = '6px';
    tit.innerHTML = `<strong>${escapeHtml(s.titulo)}</strong> <span class="ayuda">${escapeHtml([s.dia, s.hora_inicio && s.hora_fin ? `${s.hora_inicio}–${s.hora_fin}` : ''].filter(Boolean).join(' · '))}</span>`;
    if (s.activo && !s.retirado) {
      const b = document.createElement('span');
      b.className = 'badge badge-pago pago_completo';
      b.style.marginLeft = '8px';
      b.textContent = 'ACTIVO AHORA';
      tit.appendChild(b);
    }
    fila.appendChild(tit);
    fila.appendChild(bloqueMarcaAsistencia('Retiro', s.retirado, {
      marcar: () => entregarMenu(p.dni, s.bloque_id, s.titulo, s.activo),
      anular: () => anularMenu(p.dni, s.bloque_id, s.titulo),
    }, 'Entregar', 'Anular entrega'));
    cont.appendChild(fila);
  }
}

async function marcarTaller(dni, taller_id, tipo) {
  const r = await api('/api/admin/asistencias/taller', { method: 'POST', body: JSON.stringify({ dni, taller_id, tipo }) });
  if (!r.ok) {
    mostrarMensaje(el('mensajeAsistencias'), r.data.error || 'No se pudo registrar.', 'error');
    return;
  }
  await cargarEstadoAsistencia(dni);
  mostrarMensaje(el('mensajeAsistencias'), `${tipo === 'ingreso' ? 'Ingreso' : 'Egreso'} registrado ✓`, 'ok');
}

async function anularTaller(dni, taller_id, tipo, tallerNombre) {
  if (!window.confirm(`¿Anular el ${tipo} de DNI ${dni} en "${tallerNombre || taller_id}"? Queda registrado en eventos.`)) return;
  const r = await api(`/api/admin/asistencias/taller?dni=${encodeURIComponent(dni)}&taller_id=${taller_id}&tipo=${tipo}`, { method: 'DELETE' });
  if (!r.ok) {
    mostrarMensaje(el('mensajeAsistencias'), r.data.error || 'No se pudo anular.', 'error');
    return;
  }
  await cargarEstadoAsistencia(dni);
  mostrarMensaje(el('mensajeAsistencias'), 'Registro anulado.', 'ok');
}

async function entregarMenu(dni, bloque_id, titulo, activo) {
  if (!activo && !window.confirm(`"${titulo}" no está activo ahora (fuera de horario). ¿Entregar igual?`)) return;
  const r = await api('/api/admin/asistencias/menu', { method: 'POST', body: JSON.stringify({ dni, bloque_id }) });
  if (!r.ok) {
    mostrarMensaje(el('mensajeAsistencias'), r.data.error || 'No se pudo entregar.', 'error');
    return;
  }
  await cargarEstadoAsistencia(dni);
  mostrarMensaje(el('mensajeAsistencias'), r.data && r.data.fueraHorario ? 'Menú entregado ✓ (fuera de horario)' : 'Menú entregado ✓', 'ok');
}

async function anularMenu(dni, bloque_id, titulo) {
  if (!window.confirm(`¿Anular la entrega de "${titulo}" a DNI ${dni}? Queda registrado en eventos.`)) return;
  const r = await api(`/api/admin/asistencias/menu?dni=${encodeURIComponent(dni)}&bloque_id=${bloque_id}`, { method: 'DELETE' });
  if (!r.ok) {
    mostrarMensaje(el('mensajeAsistencias'), r.data.error || 'No se pudo anular.', 'error');
    return;
  }
  await cargarEstadoAsistencia(dni);
  mostrarMensaje(el('mensajeAsistencias'), 'Entrega anulada.', 'ok');
}

el('botonBuscarAsistencia')?.addEventListener('click', buscarAsistencia);

async function cargarDatos() {
  mostrarMensaje(mensajePanel, '', '');
  const esAdmin = miSesion && miSesion.rol === 'admin';
  const peticiones = [
    api('/api/admin/talleres'),
    api('/api/admin/inscripciones'),
    api('/api/admin/encuentro'),
  ];
  if (esAdmin) peticiones.push(api('/api/admin/eventos'), api('/api/admin/usuarios'), api('/api/admin/config'));
  const respuestas = await Promise.all(peticiones);
  const [talleres, inscripciones, encuentro] = respuestas;

  if (!talleres.ok) {
    mostrarLogin();
    return;
  }
  talleresActuales = talleres.data;
  poblarFiltroAsistenteTaller();
  window.__inscripcionesActuales = inscripciones.data;
  renderInscripciones(inscripciones.data);
  // Si ya hay asistentes cargados, re-renderizar con el filtro actualizado
  if (asistentesData.length) renderAsistentes(asistentesData);
  encuentroPersonas = Array.isArray(encuentro.data?.personas) ? encuentro.data.personas : [];
  const inscriptosUnicos = new Set((inscripciones.data || []).map((x) => String(x.dni))).size;
  resumenEncuentro.textContent = `Encuentro (listado importado): ${encuentro.data.total ?? encuentroPersonas.length} · Inscriptos a talleres: ${inscriptosUnicos}.`;
  if (subTabInscripcionActiva() === 'encuentro') renderEncuentroPersonas(encuentroPersonas);
  if (esAdmin) {
    const [, , , eventos, usuarios, config] = respuestas;
    const eventosRaw = eventos.data;
    const eventosLista = Array.isArray(eventosRaw) ? eventosRaw : (Array.isArray(eventosRaw?.eventos) ? eventosRaw.eventos : []);
    renderEventos(eventosLista);
    renderUsuarios(usuarios.data || []);
    renderPermisos(usuarios.data || []);
  }
  mostrarPanel();
}

async function cargarInscripciones() {
  try {
    const r = await api('/api/admin/inscripciones');
    if (!r.ok) {
      mostrarMensaje(mensajePanel, r.error || 'No se pudieron cargar las inscripciones.', 'error');
      return;
    }
    window.__inscripcionesActuales = r.data;
    renderInscripciones(r.data);
  } catch {
    mostrarMensaje(mensajePanel, 'No se pudieron cargar las inscripciones.', 'error');
  }
}

formImportarEncuentro.addEventListener('submit', async (e) => {
  e.preventDefault();
  const archivo = archivoEncuentro.files[0];
  if (!archivo) {
    mostrarMensaje(mensajeEncuentro, 'Elegí un archivo CSV o Excel.', 'error');
    return;
  }
  botonImportar.disabled = true;
  try {
    const nombre = archivo.name;
    const ext = nombre.toLowerCase().split('.').pop();
    let csv = '';
    let base64 = '';
    if (ext === 'xlsx' || ext === 'xls') {
      const buffer = await archivo.arrayBuffer();
      const bytes = new Uint8Array(buffer);
      let binario = '';
      for (const b of bytes) binario += String.fromCharCode(b);
      base64 = btoa(binario);
    } else {
      csv = await archivo.text();
    }
    const res = await api('/api/admin/encuentro/import', {
      method: 'POST',
      body: JSON.stringify({ nombre, csv, base64 }),
    });
    if (!res.ok) {
      mostrarMensaje(mensajeEncuentro, res.data.error || 'No se pudo importar el archivo.', 'error');
      return;
    }
    const d = res.data;
    mostrarMensaje(
      mensajeEncuentro,
      `Importación correcta: ${d.importados} nuevo(s), ${d.existentes} ya estaban, ${d.invalidos} inválido(s).`,
      'ok'
    );
    archivoEncuentro.value = '';
    await cargarDatos();
  } catch (err) {
    mostrarMensaje(mensajeEncuentro, 'No se pudo leer el archivo. Verificá que sea CSV o Excel válido.', 'error');
  } finally {
    botonImportar.disabled = false;
  }
});

botonVaciarEncuentro.addEventListener('click', async () => {
  if (!window.confirm('¿Eliminar todo el listado del encuentro? Las inscripciones a talleres no se borran.')) return;
  botonVaciarEncuentro.disabled = true;
  const res = await api('/api/admin/encuentro', { method: 'DELETE' });
  if (!res.ok) {
    mostrarMensaje(mensajeEncuentro, res.data.error || 'No se pudo vaciar el listado.', 'error');
  } else {
    mostrarMensaje(mensajeEncuentro, `Listado vaciado (${res.data.eliminados || 0} registros).`, 'ok');
    await cargarDatos();
  }
  botonVaciarEncuentro.disabled = false;
});

formLogin.addEventListener('submit', async (e) => {
  e.preventDefault();
  mostrarMensaje(mensajeLogin, '', '');
  const res = await api('/api/admin/login', {
    method: 'POST',
    body: JSON.stringify({ username: formLogin.username.value, password: formLogin.password.value }),
  });
  if (!res.ok) {
    mostrarMensaje(mensajeLogin, res.data.error || 'Usuario o contraseña incorrectos.', 'error');
    return;
  }
  miSesion = {
    usuario: res.data.usuario,
    nombre: res.data.nombre,
    rol: res.data.rol,
    perm_acreditacion: Boolean(res.data.perm_acreditacion),
  };
  formLogin.reset();
  await cargarDatos();
});

botonSalir.addEventListener('click', async () => {
  await api('/api/admin/logout', { method: 'POST' });
  mostrarLogin();
});

function renderPermisos(usuarios) {
  const tabla = el('tablaPermisos');
  if (!tabla) return;
  const cuerpo = tabla.querySelector('tbody');
  cuerpo.innerHTML = '';
  const PERM_CAMPOS = [
    { key: 'perm_inscripciones', label: 'Inscripciones' },
    { key: 'perm_talleres', label: 'Talleres' },
    { key: 'perm_encuentro', label: 'Encuentro' },
    { key: 'perm_acreditacion', label: 'Acreditación' },
    { key: 'perm_certificados', label: 'Certificados' },
  ];
  for (const u of usuarios) {
    const tr = document.createElement('tr');
    const tdUser = document.createElement('td');
    tdUser.innerHTML = `<strong>${escapeHtml(u.username)}</strong><br><span style="color:var(--color-texto-suave);font-size:0.85rem;">${escapeHtml(u.nombre)} (${u.rol})</span>`;
    tr.appendChild(tdUser);
    for (const p of PERM_CAMPOS) {
      const td = document.createElement('td');
      td.style.textAlign = 'center';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = !!u[p.key];
      cb.dataset.userId = u.id;
      cb.dataset.perm = p.key;
      cb.addEventListener('change', async () => {
        const payload = {};
        for (const pp of PERM_CAMPOS) {
          const input = tabla.querySelector(`input[data-user-id="${u.id}"][data-perm="${pp.key}"]`);
          payload[pp.key] = input ? input.checked : false;
        }
        const res = await api(`/api/admin/usuarios/${u.id}`, { method: 'PUT', body: JSON.stringify(payload) });
        if (!res.ok) {
          mostrarMensaje(el('mensajePermisos'), res.data.error || 'No se pudo guardar.', 'error');
          cb.checked = !cb.checked;
        } else {
          mostrarMensaje(el('mensajePermisos'), `Permisos de ${u.username} actualizados.`, 'ok');
        }
      });
      td.appendChild(cb);
      tr.appendChild(td);
    }
    cuerpo.appendChild(tr);
  }
}

el('formPermisos').addEventListener('submit', (e) => {
  e.preventDefault();
});

// ── Ponentes (catálogo) ─────────────────────────────────────────────
const mensajePonente = el('mensajePonente');
const botonNuevoPonente = el('botonNuevoPonente');
const botonCancelarPonente = el('botonCancelarPonente');
const buscarPonente = el('buscarPonente');
const ponenteFoto = el('ponenteFoto');
const ponenteFotoPreview = el('ponenteFotoPreview');
const ponenteFotoLabel = el('ponenteFotoLabel');

let ponentes = [];
let diasPonentes = [];
let ponenteInscriptos = new Map();
let compressedFoto = null;
let prevSegundoId = null;

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text || '';
  return div.innerHTML;
}

function initials(nombre) {
  return String(nombre || '')
    .split(/[\s–-]+/)
    .filter((w) => w.length > 0)
    .map((w) => w[0].toUpperCase())
    .slice(0, 2)
    .join('');
}

function ponenteThumb(p) {
  if (p.foto) {
    return `<img src="${escapeHtml(p.foto)}" alt="" style="width:100%;height:100%;object-fit:cover;">`;
  }
  return `<span style="font-weight:700;color:var(--color-texto-suave);">${initials(p.nombre)}</span>`;
}

const ETIQUETAS_TIPO_PONENTE = { ponencia: 'Ponencia', taller: 'Taller', conversatorio: 'Conversatorio' };

function renderTablaPonentes() {
  const cuerpo = document.querySelector('#tablaPonentes tbody');
  cuerpo.innerHTML = '';
  const q = buscarPonente.value.trim().toLowerCase();
  const lista = ponentes.filter(
    (p) => !q || String(p.nombre || '').toLowerCase().includes(q) || String(p.titulo || '').toLowerCase().includes(q) || String(p.dni || '').includes(q)
  );
  if (lista.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 6;
    td.textContent = q ? 'Sin resultados para el filtro.' : 'No hay ponentes cargados.';
    td.style.color = 'var(--color-texto-suave)';
    tr.appendChild(td);
    cuerpo.appendChild(tr);
    return;
  }
  for (const p of lista) {
    const tr = document.createElement('tr');
    tr.dataset.id = p.id;

    const tdFoto = document.createElement('td');
    const thumb = document.createElement('div');
    thumb.className = 'ponente-thumb';
    thumb.innerHTML = ponenteThumb(p);
    tdFoto.appendChild(thumb);

    const tdNombre = document.createElement('td');
    const co = coPonentesPorPonente.get(Number(p.id)) || [];
    let coHtml = '';
    if (co.length) {
      const nombres = co.map(c=> escapeHtml(c.nombre)).join(' • ');
      coHtml = `<div style="font-size:0.72rem;color:var(--color-texto-suave);margin-top:3px">Con: ${nombres}</div>`;
    }
    tdNombre.innerHTML = `<strong>${escapeHtml(p.nombre)}</strong>${p.dni ? `<div style="font-size:0.72rem;color:var(--color-texto-suave);margin-top:2px">DNI ${escapeHtml(String(p.dni))}</div>` : ''}${coHtml}`;

    const tdTipo = document.createElement('td');
    const badge = document.createElement('span');
    badge.className = `ponente-badge badge-${p.tipo}`;
    badge.textContent = ETIQUETAS_TIPO_PONENTE[p.tipo] || p.tipo;
    tdTipo.appendChild(badge);
    if (p.tipo === 'taller') {
      const cupo = Number(p.cupo ?? 20);
      const inscriptos = ponenteInscriptos.get(Number(p.id)) ?? null;
      const libres = inscriptos !== null ? Math.max(0, cupo - inscriptos) : null;
      const linea = document.createElement('div');
      linea.style.fontSize = '0.72rem';
      linea.style.marginTop = '4px';
      linea.style.lineHeight = '1.3';
      linea.style.display = 'flex';
      linea.style.flexWrap = 'wrap';
      linea.style.gap = '0.35rem';
      const chipCupo = document.createElement('span');
      chipCupo.className = 'badge badge-sin';
      chipCupo.style.fontSize = '0.70rem';
      chipCupo.textContent = `Cupo ${cupo}`;
      linea.appendChild(chipCupo);
      if (inscriptos !== null) {
        const chipInsc = document.createElement('span');
        chipInsc.className = 'badge badge-sin';
        chipInsc.style.fontSize = '0.70rem';
        chipInsc.textContent = `${inscriptos} inscriptos`;
        linea.appendChild(chipInsc);
      }
      if (libres !== null) {
        const chipLibres = document.createElement('span');
        chipLibres.style.fontSize = '0.70rem';
        chipLibres.className = 'badge ' + (libres === 0 ? 'badge-pago no_pagado' : libres <= 5 ? 'badge-pago pago_parcial' : 'badge-pago pago_completo');
        chipLibres.textContent = libres === 0 ? 'Sin cupos' : `${libres} libres`;
        linea.appendChild(chipLibres);
      }
      tdTipo.appendChild(linea);
    }

    const tdTitulo = document.createElement('td');
    tdTitulo.textContent = p.titulo || '';

    const tdHorario = document.createElement('td');
    const slots = []; 
    slots.push(`Día ${p.dia ?? 1} · ${escapeHtml(p.horario || '—')}`);
    if (p.dia2) slots.push(`Día ${p.dia2} · ${escapeHtml(p.horario2 || '—')}`);
    tdHorario.innerHTML = slots.join('<br>');

    const tdAcciones = document.createElement('td');
    const cont = document.createElement('div');
    cont.className = 'acciones-fila';
    const btnEditar = document.createElement('button');
    btnEditar.type = 'button';
    btnEditar.className = 'boton boton-chico';
    btnEditar.textContent = 'Editar';
    btnEditar.addEventListener('click', () => abrirModalPonente(p.id));
    const btnEliminar = document.createElement('button');
    btnEliminar.type = 'button';
    btnEliminar.className = 'boton boton-peligro boton-chico';
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.addEventListener('click', () => eliminarPonente(p.id));
    cont.appendChild(btnEditar);
    cont.appendChild(btnEliminar);
    tdAcciones.appendChild(cont);

    tr.append(tdFoto, tdNombre, tdTipo, tdTitulo, tdHorario, tdAcciones);
    cuerpo.appendChild(tr);
  }
}

function renderDiasPonentes() {
  const box = el('diasPonentes');
  const diasUsados = [...new Set(ponentes.flatMap((p) => [p.dia, p.dia2].filter((d) => d)))]
    .sort((a, b) => a - b);
  if (!diasUsados.length) {
    box.innerHTML = '<span class="ayuda">Aún no hay días definidos.</span>';
    return;
  }
  box.innerHTML = diasUsados
    .map((dia) => {
      const d = diasPonentes.find((x) => x.dia === dia);
      return `
        <div class="ponente-dia-item">
          <strong>Día ${dia}</strong>
          <input type="text" data-dia="${dia}" value="${escapeHtml((d && d.fecha) || '')}" placeholder="DD-MM-AAAA">
        </div>`;
    })
    .join('');
  box.querySelectorAll('input').forEach((input) => {
    input.addEventListener('change', guardarFechasPonentes);
  });
}

async function guardarFechasPonentes() {
  const data = [...document.querySelectorAll('#diasPonentes input')].map((input) => ({
    dia: Number.parseInt(input.dataset.dia, 10),
    fecha: input.value.trim(),
  }));
  if (!data.length) return;
  const res = await api('/api/admin/ponentes/dias', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    mostrarMensaje(mensajePonente, res.data.error || 'No se pudieron guardar las fechas.', 'error');
  } else {
    diasPonentes = res.data;
    mostrarMensaje(mensajePonente, 'Fechas guardadas.', 'ok');
  }
}

let talleresCache = [];
let bloquesCache = [];
let coPonentesPorPonente = new Map(); // ponenteId -> [{id,nombre,tallerId|bloqueId}]

async function cargarPonentes() {
  const [ponentesRes, diasRes, talleresRes, programaRes] = await Promise.all([
    api('/api/admin/ponentes'),
    api('/api/admin/ponentes/dias'),
    api('/api/admin/talleres').catch(() => ({ ok: false, data: [] })),
    api('/api/admin/programa').catch(() => ({ ok: false, data: { bloques: [] } })),
  ]);
  if (!ponentesRes.ok) {
    mostrarMensaje(mensajePonente, ponentesRes.data.error || 'No se pudieron cargar los ponentes.', 'error');
    return;
  }
  ponentes = ponentesRes.data || [];
  diasPonentes = diasRes.ok ? diasRes.data || [] : [];
  talleresCache = (talleresRes && talleresRes.ok && Array.isArray(talleresRes.data)) ? talleresRes.data : [];
  bloquesCache = (programaRes && programaRes.ok) ? (Array.isArray(programaRes.data) ? programaRes.data : (programaRes.data.bloques || [])) : [];
  // mapear inscriptos por ponente (unificando 2 partes) - ahora usando ponentes[] array
  ponenteInscriptos = new Map();
  if (talleresCache.length) {
    const porPonente = new Map();
    for (const t of talleresCache) {
      const pids = Array.isArray(t.ponentes) && t.ponentes.length ? t.ponentes.map(p=> Number(p.id)) : (t.ponente_id ? [Number(t.ponente_id)] : []);
      for (const pid of pids) {
        const ins = Number(t.inscriptos) || 0;
        if (!porPonente.has(pid)) porPonente.set(pid, ins);
        else porPonente.set(pid, Math.max(porPonente.get(pid), ins));
      }
    }
    for (const [pid, ins] of porPonente.entries()) ponenteInscriptos.set(pid, ins);
  }
  // construir mapa de co-ponentes por ponente (para mostrar "con X, Y")
  coPonentesPorPonente = new Map();
  for (const t of talleresCache) {
    const pids = Array.isArray(t.ponentes) ? t.ponentes : [];
    if (pids.length > 1) {
      for (const p of pids) {
        const otros = pids.filter(x=> Number(x.id) !== Number(p.id));
        if (!coPonentesPorPonente.has(Number(p.id))) coPonentesPorPonente.set(Number(p.id), []);
        for (const o of otros) {
          if (!coPonentesPorPonente.get(Number(p.id)).some(x=> Number(x.id)===Number(o.id))) {
            coPonentesPorPonente.get(Number(p.id)).push({ id: Number(o.id), nombre: o.nombre, contexto: `Taller: ${t.nombre}`, tallerId: Number(t.id) });
          }
        }
      }
    }
  }
  for (const b of bloquesCache) {
    const pids = Array.isArray(b.ponentes) ? b.ponentes : [];
    if (pids.length > 1) {
      for (const p of pids) {
        const otros = pids.filter(x=> Number(x.id) !== Number(p.id));
        if (!coPonentesPorPonente.has(Number(p.id))) coPonentesPorPonente.set(Number(p.id), []);
        for (const o of otros) {
          if (!coPonentesPorPonente.get(Number(p.id)).some(x=> Number(x.id)===Number(o.id))) {
            coPonentesPorPonente.get(Number(p.id)).push({ id: Number(o.id), nombre: o.nombre, contexto: `${b.tipo}: ${b.titulo}`, bloqueId: Number(b.id) });
          }
        }
      }
    }
  }
  renderTablaPonentes();
  renderDiasPonentes();
}

async function abrirModalPonente(id) {
  ponenteEditandoId = id ?? null;
  formPonente.reset();
  compressedFoto = null;
  ponenteFotoLabel.textContent = 'Sin fotografía';
  ponenteFotoPreview.style.display = 'none';
  ponenteFotoPreview.src = '';

  el('modalPonenteTitulo').textContent = id ? 'Editar ponente' : 'Nuevo ponente';
  mostrarMensaje(mensajePonente, '', '');

  // Poblar datalist de segundo ponente (hasta 2 ponentes por actividad) con todos los ponentes excepto el actual
  const inputSegundo = el('ponenteSegundoNombre');
  const datalist = el('datalistPonentes');
  const hiddenSegundo = el('ponenteSegundo');
  if (datalist) {
    datalist.innerHTML = '';
    for (const o of ponentes) {
      if (id && Number(o.id) === Number(id)) continue;
      const opt = document.createElement('option');
      opt.value = o.nombre;
      opt.label = o.titulo ? `${o.nombre} — ${o.titulo.slice(0,35)}` : o.nombre;
      datalist.appendChild(opt);
    }
  }
  if (inputSegundo) inputSegundo.value = '';
  if (hiddenSegundo) hiddenSegundo.value = '';

  let coSeleccionados = [];
  if (id) {
    const p = ponentes.find((x) => Number(x.id) === Number(id));
    if (p) {
      el('ponenteId').value = p.id;
      // El backend guarda el nombre completo; para editar se separa el apellido cargado
      const apellidoPon = (p.apellido || '').trim();
      let nombrePon = p.nombre || '';
      if (apellidoPon && nombrePon.length > apellidoPon.length && nombrePon.toLowerCase().endsWith(apellidoPon.toLowerCase())) {
        nombrePon = nombrePon.slice(0, -apellidoPon.length).trim();
      }
      el('ponenteNombre').value = nombrePon;
      el('ponenteApellido').value = apellidoPon;
      el('ponenteDni').value = p.dni || '';
      el('ponenteTipo').value = p.tipo;
      el('ponenteCupo').value = p.cupo ?? 20;
      el('ponenteDia').value = p.dia ?? 1;
      el('ponenteHorario').value = p.horario || '';
      el('ponenteDia2').value = p.dia2 || '';
      el('ponenteHorario2').value = p.horario2 || '';
      el('ponenteTitulo').value = p.titulo || '';
      el('ponenteDescripcion').value = p.descripcion || '';
      el('ponenteFotoPos').value = p.foto_pos || '';
      if (p.foto) {
        ponenteFotoPreview.src = p.foto;
        ponenteFotoPreview.style.display = 'block';
        ponenteFotoLabel.textContent = 'Imagen actual (solo se reemplaza si elegís una nueva)';
      }
      // Determinar co-ponentes actuales según talleres/bloques
      const co = coPonentesPorPonente.get(Number(p.id)) || [];
      coSeleccionados = co.map(c=> String(c.id));
      // También intentar fetch directo por si el cache está desactualizado (taller o bloque)
      if (!coSeleccionados.length) {
        try {
          if (p.tipo === 'taller') {
            const taller = talleresCache.find(t=> (t.ponentes||[]).some(x=> Number(x.id)===Number(p.id)) || Number(t.ponente_id)===Number(p.id));
            if (taller) {
              const r = await api(`/api/admin/talleres/${taller.id}/ponentes`);
              if (r.ok) coSeleccionados = (r.data.ponentes||[]).filter(x=> Number(x.id)!==Number(p.id)).map(x=> String(x.id));
            }
          } else if (p.tipo === 'ponencia' || p.tipo === 'conversatorio') {
            const bloque = bloquesCache.find(b=> (b.ponentes||[]).some(x=> Number(x.id)===Number(p.id)));
            if (bloque) {
              const r = await api(`/api/admin/programa/bloques/${bloque.id}/ponentes`);
              if (r.ok) coSeleccionados = (r.data.ponentes||[]).filter(x=> Number(x.id)!==Number(p.id)).map(x=> String(x.id));
            }
          }
        } catch(_) {}
      }
    }
  }
  prevSegundoId = coSeleccionados[0] ? Number(coSeleccionados[0]) : null;
  if (inputSegundo) {
    if (coSeleccionados.length) {
      const cid = coSeleccionados[0];
      const ponCo = ponentes.find(x=> String(x.id)===String(cid));
      inputSegundo.value = ponCo ? ponCo.nombre : '';
      if (hiddenSegundo) hiddenSegundo.value = cid;
    } else {
      inputSegundo.value = '';
      if (hiddenSegundo) hiddenSegundo.value = '';
    }
    // Sincronizar hidden al escribir/elegir (reemplaza listeners previos)
    inputSegundo.oninput = () => {
      const val = inputSegundo.value.trim();
      const encontrado = ponentes.find(p=> p.nombre.toLowerCase() === val.toLowerCase());
      if (hiddenSegundo) hiddenSegundo.value = encontrado ? String(encontrado.id) : '';
    };
    inputSegundo.onchange = () => {
      const val = inputSegundo.value.trim();
      const encontrado = ponentes.find(p=> p.nombre.toLowerCase() === val.toLowerCase());
      if (hiddenSegundo) hiddenSegundo.value = encontrado ? String(encontrado.id) : '';
    };
  }
  modalPonente.hidden = false;
  modalPonente.setAttribute('aria-hidden', 'false');
  el('ponenteNombre').focus();
}

function cerrarModalPonente() {
  modalPonente.hidden = true;
  modalPonente.setAttribute('aria-hidden', 'true');
  ponenteEditandoId = null;
}

botonCancelarPonente.addEventListener('click', cerrarModalPonente);
el('botonCerrarPonente').addEventListener('click', cerrarModalPonente);

botonNuevoPonente.addEventListener('click', () => abrirModalPonente(null));

buscarPonente.addEventListener('input', renderTablaPonentes);

ponenteFoto.addEventListener('change', async () => {
  const file = ponenteFoto.files[0];
  if (!file) {
    compressedFoto = null;
    return;
  }
  try {
    compressedFoto = await compressImagen(file);
  } catch {
    compressedFoto = null;
  }
  const reader = new FileReader();
  reader.onload = (e) => {
    ponenteFotoPreview.src = e.target.result;
    ponenteFotoPreview.style.display = 'block';
    ponenteFotoLabel.textContent = compressedFoto
      ? 'Nueva fotografía (se comprimirá automáticamente al guardar)'
      : 'Nueva fotografía seleccionada';
  };
  reader.readAsDataURL(file);
});

function compressImagen(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    const MAX = 800;
    img.onload = () => {
      const { width: w, height: h } = img;
      const ratio = Math.min(1, MAX / Math.max(w, h));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      canvas.toBlob((blob) => {
        if (!blob) return reject(new Error('No se pudo comprimir la imagen'));
        blob.name = file.name.replace(/\.[^.]+$/, '') + '.jpg';
        resolve(blob);
      }, 'image/jpeg', 0.85);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('No se pudo leer la imagen'));
    };
    img.src = url;
  });
}

formPonente.addEventListener('submit', async (e) => {
  e.preventDefault();
  const nombre = el('ponenteNombre').value.trim();
  if (!nombre) {
    mostrarMensaje(mensajePonente, 'El nombre es obligatorio.', 'error');
    return;
  }
  const dniPonente = el('ponenteDni').value.replace(/\D/g, '');
  if (dniPonente && !/^\d{7,8}$/.test(dniPonente)) {
    mostrarMensaje(mensajePonente, 'DNI inválido (7 u 8 dígitos). Dejalo vacío si no lo sabés.', 'error');
    return;
  }
  const esEdicion = !!ponenteEditandoId;
  const fd = new FormData();
  fd.append('nombre', nombre);
  fd.append('apellido', el('ponenteApellido') ? el('ponenteApellido').value.trim() : '');
  fd.append('dni', dniPonente);
  fd.append('tipo', el('ponenteTipo').value);
  fd.append('cupo', el('ponenteCupo').value);
  fd.append('dia', el('ponenteDia').value);
  fd.append('horario', el('ponenteHorario').value);
  fd.append('dia2', el('ponenteDia2').value);
  fd.append('horario2', el('ponenteHorario2').value);
  fd.append('foto_pos', el('ponenteFotoPos').value);
  fd.append('titulo', el('ponenteTitulo').value);
  fd.append('descripcion', el('ponenteDescripcion').value);
  if (compressedFoto) fd.append('foto', compressedFoto, compressedFoto.name);
  else if (ponenteFoto.files[0]) fd.append('foto', ponenteFoto.files[0]);

  el('botonGuardarPonente').disabled = true;
  const res = esEdicion
    ? await fetch(`/api/admin/ponentes/${ponenteEditandoId}`, { method: 'PUT', body: fd })
    : await fetch('/api/admin/ponentes', { method: 'POST', body: fd });
  let data = {};
  try { data = await res.json(); } catch { data = {}; }
  el('botonGuardarPonente').disabled = false;

  if (!res.ok) {
    mostrarMensaje(mensajePonente, data.error || 'No se pudo guardar el ponente.', 'error');
    return;
  }
  // Guardar segundo ponente si se ingresó nombre (permite ingreso libre y posterior certificado)
  const ponenteIdFinal = esEdicion ? ponenteEditandoId : (data.id || null);
  let coIds = [];
  const inputSegundo = el('ponenteSegundoNombre');
  const hiddenSegundo = el('ponenteSegundo');
  const segundoNombreRaw = inputSegundo ? inputSegundo.value.trim() : '';
  const tipoSel = el('ponenteTipo').value;
  if (segundoNombreRaw) {
    // Intentar resolver por id oculto o por nombre existente
    let segundoId = hiddenSegundo && hiddenSegundo.value ? Number(hiddenSegundo.value) : null;
    if (!segundoId) {
      const porNombre = ponentes.find(p=> p.nombre.toLowerCase() === segundoNombreRaw.toLowerCase());
      if (porNombre) segundoId = Number(porNombre.id);
    }
    if (segundoId) {
      coIds = [segundoId];
    } else {
      // Crear nuevo ponente con mismo tipo/título/día/horario que el principal para permitir certificado
      try {
        const fd2 = new FormData();
        fd2.append('nombre', segundoNombreRaw);
        fd2.append('tipo', tipoSel);
        fd2.append('cupo', el('ponenteCupo').value || '20');
        fd2.append('dia', el('ponenteDia').value || '1');
        fd2.append('horario', el('ponenteHorario').value || '');
        fd2.append('dia2', el('ponenteDia2').value || '');
        fd2.append('horario2', el('ponenteHorario2').value || '');
        fd2.append('titulo', el('ponenteTitulo').value || '');
        fd2.append('descripcion', el('ponenteDescripcion').value || '');
        fd2.append('foto_pos', '');
        fd2.append('skipSync', '1');
        fd2.append('esSegundo', '1');
        const r2 = await fetch('/api/admin/ponentes', { method: 'POST', body: fd2 });
        let d2 = {}; try { d2 = await r2.json(); } catch {}
        if (r2.ok && d2.id) {
          coIds = [Number(d2.id)];
          mostrarMensaje(mensajePonente, `Segundo ponente "${segundoNombreRaw}" creado. Ahora podés generar su certificado.`, 'ok');
          // actualizar cache local para que bloque/taller lo encuentre
          ponentes.push({ id: Number(d2.id), nombre: segundoNombreRaw, tipo: tipoSel, titulo: el('ponenteTitulo').value || '', dia: Number(el('ponenteDia').value)||1, horario: el('ponenteHorario').value||'' });
        } else {
          // fallback: recargar y buscar por nombre
          await cargarPonentes();
          const nuevo = ponentes.find(p=> p.nombre.toLowerCase() === segundoNombreRaw.toLowerCase());
          if (nuevo) coIds = [Number(nuevo.id)];
          else mostrarMensaje(mensajePonente, r2.ok ? 'Segundo ponente creado' : (d2.error || 'No se pudo crear el segundo ponente'), r2.ok ? 'ok' : 'error');
        }
      } catch (e2) {
        console.error('Error creando segundo ponente', e2);
        mostrarMensaje(mensajePonente, 'Error creando segundo ponente: ' + e2.message, 'error');
      }
    }
  }
  try {
    if (ponenteIdFinal) {
      // Necesitamos recargar primero para conocer el taller/bloque asociado al ponente recién creado
      await cargarPonentes();
      if (tipoSel === 'taller') {
        // Buscar taller que contiene al ponente
        let taller = talleresCache.find(t=> (t.ponentes||[]).some(p=> Number(p.id)===Number(ponenteIdFinal)) || Number(t.ponente_id)===Number(ponenteIdFinal));
        if (!taller) {
          // fallback: recargar talleres y reintentar
          const r = await api('/api/admin/talleres');
          if (r.ok) talleresCache = r.data || [];
          taller = talleresCache.find(t=> (t.ponentes||[]).some(p=> Number(p.id)===Number(ponenteIdFinal)) || Number(t.ponente_id)===Number(ponenteIdFinal));
        }
        if (taller) {
          const todos = [ponenteIdFinal, ...coIds];
          const unicos = [...new Set(todos.map(Number).filter(n=> n>0))];
          const rr = await api(`/api/admin/talleres/${taller.id}/ponentes`, { method: 'PUT', body: JSON.stringify({ ponenteIds: unicos }) });
          if (!rr.ok) mostrarMensaje(mensajePonente, rr.data.error || 'Ponente guardado pero no se pudieron asignar co-ponentes al taller.', 'error');
        }
      } else if (tipoSel === 'ponencia' || tipoSel === 'conversatorio') {
        let bloque = bloquesCache.find(b=> (b.ponentes||[]).some(p=> Number(p.id)===Number(ponenteIdFinal)));
        if (!bloque) {
          // fallback: buscar bloque por tipo y dia (creado por fecha)
          const diaVal = Number(el('ponenteDia').value) || null;
          if (diaVal) {
            const fechaObj = diasPonentes.find(d=> Number(d.dia)===diaVal);
            let fechaIso = '';
            if (fechaObj && fechaObj.fecha) {
              const m = String(fechaObj.fecha).match(/^(\d{2})-(\d{2})-(\d{4})$/);
              fechaIso = m ? `${m[3]}-${m[2]}-${m[1]}` : String(fechaObj.fecha);
            }
            if (fechaIso) bloque = bloquesCache.find(b=> b.dia===fechaIso && b.tipo===tipoSel);
          }
        }
        if (bloque) {
          // Para bloque, preservar otros ponentes del mismo bloque (ej. otra ponencia en mismo horario) y solo agregar/quitar el segundo de esta ponencia
          let existentes = [];
          try {
            const rExist = await api(`/api/admin/programa/bloques/${bloque.id}/ponentes`);
            if (rExist.ok) existentes = (rExist.data.ponentes||[]).map(p=> Number(p.id));
            else existentes = (bloque.ponentes||[]).map(p=> Number(p.id));
          } catch(_) { existentes = (bloque.ponentes||[]).map(p=> Number(p.id)); }
          let nuevos = [...existentes];
          // quitar previo segundo si cambió o se eliminó
          if (prevSegundoId && !coIds.includes(prevSegundoId)) {
            nuevos = nuevos.filter(id=> id !== prevSegundoId);
          }
          if (!nuevos.includes(ponenteIdFinal)) nuevos.push(ponenteIdFinal);
          for (const cid of coIds) if (!nuevos.includes(cid)) nuevos.push(cid);
          const unicos = [...new Set(nuevos.filter(n=> n>0))];
          const rr = await api(`/api/admin/programa/bloques/${bloque.id}/ponentes`, { method: 'PUT', body: JSON.stringify({ ponenteIds: unicos }) });
          if (!rr.ok) mostrarMensaje(mensajePonente, rr.data.error || 'Ponente guardado pero no se pudieron asignar co-ponentes al bloque.', 'error');
        } else if (coIds.length) {
          mostrarMensaje(mensajePonente, 'Ponente creado, pero no se encontró bloque de '+tipoSel+' para asignar co-ponentes. Creá primero el bloque en Programa.', 'error');
        }
      }
    }
  } catch(e) {
    console.error('Error guardando co-ponentes', e);
  }
  mostrarMensaje(mensajePonente, esEdicion ? 'Ponente actualizado.' : 'Ponente creado.', 'ok');
  cerrarModalPonente();
  await cargarPonentes();
  // también refrescar programa por si cambió bloque
  try { await recargarProgramaAdmin(); } catch(_){}
});

async function eliminarPonente(id) {
  const p = ponentes.find((x) => Number(x.id) === Number(id));
  if (!p) return;
  if (!window.confirm(`¿Eliminar a "${p.nombre}"? Esta acción no se puede deshacer.`)) return;
  const res = await api(`/api/admin/ponentes/${id}`, { method: 'DELETE' });
  if (!res.ok) {
    mostrarMensaje(mensajePonente, res.data.error || 'No se pudo eliminar.', 'error');
  } else {
    mostrarMensaje(mensajePonente, 'Ponente eliminado.', 'ok');
    await cargarPonentes();
  }
}

// ── Programa del Encuentro (bloques) ────────────────────────────────
const appPrograma = el('programaAdminApp');
const modalBloque = el('modalBloque');
const formBloque = el('formBloque');
const mensajeBloque = el('mensajeBloque');
let bloquesPrograma = [];

async function cargarProgramaAdmin() {
  if (!appPrograma || !window.ProgramaUI) return;
  ProgramaUI.init({
    container: appPrograma,
    mode: 'admin',
    onAdd: () => abrirModalBloque(null),
    onEdit: (id) => abrirModalBloque(id),
    onDelete: async (id) => {
      const b = bloquesPrograma.find((x) => Number(x.id) === Number(id));
      if (!b) return;
      if (!window.confirm(`¿Eliminar el bloque "${b.titulo}"? Esta acción no se puede deshacer.`)) return;
      const res = await api(`/api/admin/programa/bloques/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        mostrarMensaje(mensajePanel, res.data.error || 'No se pudo eliminar el bloque.', 'error');
      } else {
        mostrarMensaje(mensajePanel, 'Bloque eliminado.', 'ok');
        await recargarProgramaAdmin();
      }
    },
  });
  await recargarProgramaAdmin();
}

async function recargarProgramaAdmin() {
  const ok = await ProgramaUI.cargar();
  if (!ok) {
    mostrarMensaje(mensajeBloque, 'No se pudo cargar el programa.', 'error');
    return;
  }
  bloquesPrograma = ProgramaUI.getBloques() || [];
  ProgramaUI.render();
}

async function poblarBloquePonentesSelect(selectedIds = []) {
  const sel = el('bloquePonentes');
  if (!sel) return;
  // Asegurar que ponentes esté cargado; si no, fetch
  if (!ponentes.length) {
    try {
      const r = await api('/api/admin/ponentes');
      if (r.ok) ponentes = r.data || [];
    } catch (_) {}
  }
  sel.innerHTML = '';
  for (const p of ponentes) {
    const opt = document.createElement('option');
    opt.value = String(p.id);
    opt.textContent = `${p.nombre} — ${p.titulo ? p.titulo.slice(0,40) : p.tipo}`;
    opt.title = `${p.nombre} (${p.tipo})`;
    if (selectedIds.map(String).includes(String(p.id))) opt.selected = true;
    sel.appendChild(opt);
  }
}

async function abrirModalBloque(id) {
  formBloque.reset();
  el('bloqueId').value = '';
  el('bloqueDia').value = '';
  el('bloqueHoraInicio').value = '';
  el('bloqueHoraFin').value = '';
  el('bloqueTipo').value = 'general';
  el('bloqueTitulo').value = '';
  el('bloqueDescripcion').value = '';
  el('bloqueIcono').value = '';
  el('bloqueOrden').value = '0';
  el('tituloModalBloque').textContent = 'Nuevo bloque';
  mostrarMensaje(mensajeBloque, '', '');
  let selectedPonentes = [];
  if (id) {
    const b = bloquesPrograma.find((x) => Number(x.id) === Number(id));
    if (b) {
      el('tituloModalBloque').textContent = 'Editar bloque';
      el('bloqueId').value = b.id;
      el('bloqueDia').value = b.dia ?? 1;
      el('bloqueHoraInicio').value = b.hora_inicio || '';
      el('bloqueHoraFin').value = b.hora_fin || '';
      el('bloqueTipo').value = b.tipo || 'general';
      el('bloqueTitulo').value = b.titulo || '';
      el('bloqueDescripcion').value = b.descripcion || '';
      el('bloqueIcono').value = b.icono || '';
      el('bloqueOrden').value = b.orden ?? 0;
      selectedPonentes = b.ponentes_ids || b.ponentes?.map(p=>p.id) || [];
      // Si no hay ponentes_ids pero es edición, intentar fetch directo
      if (!selectedPonentes.length) {
        try {
          const r = await api(`/api/admin/programa/bloques/${id}/ponentes`);
          if (r.ok) selectedPonentes = (r.data.ponentes||[]).map(p=>p.id);
        } catch(_) {}
      }
    }
  }
  await poblarBloquePonentesSelect(selectedPonentes);
  // Mostrar/ocultar campo según tipo
  const campoPon = el('campoBloquePonentes');
  if (campoPon) campoPon.hidden = false;
  modalBloque.hidden = false;
  modalBloque.setAttribute('aria-hidden', 'false');
  el('bloqueTitulo').focus();
}

function cerrarModalBloque() {
  modalBloque.hidden = true;
  modalBloque.setAttribute('aria-hidden', 'true');
}

el('cancelarModalBloque').addEventListener('click', cerrarModalBloque);

formBloque.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = el('bloqueId').value;
  const titulo = el('bloqueTitulo').value.trim();
  if (!titulo) {
    mostrarMensaje(mensajeBloque, 'El título es obligatorio.', 'error');
    return;
  }
  const sel = el('bloquePonentes');
  const ponentesSel = sel ? [...sel.selectedOptions].map(o=> Number(o.value)).filter(n=> n>0) : [];
  const payload = {
    dia: el('bloqueDia').value,
    hora_inicio: el('bloqueHoraInicio').value,
    hora_fin: el('bloqueHoraFin').value,
    tipo: el('bloqueTipo').value,
    titulo,
    descripcion: el('bloqueDescripcion').value.trim(),
    icono: el('bloqueIcono').value.trim(),
    orden: Number(el('bloqueOrden').value) || 0,
    ponentes: ponentesSel,
  };
  const esEdicion = !!id;
  const res = esEdicion
    ? await api(`/api/admin/programa/bloques/${id}`, { method: 'PUT', body: JSON.stringify(payload) })
    : await api('/api/admin/programa/bloques', { method: 'POST', body: JSON.stringify(payload) });
  if (!res.ok) {
    mostrarMensaje(mensajeBloque, res.data.error || 'No se pudo guardar el bloque.', 'error');
    return;
  }
  mostrarMensaje(mensajeBloque, esEdicion ? 'Bloque actualizado.' : 'Bloque creado.', 'ok');
  cerrarModalBloque();
  await recargarProgramaAdmin();
});

// ── Pagos y cuotas ────────────────────────────────────────────────
const mensajePagos = el('mensajePagos');
const formPlanPago = el('formPlanPago');
const planIdEditando = el('planIdEditando');
const planNombre = el('planNombre');
const planDescripcion = el('planDescripcion');
const planMonto = el('planMonto');
const planCuotas = el('planCuotas');
const planActivo = el('planActivo');
const planTallerista = el('planTallerista');
const botonGuardarPlan = el('botonGuardarPlan');
const botonCancelarPlan = el('botonCancelarPlan');
const tablaPlanes = el('tablaPlanes');
const formAsignarPlan = el('formAsignarPlan');
const asignarDni = el('asignarDni');
const asignarPlan = el('asignarPlan');
const asignarTallerista = el('asignarTallerista');
const botonAsignarPlan = el('botonAsignarPlan');
const tablaPagos = el('tablaPagos');
const resumenPagos = el('resumenPagos');
const filtroPagoDni = el('filtroPagoDni');
const modalCuota = el('modalCuota');
const modalCuotaInfo = el('modalCuotaInfo');
const modalCuotaPlanId = el('modalCuotaPlanId');
const modalCuotaNumero = el('modalCuotaNumero');
const modalCuotaMonto = el('modalCuotaMonto');
const modalCuotaFecha = el('modalCuotaFecha');
const botonGuardarCuota = el('botonGuardarCuota');
const botonQuitarCuota = el('botonQuitarCuota');
const botonCancelarCuota = el('botonCancelarCuota');

let planesPago = [];
let pagosAsistentes = [];
let cuotaContexto = null;

function formatearMoneda(n) {
  return Number(n ?? 0).toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatearFechaTope(valor) {
  const m = String(valor || '').match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:T.*)?$/);
  if (m) return `${Number(m[3])}/${Number(m[2])}/${m[1]}`;
  return String(valor || '');
}

// Normaliza cualquier fecha (ISO con hora, DATE de pg) a YYYY-MM-DD para <input type="date">.
// Se toman los primeros 10 caracteres a propósito (sin convertir zona horaria):
// la columna es DATE sin hora y pg la serializa como medianoche UTC del mismo día.
function fechaInput(valor) {
  const m = String(valor || '').match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  return m ? `${m[1]}-${String(m[2]).padStart(2, '0')}-${String(m[3]).padStart(2, '0')}` : '';
}

function montoCuota(a, numero) {
  const det = (a.cuotasDetalle || []).find((c) => Number(c.numero) === Number(numero));
  if (det && det.monto != null) return Number(det.monto);
  const n = Number(a.cantidadCuotas) || 1;
  return (Number(a.montoTotal) || 0) / n;
}

function cuotaPagadaSet(ap) {
  const s = new Set();
  for (const c of ap.cuotas || []) s.add(c.numero);
  return s;
}

async function cargarPagos() {
  const [planesRes, pagosRes] = await Promise.all([
    api('/api/admin/pagos/planes'),
    api('/api/admin/pagos'),
  ]);
  if (!planesRes.ok || !pagosRes.ok) {
    mostrarMensaje(mensajePagos, 'No se pudieron cargar los pagos.', 'error');
    return;
  }
  planesPago = planesRes.data || [];
  pagosAsistentes = pagosRes.data || [];
  prellenarSelectPlanes();
  renderPlanesPago();
  renderPagos();
}

function prellenarSelectPlanes() {
  asignarPlan.innerHTML = '';
  for (const p of planesPago) {
    const opcion = document.createElement('option');
    opcion.value = p.id;
    const marcaTallerista = p.es_tallerista ? ' [Tallerista 50%]' : '';
    opcion.textContent = `${p.nombre}${marcaTallerista} — ${formatearMoneda(p.monto_total)} / ${p.cantidad_cuotas} cuota(s)`;
    asignarPlan.appendChild(opcion);
  }
}

function renderPlanesPago() {
  const tbody = tablaPlanes.querySelector('tbody');
  tbody.innerHTML = '';
  if (planesPago.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 7;
    td.textContent = 'No hay planes creados.';
    td.style.color = 'var(--color-texto-suave)';
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }
  for (const p of planesPago) {
    const tr = document.createElement('tr');
    const tdNombre = document.createElement('td');
    tdNombre.textContent = p.nombre;
    const tdDesc = document.createElement('td');
    tdDesc.textContent = p.descripcion || '—';
    const tdMonto = document.createElement('td');
    tdMonto.textContent = formatearMoneda(p.monto_total);
    const tdCuotas = document.createElement('td');
    const detalleCuotas = p.cuotas || [];
    const cuotasIguales = detalleCuotas.length > 0 && detalleCuotas.every((c) => Number(c.monto) === Number(detalleCuotas[0].monto));
    tdCuotas.textContent = detalleCuotas.length
      ? cuotasIguales
        ? `${detalleCuotas.length} × ${formatearMoneda(detalleCuotas[0].monto)}`
        : detalleCuotas.map((c) => formatearMoneda(c.monto)).join(' + ')
      : String(p.cantidad_cuotas);
    const tdTallerista = document.createElement('td');
    tdTallerista.style.textAlign = 'center';
    if (p.es_tallerista) {
      const badge = document.createElement('span');
      badge.className = 'badge badge-tallerista';
      badge.textContent = 'Tallerista 50%';
      badge.title = 'Este plan está marcado como de talleristas';
      tdTallerista.appendChild(badge);
    } else {
      tdTallerista.textContent = '—';
      tdTallerista.style.color = 'var(--color-texto-suave)';
    }
    const tdActivo = document.createElement('td');
    tdActivo.textContent = p.activo ? 'Sí' : 'No';
    tdActivo.className = p.activo ? 'encuentro-si' : 'encuentro-no';
    const tdAcciones = document.createElement('td');
    const cont = document.createElement('div');
    cont.className = 'acciones-fila';
    const btnEditar = document.createElement('button');
    btnEditar.type = 'button';
    btnEditar.className = 'boton boton-chico';
    btnEditar.textContent = 'Editar';
    btnEditar.addEventListener('click', () => editarPlanPago(p));
    const btnEliminar = document.createElement('button');
    btnEliminar.type = 'button';
    btnEliminar.className = 'boton boton-peligro boton-chico';
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.addEventListener('click', () => eliminarPlanPago(p));
    cont.appendChild(btnEditar);
    cont.appendChild(btnEliminar);
    tdAcciones.appendChild(cont);
    tr.append(tdNombre, tdDesc, tdMonto, tdCuotas, tdTallerista, tdActivo, tdAcciones);
    tbody.appendChild(tr);
  }
}

function editarPlanPago(p) {
  planIdEditando.value = p.id;
  planNombre.value = p.nombre;
  planDescripcion.value = p.descripcion || '';
  planMonto.value = p.monto_total;
  planCuotas.value = p.cantidad_cuotas;
  planActivo.checked = Boolean(p.activo);
  if (planTallerista) planTallerista.checked = Boolean(p.es_tallerista);
  botonGuardarPlan.textContent = 'Actualizar plan';
  botonCancelarPlan.hidden = false;
}

function resetFormPlan() {
  planIdEditando.value = '';
  formPlanPago.reset();
  planActivo.checked = true;
  if (planTallerista) planTallerista.checked = false;
  botonCancelarPlan.hidden = true;
  botonGuardarPlan.textContent = 'Guardar plan';
}

async function eliminarPlanPago(p) {
  if (!window.confirm(`¿Eliminar el plan "${p.nombre}"? Se eliminarán las cuotas asociadas.`)) return;
  const res = await api(`/api/admin/pagos/planes/${p.id}`, { method: 'DELETE' });
  if (!res.ok) {
    mostrarMensaje(mensajePagos, res.data.error || 'No se pudo eliminar el plan.', 'error');
  } else {
    mostrarMensaje(mensajePagos, 'Plan eliminado.', 'ok');
    await cargarPagos();
  }
}

formPlanPago.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = planIdEditando.value;
  const uri = id ? `/api/admin/pagos/planes/${id}` : '/api/admin/pagos/planes';
  const method = id ? 'PUT' : 'POST';
  const res = await api(uri, {
    method,
    body: JSON.stringify({
      nombre: planNombre.value.trim(),
      descripcion: planDescripcion.value.trim(),
      monto_total: Number(planMonto.value) || 0,
      cantidad_cuotas: Number(planCuotas.value) || 1,
      activo: planActivo.checked,
      es_tallerista: planTallerista ? planTallerista.checked : false,
    }),
  });
  if (!res.ok) {
    mostrarMensaje(mensajePagos, res.data.error || 'No se pudo guardar el plan.', 'error');
  } else {
    mostrarMensaje(mensajePagos, id ? 'Plan actualizado.' : 'Plan creado.', 'ok');
    resetFormPlan();
    await cargarPagos();
  }
});

botonCancelarPlan.addEventListener('click', resetFormPlan);

formAsignarPlan.addEventListener('submit', async (e) => {
  e.preventDefault();
  const dni = asignarDni.value.trim().replace(/\D/g, '');
  if (!dni) {
    mostrarMensaje(mensajePagos, 'Indicá un DNI.', 'error');
    return;
  }
  if (!asignarPlan.value) {
    mostrarMensaje(mensajePagos, 'Seleccioná un plan.', 'error');
    return;
  }
  botonAsignarPlan.disabled = true;
  const res = await api('/api/admin/pagos/asignar', {
    method: 'POST',
    body: JSON.stringify({ dni, plan_id: Number(asignarPlan.value), es_tallerista: asignarTallerista ? asignarTallerista.checked : false }),
  });
  if (!res.ok) {
    mostrarMensaje(mensajePagos, res.data.error || 'No se pudo asignar el plan.', 'error');
  } else {
    const esTall = asignarTallerista && asignarTallerista.checked;
    mostrarMensaje(mensajePagos, esTall ? 'Plan asignado (tallerista 50%).' : 'Plan asignado.', 'ok');
    asignarDni.value = '';
    if (asignarTallerista) asignarTallerista.checked = false;
    await cargarPagos();
  }
  botonAsignarPlan.disabled = false;
});

function renderPagos() {
  const tbody = tablaPagos.querySelector('tbody');
  tbody.innerHTML = '';
  const qRaw = filtroPagoDni.value.trim();
  const dniFiltro = qRaw.replace(/\D/g, '');
  const sinTildes = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const textoFiltro = sinTildes(qRaw);
  const visibles = pagosAsistentes.filter((a) => {
    if (!qRaw) return true;
    if (dniFiltro && String(a.dni).includes(dniFiltro)) return true;
    const nombre = sinTildes(`${a.apellido || ''} ${a.nombre || ''}`);
    return textoFiltro ? nombre.includes(textoFiltro) : false;
  });
  const talleristasCount = pagosAsistentes.filter((x) => x.esTallerista || x.es_tallerista).length;
  // Contar comprobantes por cuota (multi-comprobante: hasta cantidadCuotas)
  let totalSlots = 0, totalCompsCuota = 0;
  for (const a of pagosAsistentes) {
    totalSlots += Number(a.cantidadCuotas) || 1;
    const comps = (a.cuotas || []).filter(c => c.comprobante || c.tieneComprobante).length;
    totalCompsCuota += comps;
  }
  const conCompEncuentro = pagosAsistentes.filter((x) => x.tieneComprobante || x.comprobante).length;
  resumenPagos.textContent = `Asistentes con plan: ${pagosAsistentes.length} · Talleristas: ${talleristasCount} · Comprobantes por cuota: ${totalCompsCuota}/${totalSlots}${conCompEncuentro ? ` · (encuentro único: ${conCompEncuentro} con)` : ''}.`;
  if (visibles.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 5;
    td.textContent = dniFiltro ? 'Sin resultados.' : 'No hay asistentes con plan asignado.';
    td.style.color = 'var(--color-texto-suave)';
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }
  for (const a of visibles) {
    const tr1 = document.createElement('tr');
    tr1.className = 'fila-inscripcion fila1';
    const tr2 = document.createElement('tr');
    tr2.className = 'fila-inscripcion fila2';
    const pagadas = cuotaPagadaSet(a);
    const n = Number(a.cantidadCuotas) || 1;
    const detalleCuotas = a.cuotasDetalle || [];
    const esTallerista = Boolean(a.esTallerista || a.es_tallerista);

    const tdDni = document.createElement('td');
    tdDni.className = 'celda-dni';
    tdDni.textContent = a.dni;
    // resaltar DNIs 7x sin nombre (huérfanos)
    if (String(a.dni).startsWith('7') && (!a.nombre && !a.apellido)) {
      tdDni.style.background = '#fff3cd';
      tdDni.title = 'DNI 7x sin ficha de asistente - corregir o eliminar';
    }
    const tdNombre = document.createElement('td');
    tdNombre.colSpan = 2;
    tdNombre.style.fontWeight = '600';
    tdNombre.style.textAlign = 'left';
    const nombreFuerte = document.createElement('div');
    nombreFuerte.textContent = [a.apellido, a.nombre].filter(Boolean).join(', ') || '—';
    tdNombre.appendChild(nombreFuerte);
    const emailChico = document.createElement('div');
    emailChico.textContent = a.email || 'sin email';
    emailChico.style.fontWeight = '400';
    emailChico.style.fontSize = '0.75rem';
    emailChico.style.color = a.email ? 'var(--color-texto-suave)' : '#b45309';
    emailChico.style.wordBreak = 'break-all';
    tdNombre.appendChild(emailChico);
    if (!a.nombre && !a.apellido && String(a.dni).startsWith('7')) tdNombre.style.color = '#856404';
    const tdPlan = document.createElement('td');
    tdPlan.textContent = a.planNombre || '—';
    tdPlan.title = `Plan ID ${a.planId} · ${n} cuota(s) · ${a.comprobante ? 'con comp. encuentro' : 'sin comp. encuentro'}`;
    const tdModo = document.createElement('td');
    tdModo.style.textAlign = 'center';
    const badgeModo = document.createElement('span');
    badgeModo.className = esTallerista ? 'badge badge-tallerista' : 'badge badge-estandar';
    badgeModo.textContent = esTallerista ? 'Tallerista 50%' : 'Estándar';
    badgeModo.title = esTallerista ? 'Paga el 50% del plan' : 'Paga el 100%';
    tdModo.appendChild(badgeModo);
    const btnToggle = document.createElement('button');
    btnToggle.type = 'button';
    btnToggle.className = 'boton boton-chico boton-secundario';
    btnToggle.style.marginTop = '0.25rem';
    btnToggle.style.fontSize = '0.72rem';
    btnToggle.style.padding = '0.15rem 0.4rem';
    btnToggle.textContent = esTallerista ? 'Quitar 50%' : 'Aplicar 50%';
    btnToggle.title = esTallerista ? 'Volver a pago completo (100%)' : 'Cambiar a tallerista (paga 50%)';
    btnToggle.addEventListener('click', async () => {
      btnToggle.disabled = true;
      const res = await api(`/api/admin/pagos/${a.asistentePlanId}/tallerista`, {
        method: 'PUT',
        body: JSON.stringify({ es_tallerista: !esTallerista }),
      });
      if (!res.ok) {
        mostrarMensaje(mensajePagos, res.data.error || 'No se pudo actualizar modo tallerista.', 'error');
      } else {
        mostrarMensaje(mensajePagos, !esTallerista ? 'Modo tallerista 50% activado.' : 'Modo tallerista desactivado.', 'ok');
        await cargarPagos();
      }
      btnToggle.disabled = false;
    });
    tdModo.appendChild(document.createElement('br'));
    tdModo.appendChild(btnToggle);
    const totalLinea = document.createElement('div');
    totalLinea.className = 'pagos-total';
    totalLinea.style.marginTop = '0.3rem';
    totalLinea.style.fontSize = '0.78rem';
    totalLinea.textContent = detalleCuotas.length
      ? `$${formatearMoneda(a.montoTotal)}${esTallerista ? ' (50%)' : ''} · ${detalleCuotas.map((c) => formatearMoneda(c.monto)).join(' / ')}`
      : `$${formatearMoneda(a.montoTotal)} / ${formatearMoneda(montoCuota(a, 1))}`;
    totalLinea.title = `Total $${formatearMoneda(a.montoTotal)} en ${n} cuota(s)`;
    tdModo.appendChild(totalLinea);

    const tdCuotas = document.createElement('td');
    const caja = document.createElement('div');
    caja.className = 'pagos-cuotas';
    caja.style.display = 'flex';
    caja.style.flexWrap = 'wrap';
    caja.style.gap = '6px';
    for (let i = 1; i <= n; i++) {
      const wrap = document.createElement('div');
      wrap.style.display = 'flex';
      wrap.style.flexDirection = 'column';
      wrap.style.alignItems = 'center';
      wrap.style.gap = '2px';
      wrap.style.border = '1px solid var(--color-borde)';
      wrap.style.borderRadius = '6px';
      wrap.style.padding = '3px 4px';
      wrap.style.minWidth = '58px';
      const pago = (a.cuotas || []).find(c => Number(c.numero) === i);
      const pagada = pagadas.has(i);
      const tieneCompCuota = Boolean(pago && (pago.comprobante || pago.tieneComprobante || pago.comprobanteNombre));
      const infoCuota = detalleCuotas.find((c) => Number(c.numero) === i);
      const montoEsperado = infoCuota ? Number(infoCuota.monto) : montoCuota(a, i);
      const tope = infoCuota && infoCuota.fecha_tope ? ` · vence ${formatearFechaTope(infoCuota.fecha_tope)}` : '';
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'pagos-cuota' + (pagada ? ' pagos-cuota-pagada' : '');
      chip.textContent = pagada ? `✓ ${i}` : `${i}`;
      chip.title = `Cuota ${i} · ${formatearMoneda(montoEsperado)}${tope}${esTallerista ? ' (50% tallerista)' : ''} — clic para registrar pago`;
      chip.addEventListener('click', () => abrirModalCuota(a, i, pagada));
      wrap.appendChild(chip);
      // Botón comprobante por cuota (hasta n comprobantes)
      if (tieneCompCuota) {
        const btnVer = document.createElement('a');
        btnVer.href = `/api/admin/pagos/${a.asistentePlanId}/cuota/${i}/comprobante`;
        btnVer.target = '_blank'; btnVer.rel = 'noopener';
        btnVer.textContent = '📄 Ver';
        btnVer.className = 'boton boton-chico boton-secundario';
        btnVer.style.fontSize = '0.65rem'; btnVer.style.padding = '0.1rem 0.25rem';
        btnVer.title = pago.comprobanteNombre || 'Ver comprobante de cuota ' + i;
        wrap.appendChild(btnVer);
        const btnReemplazar = document.createElement('button');
        btnReemplazar.type = 'button';
        btnReemplazar.textContent = '↻';
        btnReemplazar.title = 'Reemplazar comprobante cuota ' + i;
        btnReemplazar.className = 'boton boton-chico boton-secundario';
        btnReemplazar.style.fontSize = '0.65rem'; btnReemplazar.style.padding = '0.1rem 0.25rem';
        btnReemplazar.addEventListener('click', () => triggerSubirComprobanteCuota(a.asistentePlanId, i));
        wrap.appendChild(btnReemplazar);
      } else {
        const btnSubir = document.createElement('button');
        btnSubir.type = 'button';
        btnSubir.textContent = '📤 Subir';
        btnSubir.title = `Subir comprobante cuota ${i} (hasta ${n})`;
        btnSubir.className = 'boton boton-chico';
        btnSubir.style.fontSize = '0.65rem'; btnSubir.style.padding = '0.1rem 0.25rem';
        btnSubir.addEventListener('click', () => triggerSubirComprobanteCuota(a.asistentePlanId, i));
        wrap.appendChild(btnSubir);
      }
      caja.appendChild(wrap);
    }
    tdCuotas.appendChild(caja);

    const tdEstado = document.createElement('td');
    // Si la suma pagada cubre el total del plan figura pago total (pago_completo),
    // aunque los montos por cuota difieran de los esperados del plan.
    let totalEsperado = detalleCuotas.reduce((s,c)=> s + (Number(c.monto)||0), 0);
    if (totalEsperado === 0) totalEsperado = Number(a.montoTotal) || 0;
    let totalPagado = (a.cuotas || []).reduce((s,c)=> s + (Number(c.monto)||0), 0);
    let todasCompletas = true;
    for (const c of detalleCuotas) {
      const pago = (a.cuotas || []).find(p=> Number(p.numero) === Number(c.numero));
      const esperado = Number(c.monto) || 0;
      const pagado = pago ? Number(pago.monto) || 0 : 0;
      if (!pago || pagado + 0.01 < esperado) todasCompletas = false;
    }
    // si no hay detalle, fallback a conteo
    let estado;
    if (totalEsperado > 0 && totalPagado + 0.01 >= totalEsperado) {
      estado = 'pago_completo';
    } else if (detalleCuotas.length === 0) {
      const pagadasN = pagadas.size;
      estado = pagadasN >= n ? 'pago_completo' : pagadasN === 0 ? 'no_pagado' : 'pago_parcial';
    } else {
      estado = totalPagado > 0 ? 'pago_parcial' : 'no_pagado';
    }
    const spanEstado = document.createElement('span');
    spanEstado.className = `estado-pago-texto ${estado}`;
    spanEstado.textContent = ETIQUETAS_PAGO[estado] || '—';
    spanEstado.title = detalleCuotas.length ? `Esperado $${formatearMoneda(totalEsperado)} · Pagado $${formatearMoneda(totalPagado)}${!todasCompletas && estado !== 'pago_completo' ? ' · cuota incompleta' : ''}` : '';
    tdEstado.appendChild(spanEstado);

    const tdComp = document.createElement('td');
    tdComp.style.textAlign = 'center';
    tdComp.style.whiteSpace = 'nowrap';
    const compsCuotaCount = (a.cuotas || []).filter(c => c.comprobante || c.tieneComprobante).length;
    const badge = document.createElement('span');
    badge.className = compsCuotaCount === n ? 'badge badge-encuentro-si' : compsCuotaCount > 0 ? 'badge badge-pago pago_parcial' : 'badge badge-encuentro-no';
    badge.textContent = `${compsCuotaCount}/${n}`;
    badge.title = `${compsCuotaCount} de ${n} cuotas con comprobante` + (a.comprobante ? ' + 1 encuentro' : '');
    tdComp.appendChild(badge);
    const abonadoLinea = document.createElement('div');
    abonadoLinea.style.fontSize = '0.72rem';
    abonadoLinea.style.marginTop = '2px';
    abonadoLinea.style.fontWeight = '700';
    abonadoLinea.textContent = `$${formatearMoneda(totalPagado)}`;
    abonadoLinea.title = `Total abonado $${formatearMoneda(totalPagado)} de $${formatearMoneda(totalEsperado)}`;
    tdComp.appendChild(abonadoLinea);
    if (a.comprobante) {
      const extra = document.createElement('div');
      extra.style.fontSize = '0.65rem'; extra.style.marginTop = '2px';
      const aLink = document.createElement('a');
      aLink.href = a.encuentroId ? `/api/admin/encuentro/${a.encuentroId}/comprobante` : '#';
      aLink.target = '_blank'; aLink.rel = 'noopener';
      aLink.textContent = 'encuentro 📄';
      aLink.style.fontSize = '0.65rem';
      extra.appendChild(aLink);
      tdComp.appendChild(extra);
    }

    const tdAcc = document.createElement('td');
    tdAcc.rowSpan = 2;
    tdAcc.style.whiteSpace = 'nowrap';
    tdAcc.style.verticalAlign = 'middle';
    const accCol = document.createElement('div');
    accCol.style.display = 'flex';
    accCol.style.flexDirection = 'column';
    accCol.style.gap = '4px';
    accCol.style.alignItems = 'stretch';
    const btnRecordatorio = document.createElement('button');
    btnRecordatorio.type = 'button'; btnRecordatorio.className = 'boton boton-chico'; btnRecordatorio.textContent = '✉ Recordar';
    const prox = proximaCuotaPendiente(a);
    const tieneEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(a.email || ''));
    if (!tieneEmail) {
      btnRecordatorio.disabled = true;
      btnRecordatorio.title = 'Sin email registrado — no se puede enviar recordatorio';
    } else if (!prox) {
      btnRecordatorio.disabled = true;
      btnRecordatorio.title = 'Sin cuotas pendientes';
    } else {
      btnRecordatorio.title = `Enviar recordatorio de cuota ${prox.numero}/${n} ($${formatearMoneda(prox.monto)}) a ${a.email}`;
    }
    btnRecordatorio.addEventListener('click', () => enviarRecordatorioCuota(a, btnRecordatorio));
    const btnEdit = document.createElement('button');
    btnEdit.type = 'button'; btnEdit.className = 'boton boton-chico boton-secundario'; btnEdit.textContent = 'Editar';
    btnEdit.title = 'Editar DNI / plan / tallerista';
    btnEdit.addEventListener('click', () => abrirModalEditarPago(a));
    const btnDel = document.createElement('button');
    btnDel.type = 'button'; btnDel.className = 'boton boton-peligro boton-chico'; btnDel.textContent = 'Eliminar';
    btnDel.title = 'Eliminar registro de pago';
    btnDel.addEventListener('click', async () => {
      if (!confirm(`¿Eliminar registro de pago DNI ${a.dni} - ${a.planNombre}? Se borrarán también sus cuotas.`)) return;
      btnDel.disabled = true;
      const res = await api(`/api/admin/pagos/${a.asistentePlanId}`, { method: 'DELETE' });
      if (!res.ok) mostrarMensaje(mensajePagos, res.data.error || 'No se pudo eliminar.', 'error');
      else { mostrarMensaje(mensajePagos, 'Registro eliminado.', 'ok'); await cargarPagos(); }
      btnDel.disabled = false;
    });
    accCol.appendChild(btnRecordatorio); accCol.appendChild(btnEdit); accCol.appendChild(btnDel);
    tdAcc.appendChild(accCol);

    tr1.append(tdDni, tdNombre, tdEstado, tdAcc);
    tr2.append(tdPlan, tdModo, tdCuotas, tdComp);
    tbody.appendChild(tr1);
    tbody.appendChild(tr2);
  }
}

function proximaCuotaPendiente(a) {
  const n = Number(a.cantidadCuotas) || 1;
  const pagadas = cuotaPagadaSet(a);
  const detalle = Array.isArray(a.cuotasDetalle) ? a.cuotasDetalle : [];
  for (let i = 1; i <= n; i++) {
    if (!pagadas.has(i)) {
      const info = detalle.find((c) => Number(c.numero) === i);
      return { numero: i, monto: info && info.monto != null ? Number(info.monto) : montoCuota(a, i), fecha_tope: (info && info.fecha_tope) || '' };
    }
  }
  return null;
}

async function enviarRecordatorioCuota(a, btn) {
  const prox = proximaCuotaPendiente(a);
  if (!prox) { mostrarMensaje(mensajePagos, 'Sin cuotas pendientes.', 'info'); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(a.email || ''))) { mostrarMensaje(mensajePagos, 'El asistente no tiene un email válido registrado.', 'error'); return; }
  const nombreMostrar = [a.apellido, a.nombre].filter(Boolean).join(', ') || a.dni;
  const detalleVence = prox.fecha_tope ? ` (vence ${formatearFechaTope(prox.fecha_tope)})` : '';
  if (!window.confirm(`¿Enviar recordatorio de cuota ${prox.numero}/${Number(a.cantidadCuotas) || 1} ($${formatearMoneda(prox.monto)}${detalleVence}) a ${nombreMostrar} <${a.email}>?`)) return;
  if (btn) btn.disabled = true;
  mostrarMensaje(mensajePagos, `Enviando recordatorio a ${a.email}…`, 'info');
  try {
    const res = await api(`/api/admin/pagos/${a.asistentePlanId}/recordatorio`, { method: 'POST', body: JSON.stringify({ cuota: prox.numero }) });
    if (!res.ok) {
      mostrarMensaje(mensajePagos, (res.data && res.data.error) || 'No se pudo enviar el recordatorio.', 'error');
    } else {
      const sim = res.data && res.data.simulado ? ' (registrado en log — SMTP no configurado)' : '';
      mostrarMensaje(mensajePagos, `Recordatorio de cuota ${prox.numero} enviado a ${res.data.email || a.email}.${sim}`, 'ok');
    }
  } catch (e) {
    mostrarMensaje(mensajePagos, 'Error de red al enviar el recordatorio.', 'error');
  }
  if (btn) btn.disabled = false;
}

function triggerSubirComprobante(asistente) {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*,application/pdf';
  input.style.display = 'none';
  document.body.appendChild(input);
  input.addEventListener('change', async () => {
    const file = input.files[0];
    document.body.removeChild(input);
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      mostrarMensaje(mensajePagos, 'El archivo supera 8 MB.', 'error');
      return;
    }
    if (!/^(image\/|application\/pdf)/.test(file.type)) {
      mostrarMensaje(mensajePagos, 'Solo se permiten imágenes o PDF.', 'error');
      return;
    }
    mostrarMensaje(mensajePagos, `Subiendo comprobante para DNI ${asistente.dni}…`, 'info');
    const fd = new FormData();
    fd.append('dni', asistente.dni);
    fd.append('comprobante', file);
    try {
      const res = await fetch('/api/admin/pagos/comprobante', { method: 'POST', body: fd, credentials: 'same-origin' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        mostrarMensaje(mensajePagos, data.error || 'No se pudo subir el comprobante.', 'error');
        return;
      }
      mostrarMensaje(mensajePagos, `Comprobante subido para DNI ${asistente.dni}.`, 'ok');
      await cargarPagos();
    } catch (e) {
      mostrarMensaje(mensajePagos, 'Error de red al subir comprobante.', 'error');
    }
  });
  input.click();
}

function triggerSubirComprobanteEncuentro(persona) {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*,application/pdf';
  input.style.display = 'none';
  document.body.appendChild(input);
  input.addEventListener('change', async () => {
    const file = input.files[0];
    document.body.removeChild(input);
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      mostrarMensaje(mensajePanel, 'El archivo supera 8 MB.', 'error');
      return;
    }
    if (!/^(image\/|application\/pdf)/.test(file.type)) {
      mostrarMensaje(mensajePanel, 'Solo se permiten imágenes o PDF.', 'error');
      return;
    }
    mostrarMensaje(mensajePanel, `Subiendo comprobante para ${persona.nombre} ${persona.apellido} (DNI ${persona.dni})…`, 'info');
    const fd = new FormData();
    fd.append('comprobante', file);
    try {
      const res = await fetch(`/api/admin/encuentro/${persona.id}/comprobante`, { method: 'POST', body: fd, credentials: 'same-origin' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        mostrarMensaje(mensajePanel, data.error || 'No se pudo subir el comprobante.', 'error');
        return;
      }
      mostrarMensaje(mensajePanel, `Comprobante subido para DNI ${persona.dni}.`, 'ok');
      await cargarDatos();
      if (subTabInscripcionActiva() === 'encuentro') renderEncuentroPersonas(encuentroPersonas);
      await cargarPagos();
    } catch (e) {
      mostrarMensaje(mensajePanel, 'Error de red al subir comprobante.', 'error');
    }
  });
  input.click();
}

function triggerSubirComprobanteEncuentroDesdeModal(persona) {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*,application/pdf';
  input.style.display = 'none';
  document.body.appendChild(input);
  input.addEventListener('change', async () => {
    const file = input.files[0];
    document.body.removeChild(input);
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      mostrarMensaje(mensajeEncuentroModal, 'El archivo supera 8 MB.', 'error');
      return;
    }
    if (!/^(image\/|application\/pdf)/.test(file.type)) {
      mostrarMensaje(mensajeEncuentroModal, 'Solo se permiten imágenes o PDF.', 'error');
      return;
    }
    mostrarMensaje(mensajeEncuentroModal, `Subiendo comprobante…`, 'info');
    const fd = new FormData();
    fd.append('comprobante', file);
    try {
      const res = await fetch(`/api/admin/encuentro/${persona.id}/comprobante`, { method: 'POST', body: fd, credentials: 'same-origin' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        mostrarMensaje(mensajeEncuentroModal, data.error || 'No se pudo subir el comprobante.', 'error');
        return;
      }
      mostrarMensaje(mensajeEncuentroModal, `Comprobante subido.`, 'ok');
      // actualizar persona en memoria
      persona.comprobante = data.comprobante || 'subido';
      // recargar datos y refrescar modal box
      await cargarDatos();
      const actualizado = (encuentroPersonas || []).find(p => Number(p.id) === Number(persona.id));
      if (actualizado) {
        Object.assign(persona, actualizado);
        // refrescar box del modal
        const box = document.getElementById('encuentroComprobanteBox');
        if (box) {
          box.innerHTML = '';
          if (persona.comprobante) {
            const a = document.createElement('a');
            a.href = `/api/admin/encuentro/${persona.id}/comprobante`;
            a.target = '_blank'; a.rel = 'noopener';
            a.textContent = persona.comprobante_nombre ? `Ver ${persona.comprobante_nombre}` : 'Ver comprobante';
            a.className = 'badge badge-encuentro-si'; a.style.textDecoration = 'none';
            box.appendChild(a);
            const t = document.createElement('span'); t.textContent = ` (${persona.comprobante_tipo || file.type})`; t.style.marginLeft = '0.4rem'; box.appendChild(t);
            const btn = document.createElement('button');
            btn.type = 'button'; btn.className = 'boton boton-chico boton-secundario'; btn.textContent = 'Reemplazar';
            btn.style.marginLeft = '0.6rem'; btn.style.fontSize = '0.75rem'; btn.style.padding = '0.15rem 0.4rem';
            btn.addEventListener('click', () => triggerSubirComprobanteEncuentroDesdeModal(persona));
            box.appendChild(btn);
          }
        }
      }
      if (subTabInscripcionActiva() === 'encuentro') renderEncuentroPersonas(encuentroPersonas);
      await cargarPagos();
    } catch (e) {
      mostrarMensaje(mensajeEncuentroModal, 'Error de red al subir comprobante.', 'error');
    }
  });
  input.click();
}

function triggerSubirComprobanteCuota(asistentePlanId, numero) {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*,application/pdf';
  input.style.display = 'none';
  document.body.appendChild(input);
  input.addEventListener('change', async () => {
    const file = input.files[0];
    document.body.removeChild(input);
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      mostrarMensaje(mensajePagos, 'El archivo supera 8 MB.', 'error');
      return;
    }
    if (!/^(image\/|application\/pdf)/.test(file.type)) {
      mostrarMensaje(mensajePagos, 'Solo se permiten imágenes o PDF.', 'error');
      return;
    }
    if (numero > 3) {
      mostrarMensaje(mensajePagos, 'Máximo 3 comprobantes (3 cuotas).', 'error');
      return;
    }
    mostrarMensaje(mensajePagos, `Subiendo comprobante cuota ${numero}…`, 'info');
    const fd = new FormData();
    fd.append('comprobante', file);
    try {
      const res = await fetch(`/api/admin/pagos/${asistentePlanId}/cuota/${numero}/comprobante`, { method: 'POST', body: fd, credentials: 'same-origin' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        mostrarMensaje(mensajePagos, data.error || 'No se pudo subir el comprobante.', 'error');
        return;
      }
      mostrarMensaje(mensajePagos, `Comprobante cuota ${numero} subido.`, 'ok');
      await cargarPagos();
    } catch (e) {
      mostrarMensaje(mensajePagos, 'Error de red al subir comprobante.', 'error');
    }
  });
  input.click();
}

// ── Modal editar registro de pago (corrige DNI 7x, cambia plan) ──
function abrirModalEditarPago(a) {
  const modal = el('modalEditarPago');
  const inputDni = el('editarPagoDni');
  const selPlan = el('editarPagoPlan');
  const chkTall = el('editarPagoTallerista');
  const hidId = el('editarPagoId');
  if (!modal || !inputDni || !selPlan) return;
  hidId.value = a.asistentePlanId;
  inputDni.value = a.dni;
  // poblar planes
  selPlan.innerHTML = '';
  for (const p of planesPago) {
    const opt = document.createElement('option');
    opt.value = p.id;
    const marca = p.es_tallerista ? ' [Tallerista]' : '';
    opt.textContent = `${p.nombre}${marca} — ${p.cantidad_cuotas} cuota(s)`;
    if (Number(p.id) === Number(a.planId)) opt.selected = true;
    selPlan.appendChild(opt);
  }
  if (chkTall) chkTall.checked = Boolean(a.esTallerista || a.es_tallerista);
  mostrarMensaje(el('mensajeEditarPago'), '', '');
  modal.hidden = false;
  modal.setAttribute('aria-hidden', 'false');
}
function cerrarModalEditarPago() {
  const modal = el('modalEditarPago');
  if (modal) { modal.hidden = true; modal.setAttribute('aria-hidden', 'true'); }
}
if (el('botonCancelarEditarPago')) el('botonCancelarEditarPago').addEventListener('click', cerrarModalEditarPago);
if (el('modalEditarPago')) el('modalEditarPago').addEventListener('click', (e) => { if (e.target === el('modalEditarPago')) cerrarModalEditarPago(); });
if (el('botonGuardarEditarPago')) el('botonGuardarEditarPago').addEventListener('click', async () => {
  const id = el('editarPagoId').value;
  const dni = String(el('editarPagoDni').value || '').replace(/\D/g,'');
  const planId = Number(el('editarPagoPlan').value);
  const esTall = Boolean(el('editarPagoTallerista').checked);
  if (!/^\d{7,8}$/.test(dni)) { mostrarMensaje(el('mensajeEditarPago'), 'DNI inválido (7 u 8 dígitos).', 'error'); return; }
  if (!planId) { mostrarMensaje(el('mensajeEditarPago'), 'Seleccioná un plan.', 'error'); return; }
  el('botonGuardarEditarPago').disabled = true;
  const res = await api(`/api/admin/pagos/${id}`, { method: 'PUT', body: JSON.stringify({ dni, plan_id: planId, es_tallerista: esTall }) });
  if (!res.ok) mostrarMensaje(el('mensajeEditarPago'), res.data.error || 'No se pudo guardar.', 'error');
  else { mostrarMensaje(mensajePagos, 'Registro actualizado.', 'ok'); cerrarModalEditarPago(); await cargarPagos(); }
  el('botonGuardarEditarPago').disabled = false;
});

function abrirModalCuota(a, numero, pagada) {
  cuotaContexto = { asistentePlanId: a.asistentePlanId, numero, pagada };
  const pagoPrevio = a.cuotas.find((c) => c.numero === numero);
  const det = (a.cuotasDetalle || []).find((c) => Number(c.numero) === Number(numero));
  const montoEsperado = det ? Number(det.monto) : montoCuota(a, numero);
  modalCuotaPlanId.value = a.asistentePlanId;
  modalCuotaNumero.value = numero;
  modalCuotaMonto.value = pagada ? (pagoPrevio ? pagoPrevio.monto : montoEsperado) : montoEsperado;
  modalCuotaFecha.value = pagada ? fechaInput(pagoPrevio && pagoPrevio.fecha) : new Intl.DateTimeFormat('en-CA', { timeZone: TZ_SALTA, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const nombre = [a.apellido, a.nombre].filter(Boolean).join(', ') || a.dni;
  const tope = det && det.fecha_tope ? ` · vence ${formatearFechaTope(det.fecha_tope)}` : '';
  modalCuotaInfo.textContent = `${nombre} · Cuota ${numero}/${a.cantidadCuotas}${tope}`;
  document.getElementById('modalCuotaTitulo').textContent = pagada ? 'Editar pago de cuota' : 'Registrar pago de cuota';
  botonGuardarCuota.textContent = pagada ? 'Guardar cambios' : 'Registrar pago';
  if (botonQuitarCuota) botonQuitarCuota.hidden = !pagada;
  modalCuota.hidden = false;
  modalCuota.setAttribute('aria-hidden', 'false');
}

function cerrarModalCuota() {
  modalCuota.hidden = true;
  modalCuota.setAttribute('aria-hidden', 'true');
  cuotaContexto = null;
}

modalCuota.addEventListener('click', (e) => {
  if (e.target === modalCuota) cerrarModalCuota();
});

botonCancelarCuota.addEventListener('click', cerrarModalCuota);

botonGuardarCuota.addEventListener('click', async () => {
  if (!cuotaContexto) return;
  const { asistentePlanId, numero, pagada } = cuotaContexto;
  botonGuardarCuota.disabled = true;
  const res = await api('/api/admin/pagos/cuota', {
    method: 'POST',
    body: JSON.stringify({
      asistente_plan_id: asistentePlanId,
      numero_cuota: numero,
      monto: Number(modalCuotaMonto.value) || 0,
      fecha_pago: modalCuotaFecha.value,
    }),
  });
  if (!res.ok) {
    mostrarMensaje(mensajePagos, res.data.error || (pagada ? 'No se pudo actualizar el pago.' : 'No se pudo registrar el pago.'), 'error');
  } else {
    mostrarMensaje(mensajePagos, pagada ? `Cuota ${numero} actualizada.` : 'Pago de cuota registrado.', 'ok');
    cerrarModalCuota();
    await cargarPagos();
  }
  botonGuardarCuota.disabled = false;
});

botonQuitarCuota?.addEventListener('click', async () => {
  if (!cuotaContexto) return;
  const { asistentePlanId, numero } = cuotaContexto;
  if (!window.confirm(`¿Quitar el pago de la cuota ${numero}?`)) return;
  botonQuitarCuota.disabled = true;
  const res = await api('/api/admin/pagos/cuota', {
    method: 'DELETE',
    body: JSON.stringify({ asistente_plan_id: asistentePlanId, numero_cuota: numero }),
  });
  if (!res.ok) {
    mostrarMensaje(mensajePagos, res.data.error || 'No se pudo quitar el pago.', 'error');
  } else {
    mostrarMensaje(mensajePagos, 'Pago de cuota eliminado.', 'ok');
    cerrarModalCuota();
    await cargarPagos();
  }
  botonQuitarCuota.disabled = false;
});

filtroPagoDni.addEventListener('input', renderPagos);

// ── Export XLSX de asistentes y pagos ───────────────────────────────
el('botonExportarPagos')?.addEventListener('click', async () => {
  const btn = el('botonExportarPagos');
  const textoOriginal = btn.textContent;
  const q = (filtroPagoDni?.value || '').trim();
  btn.disabled = true;
  btn.textContent = 'Generando…';
  try {
    const res = await fetch(`/api/admin/pagos/export/xlsx${q ? `?q=${encodeURIComponent(q)}` : ''}`, {
      credentials: 'same-origin',
      cache: 'no-store',
    });
    if (!res.ok) {
      let msg = 'No se pudo generar el archivo.';
      try { msg = (await res.json()).error || msg; } catch (_) { /* sin cuerpo JSON */ }
      mostrarMensaje(mensajePagos, msg, 'error');
      return;
    }
    const blob = await res.blob();
    const cd = res.headers.get('Content-Disposition') || '';
    const nombre = (cd.match(/filename="([^"]+)"/) || [])[1] || 'pagos-asistentes.xlsx';
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = nombre;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    mostrarMensaje(mensajePagos, `Archivo generado: ${nombre} (${Math.max(1, Math.round(blob.size / 1024))} KB).`, 'ok');
  } catch (e) {
    mostrarMensaje(mensajePagos, `No se pudo exportar: ${e.message || e}`, 'error');
  } finally {
    btn.disabled = false;
    btn.textContent = textoOriginal;
  }
});

// ── Devoluciones a talleristas (100%) y ponentes (50%) ──────────────
const mensajeDevoluciones = el('mensajeDevoluciones');
const tablaDevoluciones = el('tablaDevoluciones');
const filtroDevolucionDni = el('filtroDevolucionDni');
const filtroDevolucionTipo = el('filtroDevolucionTipo');
const resumenDevoluciones = el('resumenDevoluciones');
const totalDevolucion = el('totalDevolucion');

let devolucionesDatos = { filas: [] };

// admin.js define formatearMoneda dos veces y la vigente (la del dashboard) ya
// incluye el signo "$": este helper evita el doble "$" con cualquiera de las dos.
function textoMontoDevolucion(valor) {
  const texto = formatearMoneda(valor);
  return texto.startsWith('$') ? texto : `$${texto}`;
}

async function cargarDevoluciones() {
  const res = await api('/api/admin/pagos/devoluciones');
  if (!res.ok) {
    mostrarMensaje(mensajeDevoluciones, res.data.error || 'No se pudieron cargar las devoluciones.', 'error');
    return;
  }
  devolucionesDatos = res.data || { filas: [] };
  mostrarMensaje(mensajeDevoluciones, '', '');
  renderDevoluciones();
}

function filasDevolucionesVisibles() {
  const q = String(filtroDevolucionDni?.value || '').trim().toLowerCase();
  const tipo = String(filtroDevolucionTipo?.value || '');
  return (devolucionesDatos.filas || []).filter((f) => {
    if (tipo && f.tipo !== tipo) return false;
    if (!q) return true;
    return String(f.dni).toLowerCase().includes(q)
      || String(f.apellido || '').toLowerCase().includes(q)
      || String(f.nombre || '').toLowerCase().includes(q)
      || String(f.nombreCompleto || '').toLowerCase().includes(q);
  });
}

function renderDevoluciones() {
  const tbody = tablaDevoluciones.querySelector('tbody');
  tbody.innerHTML = '';
  const filas = filasDevolucionesVisibles();

  if (filas.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 5;
    td.textContent = 'No hay pagos de talleristas ni ponentes para mostrar.';
    td.style.color = 'var(--color-texto-suave)';
    td.style.textAlign = 'center';
    td.style.padding = '0.9rem';
    tr.appendChild(td);
    tbody.appendChild(tr);
  }

  let pendiente = 0;
  let devuelto = 0;
  let pagado = 0;
  for (const f of filas) {
    const monto = Number(f.montoDevolver) || 0;
    pagado += Number(f.montoPagado) || 0;
    if (f.estado === 'devuelto') devuelto += monto;
    else pendiente += monto;

    const tr = document.createElement('tr');
    const tdDni = document.createElement('td');
    tdDni.className = 'celda-dni';
    tdDni.textContent = f.dni;

    const tdNombre = document.createElement('td');
    tdNombre.style.fontWeight = '600';
    tdNombre.style.textAlign = 'left';
    const nombreLinea = document.createElement('div');
    nombreLinea.textContent = f.nombreCompleto || '—';
    tdNombre.appendChild(nombreLinea);
    const pagadoLinea = document.createElement('div');
    pagadoLinea.textContent = `Pagado: ${textoMontoDevolucion(f.montoPagado)} · ${f.cuotasPagadas || 0} cuota(s)`;
    pagadoLinea.style.fontWeight = '400';
    pagadoLinea.style.fontSize = '0.75rem';
    pagadoLinea.style.color = 'var(--color-texto-suave)';
    tdNombre.appendChild(pagadoLinea);

    const tdMonto = document.createElement('td');
    tdMonto.style.textAlign = 'right';
    tdMonto.style.fontWeight = '700';
    tdMonto.textContent = textoMontoDevolucion(monto);
    const factorLinea = document.createElement('div');
    factorLinea.textContent = f.tipo === 'tallerista' ? '100% de lo pagado' : '50% de lo pagado';
    factorLinea.style.fontWeight = '400';
    factorLinea.style.fontSize = '0.72rem';
    factorLinea.style.color = 'var(--color-texto-suave)';
    tdMonto.appendChild(factorLinea);

    const tdTipo = document.createElement('td');
    tdTipo.style.textAlign = 'center';
    const badge = document.createElement('span');
    badge.className = f.tipo === 'tallerista' ? 'badge badge-tallerista' : 'badge badge-estandar';
    badge.textContent = f.tipo === 'tallerista' ? 'Tallerista' : 'Ponente';
    badge.title = f.tipo === 'tallerista' ? 'Se devuelve el 100% de lo pagado' : 'Se devuelve el 50% de lo pagado';
    tdTipo.appendChild(badge);

    const tdEstado = document.createElement('td');
    tdEstado.style.textAlign = 'center';
    const esDevuelto = f.estado === 'devuelto';
    const btnEstado = document.createElement('button');
    btnEstado.type = 'button';
    btnEstado.className = `estado-devolucion ${esDevuelto ? 'estado-devuelto' : 'estado-pendiente'}`;
    btnEstado.textContent = esDevuelto ? '✓' : '✗';
    btnEstado.title = esDevuelto
      ? `Devuelto${f.devueltoEn ? ` el ${formatearFechaTope(f.devueltoEn)}` : ''}${f.registradoPor ? ` por ${f.registradoPor}` : ''}. Clic para volver a "a devolver".`
      : 'A devolver — clic para marcar como devuelto';
    btnEstado.addEventListener('click', async () => {
      btnEstado.disabled = true;
      const nuevoEstado = esDevuelto ? 'a_devolver' : 'devuelto';
      const res = await api('/api/admin/pagos/devoluciones', {
        method: 'PUT',
        body: JSON.stringify({ dni: f.dni, estado: nuevoEstado }),
      });
      if (!res.ok) {
        mostrarMensaje(mensajeDevoluciones, res.data.error || 'No se pudo actualizar la devolución.', 'error');
      } else {
        mostrarMensaje(mensajeDevoluciones, nuevoEstado === 'devuelto'
          ? `Devolución marcada como devuelta (${textoMontoDevolucion(monto)}).`
          : 'Devolución vuelta a "a devolver".', 'ok');
        await cargarDevoluciones();
      }
      btnEstado.disabled = false;
    });
    tdEstado.appendChild(btnEstado);
    if (f.registradoPor) {
      const detalle = document.createElement('div');
      detalle.textContent = f.registradoPor;
      detalle.style.fontSize = '0.7rem';
      detalle.style.color = 'var(--color-texto-suave)';
      tdEstado.appendChild(detalle);
    }

    tr.append(tdDni, tdNombre, tdMonto, tdTipo, tdEstado);
    tbody.appendChild(tr);
  }

  if (totalDevolucion) totalDevolucion.textContent = textoMontoDevolucion(pendiente);
  if (resumenDevoluciones) {
    resumenDevoluciones.textContent = filas.length
      ? `${filas.length} persona(s) · A devolver: ${textoMontoDevolucion(pendiente)} · Devuelto: ${textoMontoDevolucion(devuelto)} · Total general: ${textoMontoDevolucion(pendiente + devuelto)} · Pagado: ${textoMontoDevolucion(pagado)}`
      : 'Sin resultados.';
  }
}

filtroDevolucionDni?.addEventListener('input', renderDevoluciones);
filtroDevolucionTipo?.addEventListener('change', renderDevoluciones);

// ── Notificaciones a la app móvil ──────────────────────────────────
const mensajeNotificaciones = el('mensajeNotificaciones');
const formNotificacion = el('formNotificacion');
const notifTitulo = el('notifTitulo');
const notifMensaje = el('notifMensaje');
const notifTipo = el('notifTipo');
const notifActiva = el('notifActiva');
const botonGuardarNotif = el('botonGuardarNotif');
const botonCancelarNotif = el('botonCancelarNotif');
const tablaNotificaciones = el('tablaNotificaciones');

const ETIQUETAS_TIPO_NOTIF = { info: 'Info', alerta: 'Alerta', urgente: 'Urgente', recordatorio: 'Recordatorio' };

let notifEditandoId = null;

function formatearFechaCompleta(valor) {
  const d = new Date(valor);
  if (Number.isNaN(d.getTime())) return valor || '';
  return new Intl.DateTimeFormat('es-AR', { timeZone: TZ_SALTA, day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(d).replace(',', '');
}

async function cargarNotificaciones() {
  const res = await api('/api/admin/notificaciones');
  if (!res.ok) {
    mostrarMensaje(mensajeNotificaciones, res.data.error || 'No se pudieron cargar las notificaciones.', 'error');
    return;
  }
  renderNotificaciones(res.data || []);
}

function renderNotificaciones(lista) {
  const tbody = tablaNotificaciones.querySelector('tbody');
  tbody.innerHTML = '';
  if (lista.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 7;
    td.textContent = 'No hay notificaciones creadas.';
    td.style.color = 'var(--color-texto-suave)';
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }
  for (const n of lista) {
    const tr = document.createElement('tr');

    const tdTitulo = document.createElement('td');
    tdTitulo.textContent = n.titulo;
    tdTitulo.style.fontWeight = 'bold';

    const tdTipo = document.createElement('td');
    tdTipo.textContent = ETIQUETAS_TIPO_NOTIF[n.tipo] || n.tipo;
    tdTipo.className = 'notif-tipo-' + (ETIQUETAS_TIPO_NOTIF[n.tipo] ? n.tipo : 'info');

    const tdMensaje = document.createElement('td');
    tdMensaje.textContent = n.mensaje || '';
    tdMensaje.style.whiteSpace = 'normal';

    const tdEstado = document.createElement('td');
    tdEstado.style.textAlign = 'center';
    const checkVisible = document.createElement('input');
    checkVisible.type = 'checkbox';
    checkVisible.checked = Boolean(n.activa);
    checkVisible.title = 'Visible para la app móvil';
    checkVisible.addEventListener('change', async () => {
      checkVisible.disabled = true;
      const res = await api(`/api/admin/notificaciones/${n.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          titulo: n.titulo,
          mensaje: n.mensaje,
          tipo: n.tipo || 'info',
          activa: checkVisible.checked,
        }),
      });
      if (!res.ok) {
        checkVisible.checked = !checkVisible.checked;
        mostrarMensaje(mensajeNotificaciones, res.data.error || 'No se pudo actualizar la notificación.', 'error');
      } else {
        mostrarMensaje(
          mensajeNotificaciones,
          checkVisible.checked ? 'La notificación ya es visible para la app.' : 'La notificación quedó oculta en la app.',
          'ok'
        );
        await cargarNotificaciones();
      }
      checkVisible.disabled = false;
    });
    tdEstado.appendChild(checkVisible);

    const tdFecha = document.createElement('td');
    tdFecha.textContent = n.creado_en_texto || formatearFechaCompleta(n.creado_en);

    const tdUsuario = document.createElement('td');
    tdUsuario.textContent = n.creado_por || '—';

    const tdAcciones = document.createElement('td');
    const cont = document.createElement('div');
    cont.className = 'acciones-fila';
    const btnEditar = document.createElement('button');
    btnEditar.type = 'button';
    btnEditar.className = 'boton boton-chico';
    btnEditar.textContent = 'Editar';
    btnEditar.addEventListener('click', () => editarNotificacion(n));
    const btnLeidos = document.createElement('button');
    btnLeidos.type = 'button';
    btnLeidos.className = 'boton boton-chico';
    btnLeidos.textContent = 'Leídos';
    btnLeidos.title = 'Ver quién leyó (username + fecha)';
    btnLeidos.addEventListener('click', async () => {
      btnLeidos.disabled = true; btnLeidos.textContent = '…';
      const r = await api(`/api/admin/notificaciones/${n.id}/leidos`);
      if (!r.ok) { mostrarMensaje(mensajeNotificaciones, r.data.error || 'No se pudo cargar leídos', 'error'); }
      else {
        const lista = Array.isArray(r.data) ? r.data : [];
        if (!lista.length) mostrarMensaje(mensajeNotificaciones, `Nadie leyó "${n.titulo}" aún.`, 'info');
        else {
          const txt = lista.map(x=> `${x.usuario}${x.nombre?` (${x.nombre})`:''} · ${x.rol||''} · ${formatearFechaCompleta(x.leido_en)}`.trim()).join('\n');
          mostrarMensaje(mensajeNotificaciones, `${lista.length} leyeron "${n.titulo}":\n${txt}`, 'ok');
        }
      }
      btnLeidos.disabled = false; btnLeidos.textContent = 'Leídos';
    });
    const btnEliminar = document.createElement('button');
    btnEliminar.type = 'button';
    btnEliminar.className = 'boton boton-peligro boton-chico';
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.addEventListener('click', () => eliminarNotificacion(n));
    cont.appendChild(btnEditar);
    cont.appendChild(btnLeidos);
    cont.appendChild(btnEliminar);
    tdAcciones.appendChild(cont);

    tr.append(tdTitulo, tdTipo, tdMensaje, tdEstado, tdFecha, tdUsuario, tdAcciones);
    tbody.appendChild(tr);
  }
}

function editarNotificacion(n) {
  notifEditandoId = n.id;
  notifTitulo.value = n.titulo;
  notifMensaje.value = n.mensaje;
  notifTipo.value = n.tipo || 'info';
  notifActiva.checked = Boolean(n.activa);
  botonGuardarNotif.textContent = 'Guardar cambios';
  botonCancelarNotif.hidden = false;
  el('vistaNotificaciones').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function resetFormNotificacion() {
  notifEditandoId = null;
  formNotificacion.reset();
  notifTipo.value = 'info';
  notifActiva.checked = true;
  botonCancelarNotif.hidden = true;
  botonGuardarNotif.textContent = 'Publicar notificación';
}

async function eliminarNotificacion(n) {
  if (!window.confirm(`¿Eliminar la notificación "${n.titulo}"?`)) return;
  const res = await api(`/api/admin/notificaciones/${n.id}`, { method: 'DELETE' });
  if (!res.ok) {
    mostrarMensaje(mensajeNotificaciones, res.data.error || 'No se pudo eliminar.', 'error');
  } else {
    mostrarMensaje(mensajeNotificaciones, 'Notificación eliminada.', 'ok');
    await cargarNotificaciones();
  }
}

formNotificacion.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    titulo: notifTitulo.value.trim(),
    mensaje: notifMensaje.value.trim(),
    tipo: notifTipo.value,
    activa: notifActiva.checked,
  };
  if (!payload.titulo || !payload.mensaje) {
    mostrarMensaje(mensajeNotificaciones, 'Completá título y mensaje.', 'error');
    return;
  }
  botonGuardarNotif.disabled = true;
  const res = notifEditandoId
    ? await api(`/api/admin/notificaciones/${notifEditandoId}`, { method: 'PUT', body: JSON.stringify(payload) })
    : await api('/api/admin/notificaciones', { method: 'POST', body: JSON.stringify(payload) });
  if (!res.ok) {
    mostrarMensaje(mensajeNotificaciones, res.data.error || 'No se pudo guardar la notificación.', 'error');
  } else {
    mostrarMensaje(
      mensajeNotificaciones,
      notifEditandoId ? 'Notificación actualizada.' : 'Notificación publicada. La app la verá al sincronizar.',
      'ok'
    );
    resetFormNotificacion();
    await cargarNotificaciones();
  }
  botonGuardarNotif.disabled = false;
});

botonCancelarNotif.addEventListener('click', resetFormNotificacion);

// ── Asignaciones (admin/superior) ─────────────────────────────────
const formAsignacion = el('formAsignacion');
const asignacionOperador = el('asignacionOperador');
const asignacionTaller = el('asignacionTaller');
const asignacionDia = el('asignacionDia');
const botonGuardarAsignacion = el('botonGuardarAsignacion');
const botonCancelarAsignacion = el('botonCancelarAsignacion');
const mensajeAsignaciones = el('mensajeAsignaciones');
let asignacionEditandoId = null;

function dosPalabras(titulo) {
  const p = String(titulo||'').trim().split(/\s+/);
  if (p.length<=2) return p.join(' ');
  return p.slice(0,2).join(' ') + '...';
}
function formatearDia(dia) {
  const m = String(dia||'').slice(0,10).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? `${m[3]}-${m[2]}-${m[1]}` : String(dia||'').slice(0,10);
}
async function poblarAsignacionSelects() {
  try {
    const [uRes, tRes] = await Promise.all([api('/api/admin/usuarios'), api('/api/admin/talleres')]);
    if (asignacionOperador) {
      asignacionOperador.innerHTML = '<option value="">Seleccioná operador</option>';
      const ops = (uRes.ok && Array.isArray(uRes.data) ? uRes.data : []).filter(u=>u.rol==='operador' && u.activo);
      for (const o of ops) {
        const opt=document.createElement('option'); opt.value=o.username; opt.textContent=`${o.username} — ${o.nombre||''}`.trim(); asignacionOperador.appendChild(opt);
      }
    }
    if (asignacionTaller) {
      asignacionTaller.innerHTML = '<option value="">Seleccioná taller</option>';
      const lista = tRes.ok && Array.isArray(tRes.data) ? tRes.data : [];
      for (const t of lista) {
        const opt=document.createElement('option'); opt.value=t.id; opt.textContent=`${t.nombre} — ${t.fecha||''} ${t.hora||''}`.trim(); opt.dataset.fecha=t.fecha||''; asignacionTaller.appendChild(opt);
      }
      asignacionTaller.onchange = () => {
        const sel = asignacionTaller.options[asignacionTaller.selectedIndex];
        const f = sel?.dataset?.fecha || '';
        const m = String(f).match(/^(\d{4}-\d{2}-\d{2})/);
        if (m) asignacionDia.value = m[1];
      };
    }
  } catch(_) {}
}
async function cargarAsignacionesAdmin() {
  if (!el('vistaAsignaciones') || el('vistaAsignaciones').hidden) { /* aún no visible, igual poblar selects */ }
  await poblarAsignacionSelects();
  const res = await api('/api/admin/asignaciones');
  if (!res.ok) { mostrarMensaje(mensajeAsignaciones, res.data.error || 'No se pudieron cargar asignaciones', 'error'); return; }
  renderAsignacionesAdmin(res.data || []);
}
function renderAsignacionesAdmin(lista) {
  const tbody = document.querySelector('#tablaAsignaciones tbody');
  if (!tbody) return;
  tbody.innerHTML = '';
  if (!lista.length) {
    const tr=document.createElement('tr'); const td=document.createElement('td'); td.colSpan=2; td.textContent='Sin asignaciones vigentes'; td.style.color='var(--color-texto-suave)'; tr.appendChild(td); tbody.appendChild(tr); return;
  }
  for (const a of lista) {
    const tr=document.createElement('tr');
    const tdMain=document.createElement('td');
    const operador = a.operador_username || a.operador || '—';
    const tituloFull = a.taller_nombre || a.taller || `Taller ${a.taller_id}`;
    const tituloCorto = dosPalabras(tituloFull);
    const diaFmt = formatearDia(a.dia);
    const por = a.creado_por || 'admin';
    tdMain.textContent = `${operador} -> ${tituloCorto} ${diaFmt} - por ${por}`;
    tdMain.title = `${operador} -> ${tituloFull} ${diaFmt} - por ${por}`;
    const tdAcc=document.createElement('td');
    const wrap=document.createElement('div'); wrap.className='acciones-fila';
    const btnEdit=document.createElement('button'); btnEdit.type='button'; btnEdit.className='boton boton-chico'; btnEdit.textContent='Editar';
    btnEdit.addEventListener('click', ()=>{ asignacionEditandoId=a.id; if(asignacionOperador) asignacionOperador.value=operador; if(asignacionTaller) asignacionTaller.value=String(a.taller_id); if(asignacionDia) asignacionDia.value=String(a.dia||'').slice(0,10); botonGuardarAsignacion.textContent='Guardar'; botonCancelarAsignacion.hidden=false; });
    const btnDel=document.createElement('button'); btnDel.type='button'; btnDel.className='boton boton-peligro boton-chico'; btnDel.textContent='Eliminar';
    btnDel.addEventListener('click', async ()=>{ if(!window.confirm(`¿Eliminar asignación ${operador} -> ${tituloCorto}?`)) return; btnDel.disabled=true; const r=await api(`/api/admin/asignaciones/${a.id}`,{method:'DELETE'}); if(!r.ok) mostrarMensaje(mensajeAsignaciones, r.data.error||'No se pudo eliminar','error'); else { mostrarMensaje(mensajeAsignaciones,'Asignación eliminada','ok'); await cargarAsignacionesAdmin(); } btnDel.disabled=false; });
    wrap.appendChild(btnEdit); wrap.appendChild(btnDel); tdAcc.appendChild(wrap);
    tr.appendChild(tdMain); tr.appendChild(tdAcc); tbody.appendChild(tr);
  }
}
if (formAsignacion) {
  formAsignacion.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const payload={ operador: String(asignacionOperador.value||'').trim(), tallerId: Number(asignacionTaller.value), dia: String(asignacionDia.value||'').trim() };
    if(!payload.operador || !payload.tallerId || !/^\d{4}-\d{2}-\d{2}$/.test(payload.dia)){ mostrarMensaje(mensajeAsignaciones,'Completá operador, taller y día','error'); return; }
    botonGuardarAsignacion.disabled=true;
    const res = asignacionEditandoId ? await api(`/api/admin/asignaciones/${asignacionEditandoId}`,{method:'PUT', body:JSON.stringify(payload)}) : await api('/api/admin/asignaciones',{method:'POST', body:JSON.stringify(payload)});
    if(!res.ok) mostrarMensaje(mensajeAsignaciones, res.data.error||'No se pudo guardar','error');
    else { mostrarMensaje(mensajeAsignaciones, asignacionEditandoId?'Asignación actualizada':'Asignación creada','ok'); formAsignacion.reset(); asignacionEditandoId=null; botonGuardarAsignacion.textContent='Asignar'; botonCancelarAsignacion.hidden=true; await cargarAsignacionesAdmin(); }
    botonGuardarAsignacion.disabled=false;
  });
}
if (botonCancelarAsignacion) botonCancelarAsignacion.addEventListener('click', ()=>{ formAsignacion.reset(); asignacionEditandoId=null; botonGuardarAsignacion.textContent='Asignar'; botonCancelarAsignacion.hidden=true; });

// ── Dashboard (solo frontend) ───────────────────────────────────
function formatearMoneda(valor) {
  const n = Number(valor) || 0;
  return n.toLocaleString('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 });
}

async function cargarDashboard() {
  const resumen = el('resumenDashboard');
  const kpiInscritosValor = el('kpiInscriptosValor');
  const kpiInscriptosSub = el('kpiInscriptosSub');
  const kpiTalleresValor = el('kpiTalleresValor');
  const kpiTalleresSub = el('kpiTalleresSub');
  const kpiTalleresBar = el('kpiTalleresBar');
  const kpiRecaudadoValor = el('kpiRecaudadoValor');
  const kpiRecaudadoSub = el('kpiRecaudadoSub');
  if (resumen) resumen.textContent = 'Cargando…';
  if (kpiInscriptosValor) kpiInscriptosValor.textContent = '—';
  if (kpiTalleresValor) kpiTalleresValor.textContent = '—';
  if (kpiRecaudadoValor) kpiRecaudadoValor.textContent = '—';

  const [tRes, iRes, pRes, aRes, eRes] = await Promise.all([
    api('/api/admin/talleres'),
    api('/api/admin/inscripciones'),
    api('/api/admin/pagos'),
    api('/api/admin/asistentes'),
    api('/api/admin/encuentro'),
  ]);

  // --- KPI 1: Inscriptos en general (DNI únicos inscriptos a talleres) ---
  // Fuente única: /api/admin/asistentes — mismo número que Gestión de Menús,
  // Asistentes y Acreditaciones (el listado del encuentro se muestra aparte en KPI 2).
  let totalGeneral = 0;
  if (aRes.ok && Array.isArray(aRes.data)) {
    totalGeneral = aRes.data.length;
  } else if (iRes.ok && Array.isArray(iRes.data)) {
    totalGeneral = new Set(iRes.data.map((x) => String(x.dni))).size;
  } else if (eRes && eRes.ok && eRes.data && typeof eRes.data.total === 'number') {
    totalGeneral = Number(eRes.data.total) || 0;
  } else if (eRes && eRes.ok && Array.isArray(eRes.data.personas)) {
    totalGeneral = eRes.data.personas.length;
  }
  // fallback: si no hay asistentes/inscripciones, usar el encuentro
  if (totalGeneral === 0 && iRes.ok && Array.isArray(iRes.data)) {
    totalGeneral = new Set(iRes.data.map((x) => String(x.dni))).size;
  }
  const totalInscripciones = iRes.ok && Array.isArray(iRes.data) ? iRes.data.length : 0;
  // Del total (95 = 83 con taller + 12 solo-encuentro sin taller): cuántos tienen taller.
  // Fuente: /api/admin/asistentes (cantidad_talleres); fallback a DISTINCT de inscripciones.
  let conTallerTotal = 0;
  if (aRes.ok && Array.isArray(aRes.data)) {
    conTallerTotal = aRes.data.filter((a) => Number(a.cantidad_talleres || 0) > 0).length;
  } else if (iRes.ok && Array.isArray(iRes.data)) {
    conTallerTotal = new Set(iRes.data.map((x) => String(x.dni))).size;
  }
  const sinTallerTotal = Math.max(0, totalGeneral - conTallerTotal);
  if (kpiInscriptosValor) kpiInscriptosValor.textContent = String(totalGeneral);
  if (kpiInscriptosSub) kpiInscriptosSub.textContent = `${conTallerTotal} con taller · ${sinTallerTotal} sin taller (total ${totalGeneral})`;

  // --- KPI 2: Inscriptos a talleres / faltantes (sobre total general) - unifica 2-partes ---
  let cupoTotal = 0;
  let totalSlots = 0;
  let talleresParaKpi = [];
  if (tRes.ok && Array.isArray(tRes.data)) {
    const mapa = new Map();
    for (const t of tRes.data) {
      const key = t.pareja_id ? Number(t.pareja_id) : Number(t.id);
      const nombreBase = String(t.nombre || '').replace(/\s*\(\d+°\s*parte\)\s*/gi, '').trim();
      if (!mapa.has(key)) {
        mapa.set(key, { id: key, nombre: nombreBase || t.nombre, cupo: Number(t.cupo) || 0, inscriptos: Number(t.inscriptos) || 0 });
      } else {
        const cur = mapa.get(key);
        // cupo se controla unificado (tomar el del bloque principal)
        cur.inscriptos = Math.max(cur.inscriptos, Number(t.inscriptos) || 0);
      }
    }
    talleresParaKpi = [...mapa.values()];
    for (const t of talleresParaKpi) {
      cupoTotal += t.cupo;
      totalSlots += t.inscriptos;
    }
  }
  // conTallerTotal = personas con al menos un taller (83: DISTINCT en inscripciones).
  // totalGeneral = universo completo (95: con taller + solo-encuentro sin taller).
  const asistentesConTaller = conTallerTotal;
  // KPI 2: base = listado del encuentro (79 = 67 con taller + 12 sin taller).
  // KPI 2: base = listado del encuentro (con y sin taller). No se mezcla con el
  // total de inscriptos (82) para no comparar dos universos distintos.
  let encuentroConTaller = 0;
  let encuentroSin = 0;
  let encuentroTotal = 0;
  if (eRes && eRes.ok && Array.isArray(eRes.data?.personas)) {
    encuentroConTaller = eRes.data.personas.filter((p) => p.tiene_talleres).length;
    encuentroTotal = typeof eRes.data.total === 'number' ? eRes.data.total : eRes.data.personas.length;
    encuentroSin = Math.max(0, encuentroTotal - encuentroConTaller);
  } else {
    encuentroTotal = totalGeneral;
    encuentroConTaller = asistentesConTaller;
    encuentroSin = Math.max(0, totalGeneral - asistentesConTaller);
  }
  const pctInscriptosTalleres = encuentroTotal > 0 ? Math.round((encuentroConTaller / encuentroTotal) * 100) : 0;
  if (kpiTalleresValor) {
    kpiTalleresValor.textContent = `${encuentroConTaller} / ${encuentroSin}`;
    kpiTalleresValor.title = 'Click para filtrar faltantes en Importadas del encuentro';
  }
  const kpiTalleresCard = el('kpiTalleres');
  if (kpiTalleresCard) {
    kpiTalleresCard.style.cursor = 'pointer';
    kpiTalleresCard.title = 'Click para ver sin taller en Importadas del encuentro';
  }
  if (kpiTalleresSub) kpiTalleresSub.textContent = encuentroTotal > 0
    ? `${encuentroConTaller} de ${encuentroTotal} con taller · ${encuentroSin} sin taller · ${pctInscriptosTalleres}%`
    : `${encuentroConTaller} con taller`;
  if (kpiTalleresBar) kpiTalleresBar.style.width = `${Math.min(100, pctInscriptosTalleres)}%`;
  // sub de KPI 1: cruce entre universo total (95) y listado del encuentro (79)
  if (kpiInscriptosSub && totalGeneral > 0) {
    const extraNoEncuentro = Math.max(0, asistentesConTaller - encuentroConTaller);
    let texto = `${totalGeneral} total · ${conTallerTotal} con taller · ${sinTallerTotal} sin taller`;
    if (extraNoEncuentro > 0) texto += ` · ${extraNoEncuentro} solo inscriptos (fuera del encuentro)`;
    kpiInscriptosSub.textContent = texto;
    kpiInscriptosSub.title = extraNoEncuentro > 0
      ? `Hay ${extraNoEncuentro} DNIs inscriptos a talleres que no figuran en el listado del encuentro.`
      : '';
  }

  // --- KPI 3: Monto recaudado / faltante (según cuotas faltantes) ---
  let recaudado = 0;
  let totalEsperado = 0;
  if (pRes.ok && Array.isArray(pRes.data)) {
    for (const ap of pRes.data) {
      totalEsperado += Number(ap.montoTotal) || 0;
      const cuotas = Array.isArray(ap.cuotas) ? ap.cuotas : [];
      for (const c of cuotas) {
        recaudado += Number(c.monto) || 0;
      }
    }
  }
  const faltante = Math.max(0, totalEsperado - recaudado);
  if (kpiRecaudadoValor) kpiRecaudadoValor.textContent = formatearMoneda(recaudado);
  if (kpiRecaudadoSub) kpiRecaudadoSub.textContent = `Recaudado ${formatearMoneda(recaudado)} · Falta ${formatearMoneda(faltante)}`;

  if (resumen) {
    const pagTxt = pRes.ok ? 'pagos ok' : 'pagos no disponible';
    resumen.textContent = `Actualizado: ${new Date().toLocaleString('es-AR', { timeZone: TZ_SALTA })} · ${pagTxt}`;
  }

  // --- Ranking ---
  renderRankingTalleres(talleresParaKpi);

  // --- Últimos 5 ---
  const inscripciones = iRes.ok && Array.isArray(iRes.data) ? iRes.data : [];
  renderUltimos5(inscripciones);
}

// KPI Inscriptos a talleres / Faltantes: click filtra sin taller en Importadas del encuentro
(function initKpiTalleresClick() {
  const card = el('kpiTalleres');
  if (!card) return;
  card.addEventListener('click', () => {
    cambiarVista('inscripciones');
    activarSubTabInscripcion('encuentro');
    const sel = el('filtroEncuentroEstado');
    if (sel) sel.value = 'sin_taller';
    // asegurar que encuentroPersonas esté cargado; si no, forzar render cuando llegue
    renderEncuentroPersonas(encuentroPersonas);
    // resaltar filtro visualmente
    if (sel) {
      sel.style.outline = '2px solid var(--color-primario)';
      setTimeout(() => { sel.style.outline = ''; }, 1200);
    }
    // scroll al listado filtrado
    const anchor = el('subInscripcionesEncuentro');
    if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
})();

function renderRankingTalleres(talleres) {
  const cont = el('rankingTalleres');
  const sub = el('rankingSub');
  if (!cont) return;
  cont.innerHTML = '';
  if (!Array.isArray(talleres) || talleres.length === 0) {
    cont.innerHTML = '<div class="ranking-empty">No hay talleres cargados.</div>';
    if (sub) sub.textContent = 'Sin datos';
    return;
  }
  const ordenados = [...talleres].sort((a, b) => Number(a.inscriptos) - Number(b.inscriptos)).slice(0, 5);
  const max = Math.max(...ordenados.map((t) => Number(t.inscriptos) || 0), 1);
  if (sub) sub.textContent = `Top 5 de menor a mayor ocupación · ${talleres.length} talleres`;
  for (const t of ordenados) {
    const ins = Number(t.inscriptos) || 0;
    const cupo = Number(t.cupo) || 0;
    const pct = Math.round((ins / max) * 100);
    const pctCupo = cupo > 0 ? Math.round((ins / cupo) * 100) : 0;
    const row = document.createElement('div');
    row.className = 'ranking-row';
    const label = document.createElement('div');
    label.className = 'ranking-label';
    label.textContent = t.nombre || '—';
    label.title = t.nombre || '';
    const meta = document.createElement('div');
    meta.className = 'ranking-meta';
    meta.textContent = cupo ? `${ins}/${cupo} · ${pctCupo}%` : `${ins} inscriptos`;
    const barWrap = document.createElement('div');
    barWrap.className = 'ranking-bar-wrap';
    const bar = document.createElement('div');
    bar.className = 'ranking-bar';
    bar.style.width = `${pct}%`;
    if (pctCupo >= 90) bar.style.background = 'var(--color-error)';
    else if (pctCupo >= 70) bar.style.background = '#f59e0b';
    barWrap.appendChild(bar);
    row.append(label, meta, barWrap);
    cont.appendChild(row);
  }
}

function renderUltimos5(inscripciones) {
  const tbody = document.querySelector('#tablaUltimos5 tbody');
  if (!tbody) return;
  tbody.innerHTML = '';
  if (!Array.isArray(inscripciones) || inscripciones.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 5;
    td.textContent = 'No hay inscripciones.';
    td.style.color = 'var(--color-texto-suave)';
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }
  // DNI únicos: tomar los 5 más recientes por persona
  const porDni = new Map();
  const ordenadas = [...inscripciones].sort((a, b) => {
    const da = new Date(a.creado_en || 0).getTime();
    const db = new Date(b.creado_en || 0).getTime();
    return db - da;
  });
  for (const row of ordenadas) {
    const dni = String(row.dni || '').trim();
    if (!dni) continue;
    if (!porDni.has(dni)) porDni.set(dni, row);
    if (porDni.size >= 5) break;
  }
  // si no hay suficientes DNI únicos, completar con ordenadas (evita vacío)
  const ultimos = [...porDni.values()];
  if (ultimos.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 5;
    td.textContent = 'No hay inscripciones.';
    td.style.color = 'var(--color-texto-suave)';
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }
  for (const i of ultimos) {
    // agréga todos los talleres de ese DNI si existen
    const filasDni = inscripciones.filter((r) => String(r.dni) === String(i.dni));
    const talleres = [...new Set(filasDni.map((r) => r.taller).filter(Boolean))].join(', ');
    const tr = document.createElement('tr');
    const tdDni = document.createElement('td');
    tdDni.className = 'celda-dni';
    tdDni.textContent = i.dni || '—';
    const tdNombre = document.createElement('td');
    tdNombre.textContent = `${i.apellido || ''} ${i.nombre || ''}`.trim() || `${i.nombre || ''} ${i.apellido || ''}`.trim() || '—';
    const tdTaller = document.createElement('td');
    tdTaller.textContent = talleres || i.taller || '—';
    tdTaller.title = talleres || i.taller || '';
    const tdPago = document.createElement('td');
    const spanPago = document.createElement('span');
    const estado = i.estado_pago || 'no_pagado';
    const iconMap = { pago_completo: '✓', pago_parcial: '⚠', no_pagado: '✕' };
    const icon = iconMap[estado] || '•';
    spanPago.className = `estado-pago-texto ${estado}`;
    spanPago.textContent = `${icon} ${ETIQUETAS_PAGO[estado] || estado}`;
    tdPago.appendChild(spanPago);
    const tdHora = document.createElement('td');
    tdHora.textContent = i.creado_en ? formatearFecha(i.creado_en) : '—';
    tdHora.title = i.creado_en ? String(i.creado_en) : '';
    tr.append(tdDni, tdNombre, tdTaller, tdPago, tdHora);
    tbody.appendChild(tr);
  }
}

(async () => {
  try {
    const resVersion = await fetch('/api/version', { credentials: 'include' });
    if (resVersion.ok) {
      const datosVersion = await resVersion.json();
      if (datosVersion && datosVersion.version) {
        el('versionApp').textContent = datosVersion.version;
        const vF = el('versionAppFooter');
        if (vF) vF.textContent = datosVersion.version;
      }
    }
  } catch (_e) {
    /* la versión es informativa */
  }
  const res = await api('/api/admin/perfil');
  if (res.ok) {
    miSesion = {
      usuario: res.data.usuario,
      nombre: res.data.nombre,
      rol: res.data.rol,
      perm_acreditacion: Boolean(res.data.perm_acreditacion),
      perm_certificados: Boolean(res.data.perm_certificados ?? true),
    };
    await cargarDatos();
  } else {
    mostrarLogin();
  }
})();

// ── Certificados ────────────────────────────────────────────────────────
let certElegibles = [];
let certEmitidos = [];
let certEmitidosPagina = 1;
let certEmitidosTotal = 0;
let certEmitidosTotalPaginas = 1;
const CERT_EMITIDOS_LIMIT = 50;
let certPonentesCache = [];

async function cargarCertificados() {
  await Promise.all([cargarCertAsistentesElegibles(), cargarCertEmitidos(), cargarCertPonentesLista()]);
  await cargarCertFirmas();
}

async function cargarCertFirmas() {
  const r = await api('/api/admin/certificados/config');
  if (r.ok) {
    const c = r.data;
    const e1n = el('certFirma1Nombre'); if (e1n) e1n.value = c.firma1_nombre || '';
    const e1c = el('certFirma1Cargo'); if (e1c) e1c.value = c.firma1_cargo || '';
    const e2n = el('certFirma2Nombre'); if (e2n) e2n.value = c.firma2_nombre || '';
    const e2c = el('certFirma2Cargo'); if (e2c) e2c.value = c.firma2_cargo || '';
    const a1 = el('certAval1'); if (a1) a1.value = c.aval1 || '';
    const a2 = el('certAval2'); if (a2) a2.value = c.aval2 || '';
    const a3 = el('certAval3'); if (a3) a3.value = c.aval3 || '';
    const a4 = el('certAval4'); if (a4) a4.value = c.aval4 || '';
    const est = el('certConfigEstado'); if (est) est.textContent = '';
  }
}

async function cargarCertAsistentesElegibles() {
  const resumen = el('resumenCertAsistentes');
  if (resumen) resumen.textContent = 'Cargando…';
  const r = await api('/api/admin/certificados/elegibles');
  if (!r.ok) { if (resumen) resumen.textContent = r.data.error || 'No se pudo cargar.'; return; }
  certElegibles = r.data || [];
  renderCertAsistentes();
}

function renderCertAsistentes() {
  const tbody = document.querySelector('#tablaCertAsistentes tbody');
  if (!tbody) return;
  tbody.innerHTML = '';
  const q = (el('buscarCertAsistente')?.value || '').trim().toLowerCase();
  const filtro = el('filtroCertElegible')?.value || '';
  const visibles = certElegibles.filter(a => {
    const coincideQ = !q || String(a.dni||'').includes(q) || String(a.apellido||'').toLowerCase().includes(q) || String(a.nombre||'').toLowerCase().includes(q) || `${a.nombre||''} ${a.apellido||''}`.toLowerCase().includes(q);
    if (!coincideQ) return false;
    if (filtro==='elegible' && !a.elegible) return false;
    if (filtro==='no_elegible' && a.elegible) return false;
    return true;
  });
  const resumen = el('resumenCertAsistentes');
  if (resumen) resumen.textContent = `Asistentes con asistencias cargadas: ${visibles.length} de ${certElegibles.length} · Elegibles (ingreso+egreso completos): ${certElegibles.filter(a=>a.elegible).length}`;
  if (visibles.length===0) {
    const tr=document.createElement('tr');const td=document.createElement('td');td.colSpan=6;td.textContent=(q||filtro)?'Sin resultados para el filtro.':'Ningún asistente con asistencias cargadas.';td.style.color='var(--color-texto-suave)';tr.appendChild(td);tbody.appendChild(tr);return;
  }
  for (const a of visibles) {
    // ── Fila principal (siempre visible, compacta) ──
    const tr=document.createElement('tr');
    tr.className='fila-principal';
    tr.dataset.dni=a.dni;

    const tdDni=document.createElement('td');tdDni.className='celda-dni';tdDni.textContent=a.dni;
    const tdNombre=document.createElement('td');tdNombre.textContent=`${a.apellido||''}, ${a.nombre||''}`.replace(/^,\s*/,''); tdNombre.style.fontWeight='600';

    const tdEstado=document.createElement('td');
    const badge=document.createElement('span'); badge.className=`badge ${a.elegible?'badge-encuentro-si':'badge-encuentro-no'}`; badge.textContent=a.elegible?'✓ Elegible':'✕ No'; tdEstado.appendChild(badge);

    const tdAcc=document.createElement('td');tdAcc.style.width='140px';tdAcc.style.whiteSpace='nowrap';
    const btnExpandir=document.createElement('button'); btnExpandir.type='button'; btnExpandir.className='btn-expandir'; btnExpandir.textContent='▶';
    btnExpandir.title='Ver talleres y asistencia';
    btnExpandir.addEventListener('click', (ev)=>{
      ev.stopPropagation();
      const detalle = tr.nextElementSibling;
      const estaMostrando = detalle && detalle.classList.contains('mostrar');
      if (estaMostrando) { detalle.classList.remove('mostrar'); btnExpandir.textContent='▶'; btnExpandir.classList.remove('expandido'); }
      else { detalle.classList.add('mostrar'); btnExpandir.textContent='▼'; btnExpandir.classList.add('expandido'); }
    });

    const btnGen=document.createElement('button'); btnGen.type='button'; btnGen.className='boton boton-chico'; btnGen.textContent='Generar cert';
    btnGen.disabled = !a.elegible;
    btnGen.title = a.elegible? 'Generar certificado de asistencia' : (a.motivo || 'Falta ingreso+egreso en algún taller');
    btnGen.addEventListener('click', async ()=>{
      btnGen.disabled=true;
      const r = await api('/api/admin/certificados/generar',{method:'POST', body: JSON.stringify({ tipo:'asistente', dni: a.dni })});
      if (!r.ok) { mostrarMensaje(el('mensajeCertificados'), r.data.error||'No se pudo generar', 'error'); if (r.data.asistencias) console.log(r.data); }
      else { mostrarMensaje(el('mensajeCertificados'), `Certificado ${r.data.codigo} generado para ${a.apellido}, ${a.nombre}`, 'ok'); await cargarCertEmitidos(); }
      btnGen.disabled = !a.elegible;
    });
    tdAcc.append(btnExpandir, btnGen);
    tr.append(tdDni, tdNombre, tdEstado, tdAcc);
    tbody.appendChild(tr);

    // ── Fila de detalle (oculta por defecto) ──
    const trDet=document.createElement('tr');
    trDet.className='fila-detalle';
    trDet.dataset.dni=a.dni;
    const tdDet=document.createElement('td');
    tdDet.colSpan=6;
    tdDet.className='celda-detalle';

    const detTit=document.createElement('div'); detTit.className='detalle-titulo'; detTit.textContent='Talleres y asistencia';
    tdDet.appendChild(detTit);

    const asist = a.asistencias||[];
    if (!asist.length) {
      const vacio=document.createElement('div'); vacio.className='detalle-item'; vacio.textContent = a.motivo || 'Sin asistencias cargadas'; vacio.style.color='var(--color-texto-suave)';
      tdDet.appendChild(vacio);
    } else {
      for (const t of asist) {
        const linea=document.createElement('div'); linea.className='detalle-item';
        const ok=t.completo;
        const estadoHtml = ok
          ? '<span class="detalle-ok">✓ ingreso+egreso</span>'
          : `<span class="${t.tieneIngreso?'detalle-ok':'detalle-no'}">${t.tieneIngreso?'✓':'✕'}</span> ingreso / <span class="${t.tieneEgreso?'detalle-ok':'detalle-no'}">${t.tieneEgreso?'✓':'✕'}</span> egreso`;
        linea.innerHTML = `<strong>${escapeHtml(t.taller||'')}</strong>: ${estadoHtml}`;
        tdDet.appendChild(linea);
      }
      if (a.faltantes && a.faltantes.length) {
        const falt=document.createElement('div'); falt.className='detalle-item'; falt.style.color='#b00020'; falt.style.marginTop='6px';
        falt.textContent = `Faltantes: ${a.faltantes.join(', ')}`;
        tdDet.appendChild(falt);
      }
    }
    trDet.appendChild(tdDet);
    tbody.appendChild(trDet);
  }
}

async function cargarCertPonentesLista() {
  const resumen = el('resumenCertPonentes');
  if (resumen) resumen.textContent='Cargando…';
  const r = await api('/api/admin/ponentes');
  if (!r.ok) { if (resumen) resumen.textContent=r.data.error||'No se pudo cargar'; return; }
  certPonentesCache = r.data||[];
  renderCertPonentes();
}

function renderCertPonentes() {
  const tbody=document.querySelector('#tablaCertPonentes tbody');
  if(!tbody) return;
  tbody.innerHTML='';
  const q=(el('buscarCertPonente')?.value||'').trim().toLowerCase();
  const filtroTipo = (el('filtroCertPonenteTipo')?.value || '').trim();
  const visibles = certPonentesCache.filter(p=>{
    if(q && !(String(p.nombre||'').toLowerCase().includes(q) || String(p.titulo||'').toLowerCase().includes(q))) return false;
    if(filtroTipo && String(p.tipo||'')!==filtroTipo) return false;
    return true;
  });
  const resumen=el('resumenCertPonentes'); if(resumen) resumen.textContent=`Ponentes: ${visibles.length} de ${certPonentesCache.length}`;
  if(visibles.length===0){ const tr=document.createElement('tr');const td=document.createElement('td');td.colSpan=5;td.textContent=(q||filtroTipo)?'Sin resultados':'No hay ponentes';td.style.color='var(--color-texto-suave)';tr.appendChild(td);tbody.appendChild(tr);return; }
  for(const p of visibles){
    const tr=document.createElement('tr');
    const tdNombre=document.createElement('td');tdNombre.textContent=p.nombre; tdNombre.style.fontWeight='600';
    const tdTipo=document.createElement('td');const badge=document.createElement('span');badge.className=`ponente-badge badge-${p.tipo}`;badge.textContent=p.tipo==='taller'?'Taller':(p.tipo==='conversatorio'?'Conversatorio':'Ponencia');tdTipo.appendChild(badge);
    const tdTitulo=document.createElement('td');tdTitulo.textContent=p.titulo||'—';tdTitulo.style.fontSize='0.82rem';
    const tdDia=document.createElement('td');const slots=[];slots.push(`Día ${p.dia??1} · ${escapeHtml(p.horario||'—')}`);if(p.dia2) slots.push(`Día ${p.dia2} · ${escapeHtml(p.horario2||'—')}`);tdDia.innerHTML=slots.join('<br>');tdDia.style.fontSize='0.82rem';
    const tdAcc=document.createElement('td');const btn=document.createElement('button');btn.type='button';btn.className='boton boton-chico';
    // Diferenciación automática taller/ponencia según tipo asociado a la persona
    const tipoAuto = String(p.tipo||'').toLowerCase()==='taller' ? 'tallerista' : 'ponente';
    btn.textContent= tipoAuto==='tallerista' ? 'Cert. taller' : 'Cert. ponencia';
    btn.title = `Generará: presentando ${tipoAuto==='tallerista'?'el taller':'la ponencia'}`;
    btn.addEventListener('click', async()=>{
      btn.disabled=true;
      const r=await api('/api/admin/certificados/generar',{method:'POST', body: JSON.stringify({ tipo: tipoAuto, ponenteId: p.id })});
      if(!r.ok) mostrarMensaje(el('mensajeCertificados'), r.data.error||'No se pudo generar','error');
      else { mostrarMensaje(el('mensajeCertificados'), `Certificado ${r.data.codigo} (${tipoAuto}) para ${p.nombre}`,'ok'); await cargarCertEmitidos(); }
      btn.disabled=false;
    });tdAcc.appendChild(btn);
    tr.append(tdNombre,tdTipo,tdTitulo,tdDia,tdAcc);tbody.appendChild(tr);
  }
}

async function cargarCertEmitidos(opts = {}){
  const irAPagina = Number.isInteger(opts.pagina) ? opts.pagina : certEmitidosPagina;
  const append = opts.append === true;
  if (!append) certEmitidosPagina = irAPagina;
  const offset = (certEmitidosPagina - 1) * CERT_EMITIDOS_LIMIT;
  const resumen=el('resumenCertEmitidos'); if(resumen) resumen.textContent='Cargando…';
  const r=await api(`/api/admin/certificados?page=${certEmitidosPagina}&limit=${CERT_EMITIDOS_LIMIT}`);
  if(!r.ok){ if(resumen) resumen.textContent=r.data.error||'No se pudo cargar'; return; }
  const data = r.data || {};
  // Soporta tanto el nuevo objeto {certificados,total,...} como un array legacy
  const paginaData = Array.isArray(data) ? data : (data.certificados || []);
  const total = Array.isArray(data) ? paginaData.length : (Number(data.total) || 0);
  const totalPaginas = Array.isArray(data) ? 1 : (Number(data.totalPaginas) || 1);
  certEmitidosTotal = total;
  certEmitidosTotalPaginas = Math.max(1, totalPaginas);
  // Ajustar si la página pedida quedó vacía (por borrado) y hay páginas previas
  if (!append && paginaData.length === 0 && certEmitidosPagina > 1) {
    certEmitidosPagina = Math.max(1, certEmitidosTotalPaginas);
    return cargarCertEmitidos();
  }
  if (!append) { certEmitidos = paginaData; }
  else { certEmitidos = certEmitidos.concat(paginaData); }
  const tbody=document.querySelector('#tablaCertEmitidos tbody'); if(!tbody) return;
  if (!append) tbody.innerHTML='';
  const enviados = certEmitidos.filter(c=>Number(c.envios_email)>0).length;
  const mostrarDesde = (certEmitidosPagina - 1) * CERT_EMITIDOS_LIMIT + 1;
  const mostrarHasta = Math.min(mostrarDesde - 1 + paginaData.length, total);
  if(resumen) resumen.textContent=`Emitidos: ${total} · Página ${certEmitidosPagina} de ${certEmitidosTotalPaginas} (mostrando ${mostrarDesde}-${mostrarHasta}) · Enviados: ${enviados}`;
  renderPaginacionCertEmitidos();
  if(total===0){ const tr=document.createElement('tr');const td=document.createElement('td');td.colSpan=8;td.textContent='Aún no se emitieron certificados.';td.style.color='var(--color-texto-suave)';tr.appendChild(td);tbody.appendChild(tr);return; }
  for(const c of (append ? paginaData : certEmitidos)){
    // ── Fila principal (compacta) ──
    const tr=document.createElement('tr');
    tr.className='fila-principal';
    tr.dataset.codigo=c.codigo;

    const tdCodigo=document.createElement('td');tdCodigo.textContent=c.codigo;tdCodigo.style.fontFamily='monospace';tdCodigo.style.fontWeight='700';
    const tdTipo=document.createElement('td');const badge=document.createElement('span');badge.className='badge badge-alim '+c.tipo;badge.textContent=c.tipo;tdTipo.appendChild(badge);
    const tdNombre=document.createElement('td');tdNombre.textContent=`${c.apellido}, ${c.nombre}`.replace(/^,\s*/,''); tdNombre.style.fontWeight='600';
    const tdDni=document.createElement('td');tdDni.textContent=c.dni|| (c.ponente_id?`Ponente #${c.ponente_id}`:'—');tdDni.className='celda-dni';
    const tdEmitido=document.createElement('td');tdEmitido.textContent=c.creado_en? formatearFecha(c.creado_en):'—';tdEmitido.style.fontSize='0.78rem';tdEmitido.title=String(c.creado_en||'');
    const tdEnvio=document.createElement('td');tdEnvio.style.fontSize='0.78rem';tdEnvio.style.whiteSpace='nowrap';
    const nEnvios=Number(c.envios_email)||0;
    if(nEnvios>0){
      tdEnvio.textContent=`✓ ${nEnvios}`;
      tdEnvio.className='encuentro-si';
      const fUlt=c.ultimo_envio_en? formatearFecha(c.ultimo_envio_en):'';
      tdEnvio.title=`${nEnvios} envío${nEnvios===1?'':'s'}${fUlt?` · último: ${fUlt}`:''}${c.email?` · ${c.email}`:''}`;
    } else { tdEnvio.textContent='—';tdEnvio.style.color='var(--color-texto-suave)'; }

    const tdExp=document.createElement('td');tdExp.style.width='30px';tdExp.style.textAlign='center';
    const btnExpandir=document.createElement('button'); btnExpandir.type='button'; btnExpandir.className='btn-expandir'; btnExpandir.textContent='▶';
    btnExpandir.title='Ver detalle';
    btnExpandir.addEventListener('click', (ev)=>{
      ev.stopPropagation();
      const detalle = tr.nextElementSibling;
      const estaMostrando = detalle && detalle.classList.contains('mostrar');
      if (estaMostrando) { detalle.classList.remove('mostrar'); btnExpandir.textContent='▶'; btnExpandir.classList.remove('expandido'); }
      else { detalle.classList.add('mostrar'); btnExpandir.textContent='▼'; btnExpandir.classList.add('expandido'); }
    });
    tdExp.appendChild(btnExpandir);

    const tdAcc=document.createElement('td');tdAcc.style.width='150px';tdAcc.style.whiteSpace='nowrap';
    const cont=document.createElement('div');cont.className='acciones-fila';
    const aPdf=document.createElement('a');aPdf.href=`/api/admin/certificados/${encodeURIComponent(c.codigo)}/pdf`;aPdf.target='_blank';aPdf.textContent='PDF';aPdf.className='boton boton-chico';
    const aQr=document.createElement('a');aQr.href=`/api/admin/certificados/${encodeURIComponent(c.codigo)}/qr.png`;aQr.target='_blank';aQr.textContent='QR';aQr.className='boton boton-chico';
    const btnVerif=document.createElement('button');btnVerif.type='button';btnVerif.className='boton boton-secundario boton-chico';btnVerif.textContent='Verificar';btnVerif.addEventListener('click', async()=>{
      const vr=await fetch(`/api/certificados/verificar/${encodeURIComponent(c.codigo)}`);
      const jd=await vr.json().catch(()=>({}));
      if(jd.valido) alert(`✓ Válido\n${c.codigo} – ${c.nombre} ${c.apellido} (${c.tipo})\nFirma elect.: ${jd.firmaValida?'válida':'INVÁLIDA'}\nEmitido: ${c.creado_en}`);
      else alert('No válido: '+ (jd.error||'desconocido'));
    });
    const btnDel=document.createElement('button');btnDel.type='button';btnDel.className='boton boton-peligro boton-chico';btnDel.textContent='Eliminar';btnDel.addEventListener('click', async()=>{
      if(!confirm(`¿Eliminar certificado ${c.codigo}?`)) return;
      btnDel.disabled=true;
      const rr=await api(`/api/admin/certificados/${c.id}`,{method:'DELETE'});
      if(!rr.ok) mostrarMensaje(el('mensajeCertificados'), rr.data.error||'No se pudo eliminar','error');
      else { mostrarMensaje(el('mensajeCertificados'), 'Eliminado','ok'); await cargarCertEmitidos({pagina: certEmitidosPagina}); }
      btnDel.disabled=false;
    });
    const btnEnviar=document.createElement('button');btnEnviar.type='button';btnEnviar.className='boton boton-chico';btnEnviar.textContent='Enviar';btnEnviar.title='Enviar por email (PDF adjunto) y WhatsApp si hay teléfono';
    btnEnviar.addEventListener('click', async()=>{
      const emailSugerido = c.email || '';
      const email = window.prompt(`Email para enviar el certificado ${c.codigo} (${c.apellido}, ${c.nombre}):`, emailSugerido);
      if (email === null) return;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email||'').trim())) { mostrarMensaje(el('mensajeCertificados'), 'Ingresá un email válido para enviar el certificado.', 'error'); return; }
      btnEnviar.disabled=true;
      const rr=await api(`/api/admin/certificados/${encodeURIComponent(c.codigo)}/enviar`,{method:'POST', body: JSON.stringify({ email: String(email).trim() })});
      if(!rr.ok) mostrarMensaje(el('mensajeCertificados'), rr.data.error||'No se pudo enviar','error');
      else {
        const partes=[];
        if (rr.data.emailEnviado) partes.push(`email a ${rr.data.email}`);
        if (rr.data.whatsappEnviado) partes.push('WhatsApp');
        if (rr.data.simulado) partes.push('[SIMULADO: SMTP no configurado, registrado en log]');
        mostrarMensaje(el('mensajeCertificados'), `Certificado ${c.codigo} enviado${partes.length ? ': ' + partes.join(' + ') : ''}${rr.data.envios_email?` (envío n° ${rr.data.envios_email})`:''}`, 'ok');
        await cargarCertEmitidos({pagina: certEmitidosPagina});
      }
      btnEnviar.disabled=false;
    });
    cont.append(aPdf, aQr, btnVerif, btnEnviar, btnDel); tdAcc.appendChild(cont);
    tr.append(tdCodigo,tdTipo,tdNombre,tdDni,tdEmitido,tdEnvio,tdExp,tdAcc); tbody.appendChild(tr);

    // ── Fila de detalle (colapsable) ──
    const trDet=document.createElement('tr');
    trDet.className='fila-detalle';
    trDet.dataset.codigo=c.codigo;
    const tdDet=document.createElement('td');
    tdDet.colSpan=8;
    tdDet.className='celda-detalle';

    const detTit=document.createElement('div'); detTit.className='detalle-titulo'; detTit.textContent='Detalle';
    tdDet.appendChild(detTit);

    const det=c.detalle||{};
    let detalleTexto='—';
    if(c.tipo==='asistente' && det.talleres) detalleTexto=det.talleres.map(t=>t.taller||t.nombre).join(', ');
    else if(det.titulo) detalleTexto=det.titulo;

    const detItem=document.createElement('div'); detItem.className='detalle-item'; detItem.textContent=detalleTexto; detItem.title=detalleTexto;
    tdDet.appendChild(detItem);

    if(c.hash_firma){
      const hashItem=document.createElement('div'); hashItem.className='detalle-item';
      hashItem.innerHTML = `<strong>Firma electrónica:</strong> <span style="font-family:monospace; font-size:0.78rem; word-break:break-all;">${escapeHtml(c.hash_firma)}</span>`;
      tdDet.appendChild(hashItem);
    }
    trDet.appendChild(tdDet);
    tbody.appendChild(trDet);
  }
}

function renderPaginacionCertEmitidos(){
  const cont = el('paginacionCertEmitidos'); if(!cont) return;
  cont.innerHTML='';
  const total = certEmitidosTotal;
  const pagina = certEmitidosPagina;
  const totalPaginas = certEmitidosTotalPaginas;
  const btnAnt = document.createElement('button');
  btnAnt.type='button'; btnAnt.className='boton boton-secundario boton-chico'; btnAnt.textContent='‹ Anterior';
  btnAnt.disabled = pagina <= 1;
  btnAnt.addEventListener('click', ()=> cargarCertEmitidos({pagina: pagina-1}));
  const btnSig = document.createElement('button');
  btnSig.type='button'; btnSig.className='boton boton-secundario boton-chico'; btnSig.textContent='Siguiente ›';
  btnSig.disabled = pagina >= totalPaginas;
  btnSig.addEventListener('click', ()=> cargarCertEmitidos({pagina: pagina+1}));
  const info = document.createElement('span');
  info.style.fontSize='0.85rem'; info.style.margin='0 0.5rem';
  info.textContent = total>0 ? `Página ${pagina} de ${totalPaginas} (${total} certificado${total===1?'':'os'})` : 'Sin certificados';
  cont.appendChild(btnAnt);
  cont.appendChild(info);
  cont.appendChild(btnSig);
}

// eventos certificados
el('botonActualizarCertAsistentes')?.addEventListener('click', cargarCertAsistentesElegibles);
el('buscarCertAsistente')?.addEventListener('input', renderCertAsistentes);
el('filtroCertElegible')?.addEventListener('change', renderCertAsistentes);
el('botonExpandirTodoAsistentes')?.addEventListener('click', ()=>{
  document.querySelectorAll('#tablaCertAsistentes tr.fila-detalle').forEach(r=>r.classList.add('mostrar'));
  document.querySelectorAll('#tablaCertAsistentes .btn-expandir').forEach(b=>{b.textContent='▼';b.classList.add('expandido');});
});
el('botonColapsarTodoAsistentes')?.addEventListener('click', ()=>{
  document.querySelectorAll('#tablaCertAsistentes tr.fila-detalle').forEach(r=>r.classList.remove('mostrar'));
  document.querySelectorAll('#tablaCertAsistentes .btn-expandir').forEach(b=>{b.textContent='▶';b.classList.remove('expandido');});
});
el('botonExpandirTodoCertEmitidos')?.addEventListener('click', ()=>{
  document.querySelectorAll('#tablaCertEmitidos tr.fila-detalle').forEach(r=>r.classList.add('mostrar'));
  document.querySelectorAll('#tablaCertEmitidos .btn-expandir').forEach(b=>{b.textContent='▼';b.classList.add('expandido');});
});
el('botonColapsarTodoCertEmitidos')?.addEventListener('click', ()=>{
  document.querySelectorAll('#tablaCertEmitidos tr.fila-detalle').forEach(r=>r.classList.remove('mostrar'));
  document.querySelectorAll('#tablaCertEmitidos .btn-expandir').forEach(b=>{b.textContent='▶';b.classList.remove('expandido');});
});
el('botonActualizarCertPonentes')?.addEventListener('click', cargarCertPonentesLista);
el('buscarCertPonente')?.addEventListener('input', renderCertPonentes);
el('filtroCertPonenteTipo')?.addEventListener('change', renderCertPonentes);
el('botonActualizarCertEmitidos')?.addEventListener('click', () => cargarCertEmitidos({pagina: 1}));
el('botonGuardarCertConfig')?.addEventListener('click', async ()=>{
  const btn=el('botonGuardarCertConfig');
  const est=el('certConfigEstado');
  btn.disabled=true; if(est) est.textContent='Guardando…';
  const payload={
    certificado_firma1_nombre: el('certFirma1Nombre')?.value.trim()||'',
    certificado_firma1_cargo: el('certFirma1Cargo')?.value.trim()||'',
    certificado_firma2_nombre: el('certFirma2Nombre')?.value.trim()||'',
    certificado_firma2_cargo: el('certFirma2Cargo')?.value.trim()||'',
    certificado_aval1: el('certAval1')?.value.trim()||'',
    certificado_aval2: el('certAval2')?.value.trim()||'',
    certificado_aval3: el('certAval3')?.value.trim()||'',
    certificado_aval4: el('certAval4')?.value.trim()||'',
  };
  const f1=el('certFirma1Imagen')?.files[0];
  const f2=el('certFirma2Imagen')?.files[0];
  async function toB64(file){ return new Promise((res,rej)=>{ const r=new FileReader(); r.onload=()=>res(r.result); r.onerror=rej; r.readAsDataURL(file); }); }
  if(f1) payload.firma1_imagen_base64 = await toB64(f1);
  if(f2) payload.firma2_imagen_base64 = await toB64(f2);
  const r=await api('/api/admin/certificados/config',{method:'PUT', body: JSON.stringify(payload)});
  if(!r.ok){ mostrarMensaje(el('mensajeCertificados'), r.data.error||'No se pudo guardar config','error'); if(est) est.textContent='Error'; }
  else { if(est) est.textContent='Guardado ✓'; el('certFirma1Imagen').value=''; el('certFirma2Imagen').value=''; setTimeout(()=>{if(est) est.textContent='';},2500); }
  btn.disabled=false;
});
el('botonCertTalleristaDni')?.addEventListener('click', async ()=>{
  const dni=String(el('certTalleristaDni')?.value||'').replace(/\D/g,'');
  if(!/^\d{7,8}$/.test(dni)){ mostrarMensaje(el('mensajeCertificados'),'DNI inválido','error'); return; }
  const btn=el('botonCertTalleristaDni'); btn.disabled=true;
  const r=await api('/api/admin/certificados/generar',{method:'POST', body: JSON.stringify({ tipo:'tallerista', dni })});
  if(!r.ok) mostrarMensaje(el('mensajeCertificados'), r.data.error||'No se pudo generar','error');
  else { mostrarMensaje(el('mensajeCertificados'), `Certificado tallerista ${r.data.codigo} generado`,'ok'); await cargarCertEmitidos(); el('certTalleristaDni').value=''; }
  btn.disabled=false;
});
document.querySelectorAll('#subTabsCertificados .sub-tab').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    for(const b of document.querySelectorAll('#subTabsCertificados .sub-tab')) b.classList.toggle('activo', b===btn);
    const sub=btn.dataset.sub;
    el('subCertAsistentes').hidden = sub!=='asistentes';
    el('subCertPonentes').hidden = sub!=='ponentes';
    el('subCertEmitidos').hidden = sub!=='emitidos';
    if(sub==='emitidos') cargarCertEmitidos();
    if(sub==='asistentes') cargarCertAsistentesElegibles();
    if(sub==='ponentes') cargarCertPonentesLista();
  });
});

// ── Auspiciantes ("Nos Acompañan") ─────────────────────────────────────
async function cargarAuspiciantes() {
  const tbody = el('tablaAuspiciantes')?.querySelector('tbody');
  const resumen = el('resumenAuspiciantes');
  if (!tbody) return;
  tbody.innerHTML = '<tr><td colspan="3" class="cargando">Cargando…</td></tr>';
  const res = await api('/api/admin/auspiciantes');
  if (!res.ok) {
    tbody.innerHTML = '';
    mostrarMensaje(el('mensajeAuspiciantes'), res.data.error || 'No se pudieron cargar los auspiciantes.', 'error');
    return;
  }
  const filas = Array.isArray(res.data) ? res.data : [];
  if (resumen) resumen.textContent = filas.length ? `${filas.length} auspiciante(s)` : 'Todavía no hay auspiciantes cargados.';
  tbody.innerHTML = '';
  for (const a of filas) {
    const tr = document.createElement('tr');
    const tdImg = document.createElement('td');
    tdImg.style.textAlign = 'center';
    if (a.imagen) {
      const img = document.createElement('img');
      img.src = a.imagen;
      img.alt = a.nombre || 'Auspiciante';
      img.style.cssText = 'width:60px;height:50px;object-fit:contain;background:#fff;border:1px solid var(--color-borde);border-radius:8px;';
      tdImg.appendChild(img);
    } else tdImg.textContent = '—';
    const tdNom = document.createElement('td');
    tdNom.textContent = a.nombre || '—';
    const tdAcc = document.createElement('td');
    tdAcc.style.textAlign = 'center';
    const btnDel = document.createElement('button');
    btnDel.type = 'button';
    btnDel.className = 'boton boton-peligro boton-chico';
    btnDel.textContent = 'Eliminar';
    btnDel.addEventListener('click', () => eliminarAuspiciante(a.id, a.nombre));
    tdAcc.appendChild(btnDel);
    tr.append(tdImg, tdNom, tdAcc);
    tbody.appendChild(tr);
  }
}

async function eliminarAuspiciante(id, nombre) {
  if (!window.confirm(`¿Eliminar el auspiciante "${nombre || 'sin nombre'}"? Esta acción no se puede deshacer.`)) return;
  const res = await api(`/api/admin/auspiciantes/${id}`, { method: 'DELETE' });
  if (!res.ok) {
    mostrarMensaje(el('mensajeAuspiciantes'), res.data.error || 'No se pudo eliminar.', 'error');
    return;
  }
  mostrarMensaje(el('mensajeAuspiciantes'), 'Auspiciante eliminado.', 'ok');
  await cargarAuspiciantes();
}

el('formAuspiciante')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const inputNombre = el('auspicianteNombre');
  const inputImg = el('auspicianteImagen');
  const btn = el('botonGuardarAuspiciante');
  const file = inputImg?.files?.[0];
  if (!file) { mostrarMensaje(el('mensajeAuspiciantes'), 'Seleccioná una imagen.', 'error'); return; }
  if (!/^image\//.test(file.type)) { mostrarMensaje(el('mensajeAuspiciantes'), 'Solo se permiten archivos de imagen.', 'error'); return; }
  if (file.size > 10 * 1024 * 1024) { mostrarMensaje(el('mensajeAuspiciantes'), 'La imagen supera los 10 MB.', 'error'); return; }
  const fd = new FormData();
  fd.append('nombre', inputNombre?.value || '');
  fd.append('imagen', file);
  if (btn) { btn.disabled = true; btn.textContent = 'Cargando…'; }
  try {
    const r = await fetch('/api/admin/auspiciantes', { method: 'POST', body: fd, credentials: 'same-origin' });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) { mostrarMensaje(el('mensajeAuspiciantes'), data.error || 'No se pudo cargar el auspiciante.', 'error'); return; }
    mostrarMensaje(el('mensajeAuspiciantes'), 'Auspiciante cargado.', 'ok');
    if (inputNombre) inputNombre.value = '';
    if (inputImg) inputImg.value = '';
    await cargarAuspiciantes();
  } catch (_) {
    mostrarMensaje(el('mensajeAuspiciantes'), 'No se pudo conectar con el servidor.', 'error');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = 'Cargar auspiciante'; }
  }
});
el('botonActualizarAuspiciantes')?.addEventListener('click', () => cargarAuspiciantes());

// ── Materiales por taller (texto libre + envío por mail) ───────────────
let materialesData = [];
let materialTallerId = null;
let materialDestinatarios = 0;

function poblarFiltroMaterialTaller() {
  const sel = el('buscarMaterialTaller');
  if (!sel) return;
  const actual = sel.value || '';
  sel.innerHTML = '';
  const optTodos = document.createElement('option');
  optTodos.value = '';
  optTodos.textContent = 'Todos';
  sel.appendChild(optTodos);
  for (const t of materialesData) {
    const opt = document.createElement('option');
    opt.value = String(t.taller_id);
    opt.textContent = `${t.nombre || 'Sin nombre'}${t.disertante ? ` — ${t.disertante}` : ''}`;
    sel.appendChild(opt);
  }
  if (actual && materialesData.some((t) => String(t.taller_id) === actual)) sel.value = actual;
}

function materialesFiltrados() {
  const q = (el('buscarMaterialTaller')?.value || '').trim();
  const estado = (el('filtroMaterialEstado')?.value || '').trim();
  return materialesData.filter((t) => {
    if (estado === 'con' && !t.tiene_materiales) return false;
    if (estado === 'sin' && t.tiene_materiales) return false;
    if (!q) return true;
    return String(t.taller_id) === q;
  });
}

async function cargarMateriales() {
  const tbody = el('tablaMateriales')?.querySelector('tbody');
  if (!tbody) return;
  tbody.innerHTML = '<tr><td colspan="5" class="cargando">Cargando…</td></tr>';
  const res = await api('/api/admin/materiales');
  if (!res.ok) {
    tbody.innerHTML = '';
    mostrarMensaje(el('mensajeMateriales'), res.data.error || 'No se pudieron cargar los talleres.', 'error');
    return;
  }
  materialesData = Array.isArray(res.data) ? res.data : [];
  poblarFiltroMaterialTaller();
  renderMateriales();
}

function renderMateriales() {
  const tbody = el('tablaMateriales')?.querySelector('tbody');
  if (!tbody) return;
  const filas = materialesFiltrados();
  const resumen = el('resumenMateriales');
  if (resumen) {
    const con = materialesData.filter((t) => t.tiene_materiales).length;
    resumen.textContent = `${materialesData.length} taller(es) · ${con} con materiales` + (filas.length !== materialesData.length ? ` · mostrando ${filas.length}` : '');
  }
  tbody.innerHTML = '';
  if (!filas.length) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 5;
    td.textContent = materialesData.length ? 'Sin resultados para el filtro.' : 'No hay talleres cargados.';
    td.style.color = 'var(--color-texto-suave)';
    td.style.textAlign = 'center';
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }
  for (const t of filas) {
    const tr = document.createElement('tr');
    const tdNom = document.createElement('td');
    tdNom.textContent = t.nombre || '—';
    if (t.disertante) { const d = document.createElement('div'); d.style.fontSize = '0.78rem'; d.style.color = 'var(--color-texto-suave)'; d.textContent = t.disertante; tdNom.appendChild(d); }
    const tdFh = document.createElement('td');
    tdFh.textContent = [t.fecha ? formatearFecha(t.fecha) : '', t.hora || ''].filter(Boolean).join(' · ') || '—';
    tdFh.style.whiteSpace = 'nowrap';
    const tdIns = document.createElement('td');
    tdIns.style.textAlign = 'center';
    const nIns = Number(t.inscriptos ?? 0);
    const cupoT = Number(t.cupo ?? 0);
    if (cupoT > 0 && nIns > cupoT) {
      const b = document.createElement('span');
      b.className = 'sobre-cupo';
      b.textContent = `${nIns} (cupo ${cupoT})`;
      b.title = 'Por arriba del cupo: se notifica a todos los inscriptos igual';
      tdIns.appendChild(b);
    } else {
      tdIns.textContent = cupoT > 0 ? `${nIns}/${cupoT}` : String(nIns);
    }
    const tdMat = document.createElement('td');
    if (t.tiene_materiales) {
      const b = document.createElement('span');
      b.className = 'badge badge-encuentro-si';
      b.textContent = '✓ Cargados';
      b.title = t.materiales;
      tdMat.appendChild(b);
    } else {
      const b = document.createElement('span');
      b.className = 'badge badge-encuentro-no';
      b.textContent = 'Sin cargar';
      tdMat.appendChild(b);
    }
    const tdAcc = document.createElement('td');
    tdAcc.style.textAlign = 'center';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'boton boton-secundario boton-chico';
    btn.textContent = 'Gestionar';
    btn.addEventListener('click', () => abrirModalMaterial(t.taller_id));
    tdAcc.appendChild(btn);
    tr.append(tdNom, tdFh, tdIns, tdMat, tdAcc);
    tbody.appendChild(tr);
  }
}

async function abrirModalMaterial(tallerId) {
  materialTallerId = tallerId;
  materialDestinatarios = 0;
  el('materialTexto').value = '';
  el('materialTallerInfo').textContent = 'Cargando…';
  mostrarMensaje(el('mensajeMaterialModal'), '', '');
  el('modalMaterial').hidden = false;
  el('modalMaterial').setAttribute('aria-hidden', 'false');
  const res = await api(`/api/admin/talleres/${tallerId}/materiales`);
  if (!res.ok) {
    mostrarMensaje(el('mensajeMaterialModal'), res.data.error || 'No se pudo cargar.', 'error');
    el('materialTallerInfo').textContent = '';
    return;
  }
  el('materialTexto').value = res.data.materiales || '';
  materialDestinatarios = Number(res.data.destinatarios) || 0;
  el('materialTallerInfo').textContent = `"${res.data.taller || ''}" · ${materialDestinatarios} inscripto(s) con email potencial`;
  el('botonEnviarMaterial').textContent = `Enviar a inscriptos (${materialDestinatarios})`;
}

function cerrarModalMaterial() {
  el('modalMaterial').hidden = true;
  el('modalMaterial').setAttribute('aria-hidden', 'true');
  materialTallerId = null;
}

el('buscarMaterialTaller')?.addEventListener('change', () => {
  renderMateriales();
  const id = (el('buscarMaterialTaller')?.value || '').trim();
  if (id) abrirModalMaterial(Number(id));
});
el('filtroMaterialEstado')?.addEventListener('change', renderMateriales);
el('botonActualizarMateriales')?.addEventListener('click', () => cargarMateriales());
el('botonCerrarMaterial')?.addEventListener('click', cerrarModalMaterial);
el('botonCancelarMaterial')?.addEventListener('click', cerrarModalMaterial);

el('botonGuardarMaterial')?.addEventListener('click', async () => {
  if (!materialTallerId) return;
  const btn = el('botonGuardarMaterial');
  const texto = el('materialTexto').value || '';
  btn.disabled = true;
  try {
    const res = await api(`/api/admin/talleres/${materialTallerId}/materiales`, {
      method: 'PUT',
      body: JSON.stringify({ materiales: texto }),
    });
    if (!res.ok) { mostrarMensaje(el('mensajeMaterialModal'), res.data.error || 'No se pudo guardar.', 'error'); return; }
    mostrarMensaje(el('mensajeMaterialModal'), 'Materiales guardados.', 'ok');
    await cargarMateriales();
  } catch (_) {
    mostrarMensaje(el('mensajeMaterialModal'), 'No se pudo conectar con el servidor.', 'error');
  } finally {
    btn.disabled = false;
  }
});

el('botonEnviarMaterial')?.addEventListener('click', async () => {
  if (!materialTallerId) return;
  const texto = (el('materialTexto').value || '').trim();
  if (!texto) { mostrarMensaje(el('mensajeMaterialModal'), 'Cargá y guardá los materiales antes de enviar.', 'error'); return; }
  if (!window.confirm(`¿Enviar los materiales por correo a ${materialDestinatarios} inscripto(s)?`)) return;
  const btn = el('botonEnviarMaterial');
  btn.disabled = true;
  btn.textContent = 'Enviando…';
  try {
    // Guardar por las dudas antes de enviar
    await api(`/api/admin/talleres/${materialTallerId}/materiales`, {
      method: 'PUT',
      body: JSON.stringify({ materiales: el('materialTexto').value || '' }),
    });
    const res = await api(`/api/admin/talleres/${materialTallerId}/materiales/enviar`, { method: 'POST' });
    if (!res.ok) { mostrarMensaje(el('mensajeMaterialModal'), res.data.error || 'No se pudo enviar.', 'error'); return; }
    const d = res.data || {};
    if (d.simulado) {
      mostrarMensaje(el('mensajeMaterialModal'), `SMTP no configurado: envío SIMULADO a ${d.validos} destinatario(s). Ver logs/emails.log.`, 'error');
    } else {
      const det = (d.fallidos && d.fallidos.length) ? ` · Fallaron: ${d.fallidos.map((f) => f.email).join(', ')}` : '';
      mostrarMensaje(el('mensajeMaterialModal'), `Enviado a ${d.enviados}/${d.validos} (${d.sinEmail || 0} sin email válido omitidos)${det}.`, 'ok');
    }
    await cargarMateriales();
  } catch (_) {
    mostrarMensaje(el('mensajeMaterialModal'), 'No se pudo conectar con el servidor.', 'error');
  } finally {
    btn.disabled = false;
    btn.textContent = `Enviar a inscriptos (${materialDestinatarios})`;
  }
});
