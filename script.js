// HogarFlex: búsqueda, filtros, menú móvil y solicitudes de demostración
const buscador = document.getElementById("buscador");
const filtros = document.querySelectorAll(".filtro");
const tarjetas = [...document.querySelectorAll(".tarjeta-servicio")];
const sinResultados = document.getElementById("sin-resultados");
const resultadoInfo = document.getElementById("resultado-info");
const limpiarBusqueda = document.getElementById("limpiar-busqueda");
let categoriaActual = "todos";

function filtrarServicios() {
  const texto = buscador.value.toLocaleLowerCase("es").trim();
  let visibles = 0;
  tarjetas.forEach((tarjeta) => {
    const coincideCategoria = categoriaActual === "todos" || tarjeta.dataset.categoria === categoriaActual;
    const coincideTexto = tarjeta.textContent.toLocaleLowerCase("es").includes(texto);
    const mostrar = coincideCategoria && coincideTexto;
    tarjeta.hidden = !mostrar;
    if (mostrar) visibles++;
  });
  sinResultados.hidden = visibles !== 0;
  resultadoInfo.textContent = `${visibles} ${visibles === 1 ? "servicio disponible" : "servicios disponibles"}`;
  limpiarBusqueda.hidden = texto.length === 0;
}

filtros.forEach((filtro) => {
  filtro.addEventListener("click", () => {
    filtros.forEach((boton) => {
      boton.classList.remove("activo");
      boton.setAttribute("aria-pressed", "false");
    });
    filtro.classList.add("activo");
    filtro.setAttribute("aria-pressed", "true");
    categoriaActual = filtro.dataset.categoria;
    filtrarServicios();
  });
});
buscador.addEventListener("input", filtrarServicios);
limpiarBusqueda.addEventListener("click", () => {
  buscador.value = "";
  filtrarServicios();
  buscador.focus();
});

// Menú desplegable en pantallas pequeñas
const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");
menuToggle.addEventListener("click", () => {
  const abierto = menu.classList.toggle("abierto");
  menuToggle.setAttribute("aria-expanded", String(abierto));
  menuToggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
  menuToggle.textContent = abierto ? "×" : "☰";
});
menu.querySelectorAll("a").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    menu.classList.remove("abierto");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
    menuToggle.textContent = "☰";
  });
});

// Formulario demostrativo: no transmite datos a un servidor.
const modal = document.getElementById("modal-solicitud");
const servicioSeleccionado = document.getElementById("servicio-seleccionado");
const formulario = document.getElementById("form-solicitud");
const mensaje = document.getElementById("mensaje-formulario");
const botonesSolicitud = document.querySelectorAll(".boton-solicitar");

botonesSolicitud.forEach((boton) => {
  boton.addEventListener("click", () => {
    servicioSeleccionado.textContent = boton.dataset.servicio;
    formulario.reset();
    mensaje.hidden = true;
    if (typeof modal.showModal === "function") modal.showModal();
  });
});
document.getElementById("cerrar-modal").addEventListener("click", () => modal.close());
modal.addEventListener("click", (evento) => {
  if (evento.target === modal) modal.close();
});
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (!formulario.reportValidity()) return;
  const nombre = document.getElementById("nombre").value.trim();
  mensaje.textContent = `Gracias, ${nombre}. Tu solicitud de ${servicioSeleccionado.textContent} quedó registrada como demostración. Para recibir solicitudes reales, HogarFlex necesita conectarse a un servicio de envío o sistema de atención.`;
  mensaje.hidden = false;
});
