
// BUSCADOR Y FILTROS DE SERVICIOS

const buscador = document.getElementById("buscador");
const filtros = document.querySelectorAll(".filtro");
const tarjetas = document.querySelectorAll(".tarjeta-servicio");

let categoriaActual = "todos";

// Función para filtrar los servicios
function filtrarServicios() {
    const texto = buscador.value.toLowerCase().trim();

    tarjetas.forEach(tarjeta => {
        const categoria = tarjeta.dataset.categoria;
        const contenido = tarjeta.textContent.toLowerCase();

        const coincideCategoria =
            categoriaActual === "todos" ||
            categoria === categoriaActual;

        const coincideTexto = contenido.includes(texto);

        tarjeta.style.display =
            coincideCategoria && coincideTexto ? "block" : "none";
    });
}

// Activar los botones de categorías
filtros.forEach(filtro => {
    filtro.addEventListener("click", () => {
        filtros.forEach(boton => boton.classList.remove("activo"));

        filtro.classList.add("activo");

        categoriaActual = filtro.dataset.categoria;

        filtrarServicios();
    });
});

// Activar el buscador
buscador.addEventListener("input", filtrarServicios);

// Botones para solicitar servicios
const botonesSolicitud = document.querySelectorAll(".boton-solicitar");

botonesSolicitud.forEach(boton => {
    boton.addEventListener("click", () => {
        const servicio = boton.dataset.servicio;

        alert("¡Gracias por elegir HogarFlex! Has seleccionado el servicio de " + servicio + ".");
    });
});
