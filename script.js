// Función para ocultar/mostrar secciones
function mostrar(id) {
    const secciones = document.querySelectorAll('.seccion');
    secciones.forEach(seccion => {
        seccion.classList.add('oculto');
    });

    document.getElementById(id).classList.remove('oculto');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Función del botón EMPEZAR - quita el hero y muestra inicio
function entrarPagina() {
    document.querySelector('.hero').style.display = 'none';
    mostrar('inicio');
    document.querySelector('.navbar').style.position = 'fixed';
    document.querySelector('.navbar').style.width = '100%';
    document.body.classList.add('hero-oculto');
}

// Al cargar la página, solo se ve el hero
window.onload = function() {
    const secciones = document.querySelectorAll('.seccion');
    secciones.forEach(seccion => {
        seccion.classList.add('oculto');
    });
}

// FUNCIÓN PARA ABRIR/CERRAR EL MENÚ DESPLEGABLE
function toggleMenu() {
    const menu = document.querySelector('.nav-menu');
    const icono = document.querySelector('.btn-menu-desplegable i');

    menu.classList.toggle('oculto');

    // Cambia la flechita arriba/abajo
    if (menu.classList.contains('oculto')) {
        icono.classList.remove('fa-caret-up');
        icono.classList.add('fa-caret-down');
    } else {
        icono.classList.remove('fa-caret-down');
        icono.classList.add('fa-caret-up');
    }
}

// Cerrar menú si haces clic afuera
document.addEventListener('click', function(e) {
    const menu = document.querySelector('.nav-menu');
    const boton = document.querySelector('.btn-menu-desplegable');

    if (!menu.contains(e.target) &&!boton.contains(e.target)) {
        menu.classList.add('oculto');
        document.querySelector('.btn-menu-desplegable i').classList.remove('fa-caret-up');
        document.querySelector('.btn-menu-desplegable i').classList.add('fa-caret-down');
    }
});

// Función del juego
let preguntaActual = 0;
let puntaje = 0;
const preguntas = [
    "¿Te subirías a una moto sin casco?",
    "¿Llevarías a 3 personas en una moto?",
    "¿Manejarías a exceso de velocidad?",
    "¿Usarías el celular mientras manejas?",
    "¿Andarias en moto bruscamente?"
];

function responder(respuesta) {
    if (respuesta === false) {
        puntaje++;
    }
    document.getElementById('puntaje').textContent = 'Puntos: ' + puntaje;
    document.getElementById('resultadoJuego').textContent = respuesta === false? '¡Correcto! Esa es la decisión segura' : 'Incorrecto, eso es peligroso';
    document.getElementById('btnSiguiente').classList.remove('oculto');
}

function siguientePregunta() {
    preguntaActual++;
    if (preguntaActual < preguntas.length) {
        document.getElementById('contador').textContent = 'Pregunta ' + (preguntaActual + 1) + ' de 5';
        document.getElementById('pregunta').textContent = preguntas[preguntaActual];
        document.getElementById('resultadoJuego').textContent = '';
        document.getElementById('btnSiguiente').classList.add('oculto');
    } else {
        document.getElementById('pregunta').textContent = 'Juego terminado. Tu puntaje: ' + puntaje + '/5';
        document.getElementById('btnSiguiente').classList.add('oculto');
        document.getElementById('btnReiniciar').classList.remove('oculto');
    }
}

function reiniciarQuiz() {
    preguntaActual = 0;
    puntaje = 0;
    document.getElementById('contador').textContent = 'Pregunta 1 de 5';
    document.getElementById('puntaje').textContent = 'Puntos: 0';
    document.getElementById('pregunta').textContent = preguntas[0];
    document.getElementById('resultadoJuego').textContent = '';
    document.getElementById('btnReiniciar').classList.add('oculto');
}