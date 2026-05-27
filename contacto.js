// =========================================================================
// ARCHIVO: contacto.js
// REQUISITO: Validación de formulario, detección de palabras y mensajes de éxito/error (Mínimo 5 funciones)
// =========================================================================

// --- FUNCIÓN 1: Inicializar el Formulario ---
// Registra el evento 'submit' e intercepta el envío del formulario.
function inicializarFormulario() {
    const formulario = document.getElementById('formContacto');
    const campoMensaje = document.getElementById('mensaje');

    // Escucha cuando el usuario intenta enviar el formulario
    formulario.addEventListener('submit', manejarEnvioFormulario);

    // Escucha en tiempo real mientras el usuario escribe para actualizar el tipo de solicitud
    campoMensaje.addEventListener('input', evaluarTextoMensaje);
}

// --- FUNCIÓN 2: Evaluar Texto en Tiempo Real ---
// Requisito: Si incluye "compra", actualiza a "Compra"; si incluye "venta", a "Venta".
function evaluarTextoMensaje(evento) {
    const texto = evento.target.value.toLowerCase(); // Convertimos a minúsculas para evitar fallos de mayúsculas
    const selectorTipo = document.getElementById('tipo');

    // Condicionales para cambiar el campo tipo dinámicamente según el texto
    if (texto.includes('compra')) {
        selectorTipo.value = 'Compra';
    } else if (texto.includes('venta')) {
        selectorTipo.value = 'Venta';
    }
}

// --- FUNCIÓN 3: Manejar el Envío del Formulario ---
// Detiene el envío por defecto, coordina la validación y decide si muestra éxito o error.
function manejarEnvioFormulario(evento) {
    evento.preventDefault(); // Evita que la página se recargue

    // Ejecutamos la función de validación
    const formularioEsValido = validarCamposObligatorios();

    // Condicional para mostrar la respuesta final al usuario
    if (formularioEsValido) {
        mostrarMensajeFeedback("¡Formulario enviado con éxito! Nos pondremos en contacto pronto.", "exito");
        document.getElementById('formContacto').reset(); // Limpia el formulario tras el éxito
    } else {
        mostrarMensajeFeedback("Error: Todos los campos obligatorios deben estar completos.", "error");
    }
}

// --- FUNCIÓN 4: Validar Campos Obligatorios ---
// Revisa que los campos Nombre, Correo y Mensaje no estén vacíos.
function validarCamposObligatorios() {
    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();

    // Si alguno de los campos está vacío, la validación falla (retorna false)
    if (nombre === "" || correo === "" || mensaje === "") {
        return false;
    }

    return true; // Si todos tienen contenido, retorna true
}

// --- FUNCIÓN 5: Mostrar Mensaje de Feedback ---
// Requisito: Muestra un mensaje de confirmación en caso de éxito o error.
function mostrarMensajeFeedback(mensajeTexto, tipoResultado) {
    const contenedorFeedback = document.getElementById('mensajeFeedback');
    
    // Inyectamos el texto en el DOM
    contenedorFeedback.textContent = mensajeTexto;

    // Cambiamos los estilos visuales según el tipo de resultado (éxito o error)
    if (tipoResultado === "exito") {
        contenedorFeedback.style.color = "green";
        contenedorFeedback.style.fontWeight = "bold";
        contenedorFeedback.style.backgroundColor = "#e6ffe6";
        contenedorFeedback.style.padding = "10px";
    } else if (tipoResultado === "error") {
        contenedorFeedback.style.color = "red";
        contenedorFeedback.style.fontWeight = "bold";
        contenedorFeedback.style.backgroundColor = "#ffe6e6";
        contenedorFeedback.style.padding = "10px";
    }
}

// --- EJECUCIÓN INICIAL ---
// Llama a la inicialización una vez que todo el HTML de contacto se ha cargado.
document.addEventListener('DOMContentLoaded', inicializarFormulario);