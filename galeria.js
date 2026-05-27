// =========================================================================
// ARCHIVO: galeria.js
// PROPÓSITO: Cumplir requerimientos de la Página de Galería (5 funciones)
// =========================================================================

const modal = document.getElementById('modalDetalles');
const gridGaleria = document.getElementById('gridGaleria');

// --- FUNCIÓN 1: Inicializar los Eventos de la Galería ---
function inicializarGaleria() {
    // Escucha clics en la grilla para abrir detalles o eliminar
    gridGaleria.addEventListener('click', manejarClickGaleria);

    // Escucha el botón de cerrar de la ventana modal
    const btnCerrar = document.getElementById('btnCerrarModal');
    btnCerrar.addEventListener('click', cerrarModal);

    // Cierra el modal si se hace clic fuera del contenido blanco
    window.addEventListener('click', manejarClickFueraModal);
}

// --- FUNCIÓN 2: Manejar Clics dentro de la Grilla ---
function manejarClickGaleria(evento) {
    const elementoClickeado = evento.target;

    // Si es una imagen, abre el modal de detalles
    if (elementoClickeado.classList.contains('img-obra')) {
        mostrarDetallesObra(elementoClickeado);
    }
    
    // Si es el botón eliminar, borra la tarjeta
    if (elementoClickeado.classList.contains('btn-eliminar')) {
        const tarjetaObra = elementoClickeado.closest('.tarjeta-obra');
        eliminarTarjetaObra(tarjetaObra);
    }
}

// --- FUNCIÓN 3: Mostrar Detalles (Abrir Modal) ---
function mostrarDetallesObra(imagen) {
    const titulo = imagen.dataset.titulo;
    const autor = imagen.dataset.autor;
    const descripcion = imagen.dataset.descripcion;

    document.getElementById('modalTitulo').textContent = titulo;
    document.getElementById('modalAutor').textContent = autor;
    document.getElementById('modalDescripcion').textContent = descripcion;

    modal.style.display = 'flex'; // Muestra el modal usando Flexbox para centrarlo
}

// --- FUNCIÓN 4: Cerrar el Modal ---
function cerrarModal() {
    modal.style.display = 'none';
}

// --- FUNCIÓN 5: Eliminar Obras de la Grilla ---
function eliminarTarjetaObra(tarjeta) {
    if (tarjeta) {
        tarjeta.remove(); // Borra físicamente el elemento del DOM
    }
}

// --- FUNCIÓN DE ESCUCHA INICIAL ---
function manejarClickFueraModal(evento) {
    if (evento.target === modal) {
        cerrarModal();
    }
}

document.addEventListener('DOMContentLoaded', inicializarGaleria);