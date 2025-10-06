// === LOGIN ===
function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const error = document.getElementById("error");

  if (username === "artista" && password === "12345") {
    window.location.href = "index.html";
  } else {
    error.textContent = "Usuario o contraseña incorrectos";
  }
}

// === CAMBIO DE SECCIONES CON ANIMACIÓN ===
function mostrarSeccion(id) {
  const secciones = document.querySelectorAll(".seccion");
  secciones.forEach(sec => {
    if (sec.id === id) {
      sec.classList.add("activa");
    } else {
      sec.classList.remove("activa");
    }
  });
}

// === REPRODUCTOR DE MÚSICA ===
const canciones = [
  { titulo: "Canción 1 - Nombre del Artista", archivo: "musica1.mp3", cover: "cover1.jpg" },
  { titulo: "Canción 2 - Nombre del Artista", archivo: "musica2.mp3", cover: "cover2.jpg" },
  { titulo: "Canción 3 - Nombre del Artista", archivo: "musica3.mp3", cover: "cover3.jpg" }
];

let indice = 0;
let reproduciendo = false;

const audio = document.getElementById("audio");
const titulo = document.getElementById("titulo");
const cover = document.getElementById("cover");
const playBtn = document.getElementById("playBtn");
const progress = document.getElementById("progress");
const progressContainer = document.querySelector(".progress-container");

function cargarCancion(i) {
  const cancion = canciones[i];
  titulo.textContent = cancion.titulo;
  audio.src = cancion.archivo;
  cover.src = cancion.cover;
}

function playPause() {
  if (reproduciendo) {
    audio.pause();
    playBtn.textContent = "▶️";
    cover.style.animationPlayState = "paused";
  } else {
    audio.play();
    playBtn.textContent = "⏸️";
    cover.style.animationPlayState = "running";
  }
  reproduciendo = !reproduciendo;
}

function nextSong() {
  indice = (indice + 1) % canciones.length;
  cargarCancion(indice);
  if (reproduciendo) audio.play();
}

function prevSong() {
  indice = (indice - 1 + canciones.length) % canciones.length;
  cargarCancion(indice);
  if (reproduciendo) audio.play();
}
// === CAMBIO DE SECCIONES CON ANIMACIÓN ===
function mostrarSeccion(id) {
  // Oculta todas las secciones
  const secciones = document.querySelectorAll(".seccion");
  secciones.forEach(sec => {
    sec.classList.remove("activa"); // Quita la clase activa a todas
  });

  // Muestra la sección seleccionada
  const seccionActiva = document.getElementById(id);
  seccionActiva.classList.add("activa"); // Agrega la clase activa a la que se presiona
}
// === FUNCIÓN CERRAR SESIÓN ===
function cerrarSesion() {
  const confirmar = confirm("¿Seguro que quieres cerrar sesión?");
  if (confirmar) {
    // Redirige al login
    window.location.href = "login.html";
  }
}
