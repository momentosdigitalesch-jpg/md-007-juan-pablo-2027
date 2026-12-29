
/* =================================
   ELEMENTOS
================================= */

const portada = document.getElementById("portada");
const carta = document.getElementById("carta");

const abrirCarta = document.getElementById("abrirCarta");
const volver = document.getElementById("volver");

const audio = document.getElementById("audio");
const botonMusica = document.getElementById("musica");

let reproduciendo = false;


/* =================================
   CONTROL DE MÚSICA
================================= */

audio.volume = 0.4;

async function reproducirMusica() {

  try {

    await audio.play();

    reproduciendo = true;

    botonMusica.textContent = "♫ Pausar piano";

  } catch (error) {

    reproduciendo = false;

    botonMusica.textContent = "♫ Reproducir piano";

    console.error("No se pudo reproducir el piano:", error);

  }

}


function pausarMusica() {

  audio.pause();

  reproduciendo = false;

  botonMusica.textContent = "♫ Reproducir piano";

}


/* =================================
   ABRIR CARTA Y COMENZAR PIANO
================================= */

abrirCarta.addEventListener("click", async () => {

  portada.classList.add("oculto");

  carta.classList.remove("oculto");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  await reproducirMusica();

});


/* =================================
   BOTÓN PAUSAR / REANUDAR
================================= */

botonMusica.addEventListener("click", async () => {

  if (reproduciendo) {

    pausarMusica();

  } else {

    await reproducirMusica();

  }

});


/* =================================
   VOLVER A LA PORTADA
================================= */

volver.addEventListener("click", () => {

  carta.classList.add("oculto");

  portada.classList.remove("oculto");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


/* =================================
   SINCRONIZAR ESTADO DEL AUDIO
================================= */

audio.addEventListener("play", () => {

  reproduciendo = true;

  botonMusica.textContent = "♫ Pausar piano";

});

audio.addEventListener("pause", () => {

  reproduciendo = false;

  botonMusica.textContent = "♫ Reproducir piano";

});

audio.addEventListener("error", () => {

  console.error(
    "No se encontró el archivo audio/melodia.mp3"
  );

});


/* =================================
   FUEGOS ARTIFICIALES
================================= */

const canvas = document.getElementById("fuegos");
const ctx = canvas.getContext("2d");

let ancho;
let alto;

let particulas = [];


function ajustarCanvas() {

  const escala = Math.min(
    window.devicePixelRatio || 1,
    2
  );

  ancho = window.innerWidth;
  alto = window.innerHeight;

  canvas.width = ancho * escala;
  canvas.height = alto * escala;

  canvas.style.width = ancho + "px";
  canvas.style.height = alto + "px";

  ctx.setTransform(escala, 0, 0, escala, 0, 0);

}

window.addEventListener("resize", ajustarCanvas);

ajustarCanvas();


/* =================================
   PARTÍCULAS
================================= */

class Particula {

  constructor(x, y, color) {

    this.x = x;
    this.y = y;
    this.color = color;

    const angulo = Math.random() * Math.PI * 2;
    const velocidad = Math.random() * 3.5 + 1;

    this.vx = Math.cos(angulo) * velocidad;
    this.vy = Math.sin(angulo) * velocidad;

    this.vida = 90;
    this.vidaInicial = 90;

    this.tamano = Math.random() * 2.5 + 1;

  }

  actualizar() {

    this.x += this.vx;
    this.y += this.vy;

    this.vy += 0.025;

    this.vx *= 0.99;
    this.vy *= 0.99;

    this.vida--;

  }

  dibujar() {

    ctx.globalAlpha = Math.max(
      0,
      this.vida / this.vidaInicial
    );

    ctx.fillStyle = this.color;

    ctx.beginPath();

    ctx.arc(
      this.x,
      this.y,
      this.tamano,
      0,
      Math.PI * 2
    );

    ctx.fill();

    ctx.globalAlpha = 1;

  }

}


/* =================================
   CREAR FUEGOS
================================= */

function crearFuego() {

  const x = Math.random() * ancho;

  const y = Math.random() * (alto * 0.55) + 30;

  const colores = [
    "#d9b66f",
    "#f4e6ca",
    "#ffffff",
    "#a85c70"
  ];

  const color = colores[
    Math.floor(Math.random() * colores.length)
  ];

  for (let i = 0; i < 45; i++) {

    particulas.push(
      new Particula(x, y, color)
    );

  }

}


/* =================================
   ANIMAR
================================= */

function animar() {

  ctx.clearRect(0, 0, ancho, alto);

  particulas.forEach((particula) => {

    particula.actualizar();

    particula.dibujar();

  });

  particulas = particulas.filter(
    particula => particula.vida > 0
  );

  requestAnimationFrame(animar);

}

animar();


/* =================================
   FUEGOS AUTOMÁTICOS
================================= */

setInterval(() => {

  if (Math.random() > 0.35) {

    crearFuego();

  }

}, 1100);
