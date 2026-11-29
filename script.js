/* =========================================
   PARA LU · JAVASCRIPT
   ========================================= */

// CAMBIA LAS RUTAS POR TUS FOTOGRAFÍAS




/* =========================================
   1. CAMBIO DE PÁGINAS
   ========================================= */

const pages = [...document.querySelectorAll(".page")];

const previousButton = document.getElementById("previousPage");
const nextButton = document.getElementById("nextPage");

const progressFill = document.getElementById("progressFill");
const pageCounter = document.getElementById("pageCounter");

let currentPage = 0;
let turnLock = false;

function updateNavigation() {

  // En la portada no se muestran los botones; aparecen al pasar la primera página.
  document.querySelector(".book-controls").style.display = currentPage === 0 ? "none" : "";

  previousButton.disabled = currentPage === 0;

  nextButton.disabled = currentPage === pages.length - 1;

  nextButton.innerHTML = currentPage === pages.length - 1
    ? "Final <span>✓</span>"
    : 'Siguiente <span>→</span>';

  progressFill.style.width =
    `${(currentPage / (pages.length - 1)) * 100}%`;

  pageCounter.textContent = currentPage === 0
    ? `Portada · 0 / ${pages.length - 1}`
    : `Página ${String(currentPage).padStart(2, "0")} / ${pages.length - 1}`;

}

function showPage(nextIndex, direction = "next") {

  if (
    turnLock ||
    nextIndex < 0 ||
    nextIndex >= pages.length ||
    nextIndex === currentPage
  ) return;

  turnLock = true;

  const oldPage = pages[currentPage];
  const newPage = pages[nextIndex];

  oldPage.classList.remove(
    "active",
    "enter-next",
    "enter-prev"
  );

  newPage.classList.add(
    "active",
    direction === "next" ? "enter-next" : "enter-prev"
  );

  currentPage = nextIndex;
  document.querySelector(".book-topline").scrollIntoView({behavior:"smooth"});

  updateNavigation();

  window.setTimeout(() => {

    newPage.classList.remove(
      "enter-next",
      "enter-prev"
    );

    turnLock = false;

  }, 620);

}

previousButton.addEventListener("click", () => {
  showPage(currentPage - 1, "prev");
});

nextButton.addEventListener("click", () => {
  showPage(currentPage + 1, "next");
});

document.querySelectorAll("[data-next]").forEach(button => {

  button.addEventListener("click", () => {
    showPage(currentPage + 1, "next");
  });

});

updateNavigation();


/* =========================================
   2. MÚSICA DE FONDO
   ========================================= */

const audio = document.getElementById("backgroundAudio");
audio.volume = 0.6;

// La música empieza cuando Lu pasa la primera página.
document.getElementById("startBtn").addEventListener("click", () => {
  audio.play().catch(() => console.warn("No se pudo reproducir assets/audio/aud.mp3"));
});


/* =========================================
   3. FLORES ANIMADAS
   ESTRUCTURA BASADA EN INTERACTIVE BLOSSOM
   ========================================= */

const flowerMarkup = `

  <div class="flower-top">

    <div class="flower-petal flower-petal__1"></div>
    <div class="flower-petal flower-petal__2"></div>
    <div class="flower-petal flower-petal__3"></div>
    <div class="flower-petal flower-petal__4"></div>
    <div class="flower-petal flower-petal__5"></div>
    <div class="flower-petal flower-petal__6"></div>
    <div class="flower-petal flower-petal__7"></div>
    <div class="flower-petal flower-petal__8"></div>
    <div class="flower-petal flower-petal--in flower-petal__9"></div>
    <div class="flower-petal flower-petal--in flower-petal__10"></div>
    <div class="flower-petal flower-petal--in flower-petal__11"></div>
    <div class="flower-petal flower-petal--in flower-petal__12"></div>
    <div class="flower-petal flower-petal--in flower-petal__13"></div>
    <div class="flower-petal flower-petal--in flower-petal__14"></div>
    <div class="flower-petal flower-petal--in flower-petal__15"></div>
    <div class="flower-petal flower-petal--in flower-petal__16"></div>

    <div class="flower-circle"></div>

    <div class="flower-light flower-light__1"></div>
    <div class="flower-light flower-light__2"></div>
    <div class="flower-light flower-light__3"></div>
    <div class="flower-light flower-light__4"></div>
    <div class="flower-light flower-light__5"></div>
    <div class="flower-light flower-light__6"></div>
    <div class="flower-light flower-light__7"></div>
    <div class="flower-light flower-light__8"></div>

  </div>

  <div class="flower-bottom">

    <div class="flower-stem"></div>

    <div class="flower-leaf flower-leaf__1"></div>
    <div class="flower-leaf flower-leaf__2"></div>
    <div class="flower-leaf flower-leaf__3"></div>
    <div class="flower-leaf flower-leaf__4"></div>
    <div class="flower-leaf flower-leaf__5"></div>
    <div class="flower-leaf flower-leaf__6"></div>

    <div class="flower-grass flower-grass__1"></div>
    <div class="flower-grass flower-grass__2"></div>
    <div class="flower-grass flower-grass__3"></div>
    <div class="flower-grass flower-grass__4"></div>

  </div>

`;

// Insertar estructura en todas las flores.

document.querySelectorAll(".flower-container").forEach(container => {

  container.innerHTML = flowerMarkup;

});


// Flores de bienvenida: aparecen automáticamente.

const coverFlowers = [
  ...document.querySelectorAll(
    ".cover-bloom-row .flower-container"
  )
];

coverFlowers.forEach((flower, index) => {

  window.setTimeout(() => {

    flower.classList.add("animate");

  }, 450 + index * 650);

});


/* =========================================
   4. JARDÍN INTERACTIVO
   ========================================= */

const bloomCards = [
  ...document.querySelectorAll(".bloom-card")
];

const gardenStatus =
  document.getElementById("gardenStatus");

const gardenFinish =
  document.getElementById("gardenFinish");

let bloomedCount = 0;

bloomCards.forEach(card => {

  card.addEventListener("click", () => {

    if (card.classList.contains("bloomed")) {
      return;
    }

    card.classList.add("bloomed");

    const flower =
      card.querySelector(".flower-container");

    flower.classList.add("animate");

    bloomedCount++;

    gardenStatus.textContent =
      `${bloomedCount} de 3 flores han abierto.`;

    const rect = card.getBoundingClientRect();

    burstPetals(
      rect.left + card.offsetWidth / 2,
      rect.top + 100,
      14
    );

    if (bloomedCount === 3) {

      gardenFinish.hidden = false;

    }

  });

});


// Reiniciar el jardín.

document.getElementById("resetGarden")
  .addEventListener("click", () => {

    bloomedCount = 0;

    bloomCards.forEach(card => {

      card.classList.remove("bloomed");

      card
        .querySelector(".flower-container")
        .classList.remove("animate");

    });

    gardenStatus.textContent =
      "0 de 3 flores han abierto.";

    gardenFinish.hidden = true;

  });


/* =========================================
   5. JUEGO DE MEMORIA
   ENCUENTRA LAS TRES PAREJAS
   ========================================= */

const iconSVG = {

  flower: `
    <svg viewBox="0 0 48 48">
      <path d="M24 8c5-9 12-4 8 4 9-4 14 3 5 9 9 4 5 13-4 10 1 10-9 12-11 3-5 8-14 3-8-5-10-1-11-10-2-12-7-7 1-14 6-5 4-11 12-6 10 0Z"/>
      <circle cx="24" cy="24" r="5"/>
    </svg>
  `,

  leaf: `
    <svg viewBox="0 0 48 48">
      <path d="M8 37C8 15 21 7 40 8c1 20-8 32-29 29Z"/>
      <path d="M10 38c8-10 15-16 26-25"/>
      <path d="m20 27-1-9m8 2 8 1"/>
    </svg>
  `,

  sprig: `
    <svg viewBox="0 0 48 48">
      <path d="M24 42C22 26 25 15 35 7M24 31C17 22 12 20 7 21c1 8 8 12 17 10ZM27 22c2-9 9-13 15-12-1 8-6 12-15 12Z"/>
    </svg>
  `

};

const memoryGame =
  document.getElementById("memoryGame");

const gameMoves =
  document.getElementById("gameMoves");

const gameMatches =
  document.getElementById("gameMatches");

const gameMessage =
  document.getElementById("gameMessage");

let firstCard = null;
let secondCard = null;

let lockBoard = false;

let moves = 0;
let matches = 0;

let mismatchTimer = null;


// Mezclar las tarjetas.

function shuffle(items) {

  const array = [...items];

  for (let i = array.length - 1; i > 0; i--) {

    const j = Math.floor(
      Math.random() * (i + 1)
    );

    [array[i], array[j]] =
      [array[j], array[i]];

  }

  return array;

}


// Crear un juego nuevo.

function resetMemoryGame() {

  window.clearTimeout(mismatchTimer);

  firstCard = null;
  secondCard = null;

  lockBoard = false;

  moves = 0;
  matches = 0;

  gameMoves.textContent = "Intentos: 0";
  gameMatches.textContent = "Parejas: 0/3";

  gameMessage.textContent =
    "Puedes empezar con cualquier tarjeta.";

  const deck = shuffle([
    "flower", "flower",
    "leaf", "leaf",
    "sprig", "sprig"
  ]);

  memoryGame.innerHTML = "";

  deck.forEach((symbol, index) => {

    const card = document.createElement("button");

    card.type = "button";
    card.className = "memory-card";

    card.dataset.symbol = symbol;

    card.setAttribute(
      "aria-label",
      `Tarjeta ${index + 1}, oculta`
    );

    card.innerHTML = `

      <span class="card-back" aria-hidden="true">✧</span>

      <span class="card-front" aria-hidden="true">
        ${iconSVG[symbol]}
      </span>

    `;

    card.addEventListener("click", () => {

      flipCard(card);

    });

    memoryGame.appendChild(card);

  });

}


// Voltear tarjeta.

function flipCard(card) {

  if (
    lockBoard ||
    card === firstCard ||
    card.classList.contains("matched") ||
    card.classList.contains("flipped")
  ) {
    return;
  }

  card.classList.add("flipped");

  card.setAttribute(
    "aria-label",
    `Tarjeta revelada: ${card.dataset.symbol}`
  );

  if (!firstCard) {

    firstCard = card;

    return;

  }

  secondCard = card;

  moves++;

  gameMoves.textContent =
    `Intentos: ${moves}`;

  // Verificar coincidencia.

  if (
    firstCard.dataset.symbol ===
    secondCard.dataset.symbol
  ) {

    firstCard.classList.add("matched");
    secondCard.classList.add("matched");

    firstCard = null;
    secondCard = null;

    matches++;

    gameMatches.textContent =
      `Parejas: ${matches}/3`;

    if (matches === 3) {

      gameMessage.textContent =
        "¡Listo! Encontraste todas las formas del jardín.";

    } else {

      gameMessage.textContent =
        "¡Encontraste una pareja! Sigue cuando quieras.";

    }

  } else {

    lockBoard = true;

    gameMessage.textContent =
      "No coinciden. Prueba con otras dos.";

    mismatchTimer = window.setTimeout(() => {

      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");

      firstCard.setAttribute("aria-label", "Tarjeta oculta");
      secondCard.setAttribute("aria-label", "Tarjeta oculta");

      firstCard = null;
      secondCard = null;

      lockBoard = false;

    }, 850);

  }

}


// Botón de reinicio.

document.getElementById("restartGame")
  .addEventListener("click", resetMemoryGame);

resetMemoryGame();


/* =========================================
   6. CARGAR FOTOGRAFÍAS
   ========================================= */




/* =========================================
   7. PÉTALOS FLOTANTES
   ANIMACIÓN EN CANVAS
   ========================================= */

const canvas =
  document.getElementById("petal-canvas");

const ctx = canvas.getContext("2d");

let width = 0;
let height = 0;

let particles = [];

const palette = [
  "rgba(189,125,131,.48)",
  "rgba(173,137,91,.42)",
  "rgba(119,61,75,.24)",
  "rgba(232,204,177,.7)"
];


// Ajustar resolución.

function resizeCanvas() {

  const ratio = Math.min(
    window.devicePixelRatio || 1,
    2
  );

  width = window.innerWidth;
  height = window.innerHeight;

  canvas.width = width * ratio;
  canvas.height = height * ratio;

  ctx.setTransform(
    ratio,
    0,
    0,
    ratio,
    0,
    0
  );

}


// Clase de pétalos.

class Petal {

  constructor(
    x = Math.random() * width,
    y = Math.random() * height,
    burst = false
  ) {

    this.x = x;
    this.y = y;

    this.burst = burst;

    this.size = 3 + Math.random() * 5;

    this.speed = burst
      ? 1 + Math.random() * 2.5
      : .25 + Math.random() * .55;

    this.vx = burst
      ? (Math.random() - .5) * 4
      : (Math.random() - .5) * .45;

    this.angle = Math.random() * Math.PI;

    this.spin = (Math.random() - .5) * .025;

    this.alpha = burst
      ? .8
      : .35 + Math.random() * .3;

    this.color =
      palette[Math.floor(Math.random() * palette.length)];

    this.life = 75 + Math.random() * 45;

  }

  update() {

    this.y += this.burst
      ? -this.speed
      : this.speed;

    this.x += this.vx + Math.sin(this.angle) * .35;

    this.angle += this.spin;

    if (this.burst) {

      this.life -= 1;
      this.alpha *= .985;

    } else if (this.y > height + 20) {

      this.y = -15;
      this.x = Math.random() * width;

    }

  }

  draw() {

    ctx.save();

    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);

    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = this.color;

    ctx.beginPath();

    ctx.moveTo(0, -this.size);

    ctx.bezierCurveTo(
      this.size * 1.15,
      -this.size * .55,
      this.size * .9,
      this.size * .65,
      0,
      this.size
    );

    ctx.bezierCurveTo(
      -this.size * .9,
      this.size * .65,
      -this.size * 1.15,
      -this.size * .55,
      0,
      -this.size
    );

    ctx.fill();

    ctx.restore();

  }

}


// Crear partículas iniciales.

for (let i = 0; i < 28; i++) {

  particles.push(new Petal());

}


// Explosión de pétalos al florecer.

function burstPetals(x, y, count = 14) {

  for (let i = 0; i < count; i++) {

    particles.push(
      new Petal(x, y, true)
    );

  }

}


// Animación continua.

function animatePetals() {

  ctx.clearRect(0, 0, width, height);

  for (let i = particles.length - 1; i >= 0; i--) {

    const particle = particles[i];

    particle.update();
    particle.draw();

    if (
      particle.burst &&
      particle.life <= 0
    ) {

      particles.splice(i, 1);

    }

  }

  requestAnimationFrame(animatePetals);

}


resizeCanvas();

window.addEventListener("resize", resizeCanvas);

animatePetals();


// Pequeño efecto al tocar una zona libre de botones.

window.addEventListener("pointerdown", event => {

  if (event.target.closest("button")) return;

  if (Math.random() > .45) {

    burstPetals(
      event.clientX,
      event.clientY,
      5
    );

  }

});


/* =========================================
   8. MOMENTOS · AMOR · CAMINO · CARTAS · RESPUESTAS
   ========================================= */
const $ = s => document.querySelector(s);

// Momentos
const MOMENTS=[
 ["Los once años","Lo que sentí a esa edad no lo he podido comparar con nada. Para mí nunca fue solo un juego."],
 ["Una calle, 2023","Pasaste con tu mamá y nos miramos un instante. Tú quizá no lo recuerdes; yo lo guardé como se guarda lo importante."],
 ["Una sugerencia","Este año tu perfil apareció entre las sugerencias. Envié la solicitud sin esperar nada. Que la aceptaras ya me bastó."],
 ["Un hola","Tu respuesta fue simple y aun así lo cambió todo. Desde ahí estamos aquí: hablando."]];
const tl=$("#tlTrack");
MOMENTS.forEach((m,i)=>{const b=document.createElement("button");b.className="tl-node";b.type="button";
 b.innerHTML=`<i></i>${m[0]}`;b.onclick=()=>{tl.querySelectorAll(".tl-node").forEach(n=>n.classList.remove("on"));b.classList.add("on");
 $("#tlPanel").innerHTML=`<h3>${m[0]}</h3><p>${m[1]}</p>`};tl.appendChild(b)});

// Camino (personajes)
const range=$("#stepRange"),lu=$("#luFig"),glow=$("#marcoGlow"),sceneText=$("#sceneText");
const SAY=["Estamos lejos y está bien. Aquí nadie corre.","No eres la misma de hace años, y yo tampoco. Eso no estorba: es lo que me da curiosidad.","Tu corazón dice que sí y tu mente pregunta. En este camino caben las dos voces.","Puedes detenerte cuando quieras. Yo no te jalo: la luz sigue encendida.","Mira atrás: lo que va floreciendo nació sin forzar nada.","Si algún día llegas hasta aquí, será porque tú quisiste. Eso vale mucho más."];
const mfs=[];[130,190,250,310,370].forEach(x=>{const g=document.createElementNS("http://www.w3.org/2000/svg","g");g.setAttribute("class","mf");
 g.innerHTML=`<g transform="translate(${x} 226) scale(.32)"><ellipse rx="17" ry="38" cy="-23"/><ellipse rx="17" ry="38" cy="-23" transform="rotate(72)"/><ellipse rx="17" ry="38" cy="-23" transform="rotate(144)"/><ellipse rx="17" ry="38" cy="-23" transform="rotate(216)"/><ellipse rx="17" ry="38" cy="-23" transform="rotate(288)"/><circle r="11"/></g>`;
 $("#flowerTrail").appendChild(g);mfs.push([x,g])});
const NS="http://www.w3.org/2000/svg",bgs=[];
[[250,70,40],[310,95,25],[380,60,55],[545,100,20],[588,75,45],[200,55,60]].forEach(([x,H,th])=>{
 const o=document.createElementNS(NS,"g");o.setAttribute("transform",`translate(${x} 236)`);
 let pet="";for(let a=0;a<360;a+=60)pet+=`<ellipse rx="17" ry="38" cy="-23" transform="rotate(${a})"/>`;
 o.innerHTML=`<g class="bgf"><path d="M0 0V-${H}" stroke="#687b61" stroke-width="2.4" fill="none"/><g transform="translate(0 -${H}) scale(.5)">${pet}<circle r="12"/></g></g>`;
 $("#bgGarden").appendChild(o);bgs.push([th,o.firstChild])});
function moveLu(){const v=+range.value,x=30+v*3.2;lu.style.transform=`translate(${x}px,34px) scale(.95)`;
 glow.setAttribute("r",22+v*.3);glow.style.opacity=.25+v/160;
 mfs.forEach(([fx,g])=>g.classList.toggle("on",x+45>fx));
 bgs.forEach(([th,g])=>{const k=Math.max(0,Math.min(1,(v-th)/45));g.style.transform=`scale(${k*(1+v/160)})`});
 const hk=Math.max(0,Math.min(1,(v-55)/40)),hx=(x+45+515)/2;
 $("#heartG").style.cssText=`transform:translate(${hx}px,44px) scale(${hk*1.15});opacity:${hk}`;
 sceneText.textContent=SAY[Math.min(5,Math.floor(v/16.7))]}
range.addEventListener("input",moveLu);moveLu();

// Lo que entiendo del amor
const LOVE=[
 ["Amar no es tener certeza","Casi nadie ama sin dudas. La certeza llega caminando, no antes de empezar. Y tú misma dijiste que tu corazón dice que sí: eso ya es una brújula, y la mente puede ir alcanzándolo a su ritmo.","M17 28V14M17 14c-6 0-9-4-9-8 6 0 9 3 9 8Zm0 4c5 0 8-3 8-7-5 0-8 3-8 7Z"],
 ["El cariño no se gana","No es un premio por ser perfecta ni por hacer algo extraordinario. Se da, se cuida y se recibe tal como eres, con tus dudas incluidas.","M17 30V16M17 16c-5 0-8-4-8-8 5 0 8 3 8 8Zm0-4c4-1 7-4 7-8"],
 ["Esperar no es perder","Puedo esperar. Si hoy no es el momento, no pasa nada, y tampoco se pierde lo que sentimos. Lo que es de verdad no se rompe por tomarse su tiempo.","M17 30V12M17 12c-4-2-6-6-5-9 4 0 6 3 5 9Zm0 0c4-2 6-6 5-9-4 0-6 3-5 9Z"],
 ["Lo que siento por ti","No es de un día: sigue desde que éramos chicos. Tus inseguridades no me asustan. Que te cuestiones tanto me dice que te importa hacer bien las cosas. No busco a una Lu sin dudas; me gusta la Lu que las tiene y aun así me habla con tanta sinceridad.","M17 30V18M17 18c-8 0-11-5-10-11 7 0 11 4 10 11Zm0 0c7 0 10-5 9-11-7 0-10 4-9 11Z"]];
const ll=$("#loveList");
LOVE.forEach((l,i)=>{const b=document.createElement("button");b.type="button";b.className="love-item";
 b.innerHTML=`<svg viewBox="0 0 34 34"><path d="${l[2]}"/></svg>${l[0]}`;
 b.onclick=()=>{ll.querySelectorAll(".love-item").forEach(n=>n.classList.remove("on"));b.classList.add("on");
 $("#lovePanel").innerHTML=`<h3>${l[0]}</h3><p>${l[1]}</p>`};ll.appendChild(b)});

// Cartas
const LETTERS=[
 ["Cuando todo pese","Cuando el estrés te sobrepase no tienes que explicarlo todo. Puedes decir «hoy no puedo hablar» y no pasa nada. A veces quedarse es dejar la puerta abierta y respetar el silencio.","«Echando toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros.»","1 Pedro 5:7"],
 ["Cuando sientas que no lo mereces","Me escribiste que no sabes cómo creer que mereces algo si no hiciste nada para merecerlo. Te respondo con calma: el cariño no se gana por mérito. No tienes que ser extraordinaria. Con ser tú, dudas incluidas, ya es suficiente.","«A mis ojos fuiste de gran estima, fuiste honorable, y yo te amé.»","Isaías 43:4"],
 ["Cuando tu corazón diga sí","Si algún día tu corazón y tu mente se ponen de acuerdo, no necesitas un discurso. Escríbeme una sola palabra. Y si ese día no llega, igual me alegra haberte vuelto a hablar: eso ya fue un regalo.","«En el amor no hay temor, sino que el perfecto amor echa fuera el temor.»","1 Juan 4:18"]];
const lw=$("#letters");
LETTERS.forEach(l=>{const b=document.createElement("button");b.type="button";b.className="envelope";
 b.innerHTML=`<svg viewBox="0 0 120 84"><rect class="body" x="2" y="2" width="116" height="80"/><path d="M2 82 60 38l58 44" fill="none" stroke="#ad895b"/><path class="flap" d="M2 2h116L60 46Z"/><circle class="seal" cx="60" cy="46" r="7"/></svg><span>${l[0]}</span>`;
 b.onclick=e=>{lw.querySelectorAll(".envelope").forEach(n=>n.classList.remove("open"));b.classList.add("open");burstPetals(e.clientX,e.clientY,8);
 $("#letterPaper").innerHTML=`<h3>${l[0]}</h3><p>${l[1]}</p><blockquote class="verse">${l[2]}<cite>${l[3]}</cite></blockquote><p class="handwritten" style="margin:8px 0 0">Marco</p>`};lw.appendChild(b)});



/* =========================================
   9. PARA LA MENTE · RESPIRAR · FRASCO · ACUERDOS
   ========================================= */
const THOUGHTS=[
 {t:"«No hice nada para merecer que me quieran.»",o:["Es verdad, no lo merezco.","El cariño no es un examen: se da y se recibe, no se gana.","Mejor no pensar en eso."],ok:1,why:"Sentir que no mereces algo no lo vuelve un hecho. Pregúntate qué le dirías a una amiga que lo pensara de sí misma."},
 {t:"«Esto será una historia más y no llegará a nada.»",o:["Seguro termina como las otras veces.","No puedo saber el final; sí puedo cuidarme y ver cómo me siento hoy.","Entonces mejor no intentarlo."],ok:1,why:"Adivinar el futuro desde el miedo es una trampa común de la mente. Una duda no es una profecía."},
 {t:"«Anoche sentía que sí y hoy siento que no. Algo está mal conmigo.»",o:["Soy inestable y eso no va a cambiar.","Cambiar de ánimo entre la noche y el día es humano; mis dudas no son un veredicto.","Tengo que decidir ya para terminar con esto."],ok:1,why:"Las emociones suben y bajan durante el día. Decidir con calma casi siempre sale mejor que decidir en pleno remolino."},
 {t:"«Ya debería tener todo claro.»",o:["Si no lo tengo claro, es mejor no avanzar.","No necesito todas las respuestas hoy; puedo avanzar con lo que sí sé.","Los demás sí saben lo que sienten."],ok:1,why:"Nadie ve claro todo antes de empezar. Se puede caminar con una sola certeza y dejar que las demás lleguen."}];
let th=0;const tb=$("#thoughtBox");
function showThought(){const q=THOUGHTS[th];
 tb.innerHTML=`<p class="thought">${q.t}</p><div class="opts"></div><div id="why"></div>`;
 q.o.forEach((txt,i)=>{const b=document.createElement("button");b.type="button";b.className="opt";b.textContent=txt;
  b.onclick=e=>{if(i===q.ok)burstPetals(e.clientX,e.clientY,8);const all=tb.querySelectorAll(".opt");all.forEach(x=>x.disabled=true);all[q.ok].classList.add("good");
   const last=th===THOUGHTS.length-1;
   $("#why").innerHTML=`<p>${i===q.ok?"Eso. ":"Es un pensamiento comprensible. Mira la otra mirada, marcada arriba. "}${q.why}</p>`+(last?`<p class="handwritten" style="font-size:28px">Pensar distinto no es obligarte a estar bien: es darte un poco más de espacio.</p>`:"")+`<button class="text-button" id="nextThought" type="button">${last?"Empezar de nuevo":"Otro pensamiento"}</button>`;
   $("#nextThought").onclick=()=>{th=(th+1)%THOUGHTS.length;showThought()}};
  tb.querySelector(".opts").appendChild(b)})}
showThought();

const br=$("#breath"),brT=$("#breathText");let brOn=false,brTimer;
function brStep(k){if(!brOn)return;
 const P=[["Inhala",4000,1],["Sostén",2000,1],["Suelta el aire despacio",6000,0]][k];
 brT.textContent=P[0];br.style.setProperty("--d",k===1?"0s":P[1]/1000+"s");br.classList.toggle("in",!!P[2]);
 brTimer=setTimeout(()=>brStep((k+1)%3),P[1])}
br.onclick=()=>{brOn=!brOn;clearTimeout(brTimer);if(brOn)brStep(0);else{br.classList.remove("in");brT.textContent="Toca para empezar"}};

let slips=0;
$("#worryBtn").onclick=()=>{const t=$("#worryText");
 if(!t.value.trim()){$("#jarMsg").textContent="Escribe primero lo que te da vueltas; basta una frase.";return}
 t.value="";slips++;const y=Math.max(70,128-slips*8),r=document.createElementNS(NS,"rect");
 r.setAttribute("x",38+Math.random()*14);r.setAttribute("y",y);r.setAttribute("width",36);r.setAttribute("height",6);
 r.setAttribute("transform",`rotate(${Math.random()*16-8} 60 ${y})`);$("#slips").appendChild(r);
 $("#jarMsg").textContent="Guardado. Esta duda ya no tiene que dar vueltas esta noche. Mañana, con la mente descansada, decides si vale la pena volver a ella."};



/* =========================================
   10. PALABRAS · LO QUE YA ERES · CARIÑO PROPIO
   ========================================= */
const WORDS=[
 ["Cansancio","Estar cansada de pensar tanto no es debilidad. Puedes soltar un poco; no tienes que resolverlo todo hoy.","«Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar.»","Mateo 11:28"],
 ["Miedo","Tener miedo a que algo salga mal es normal, sobre todo si ya te lastimaron. Puedes ir despacio y con miedo, sin quedarte quieta.","«No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios.»","Isaías 41:10"],
 ["Tristeza","Llorar no es perder. A veces es la forma en que el corazón se acomoda. No tienes que esconderlo ni explicarlo.","«Cercano está Jehová a los quebrantados de corazón.»","Salmo 34:18"],
 ["Dudas de ti","Que sientas que no mereces algo no lo vuelve verdad. Lo que vales no depende de lo que hayas hecho o dejado de hacer.","«A mis ojos fuiste de gran estima, fuiste honorable, y yo te amé.»","Isaías 43:4"],
 ["Agobio","Cuando todo pesa, no tienes que cargarlo sola ni de golpe. Respira, haz una cosa a la vez y lo demás espera.","«Echando toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros.»","1 Pedro 5:7"]];
const VERSES=[["«En el amor no hay temor, sino que el perfecto amor echa fuera el temor.»","1 Juan 4:18"],["«Todo tiene su tiempo.»","Eclesiastés 3:1"],["«Fíate de Jehová de todo tu corazón.»","Proverbios 3:5"],["«Espíritu de poder, de amor y de dominio propio.»","2 Timoteo 1:7"],["«Jehová tu Dios estará contigo en dondequiera que vayas.»","Josué 1:9"]];
const wl=$("#wTrack");
function showWord(t,m,v,r){$("#wPanel").innerHTML=`<h3>${t}</h3>${m?`<p>${m}</p>`:""}<blockquote class="verse">${v}<cite>${r}</cite></blockquote>`}
WORDS.forEach(w=>{const b=document.createElement("button");b.className="tl-node";b.type="button";
 b.innerHTML=`<i></i>${w[0]}`;b.onclick=()=>{wl.querySelectorAll(".tl-node").forEach(n=>n.classList.remove("on"));b.classList.add("on");showWord("Cuando sientes "+w[0].toLowerCase(),w[1],w[2],w[3])};wl.appendChild(b)});
$("#verseRandom").onclick=()=>{wl.querySelectorAll(".tl-node").forEach(n=>n.classList.remove("on"));const v=VERSES[Math.floor(Math.random()*VERSES.length)];showWord("Un versículo para hoy","",v[0],v[1])};

const TRAITS=["sincera","valiente","sensible","fuerte","con fe","cariñosa","perseverante","honesta","auténtica","reflexiva","humana","valiosa","capaz","buena persona"];
const chipsBox=$("#chips");
TRAITS.forEach(t=>{const b=document.createElement("button");b.type="button";b.className="chip";b.textContent=t;
 b.onclick=e=>{b.classList.toggle("on");if(b.classList.contains("on"))burstPetals(e.clientX,e.clientY,6);
  const on=[...chipsBox.querySelectorAll(".on")].map(x=>x.textContent);
  $("#chipOut").textContent=on.length===0?"Toca una palabra.":on.length<3?"Eres "+on.join(", ")+". Sigue, seguro hay más.":"Eres "+on.join(", ")+". No las elegí yo, las elegiste tú. Léelas otra vez, despacio."};
 chipsBox.appendChild(b)});

$("#friendBtn").onclick=()=>{const t=$("#friendText");
 $("#friendOut").textContent=t.value.trim()?"Ahora léelo otra vez, despacio, pensando que es para ti. Si a ella se lo dirías, tú también te lo mereces. No se guardó en ningún lado.":"Escribe aunque sea una frase. Puede ser algo muy sencillo."};


/* =========================================
   11. CONTINUAR · ESCENA DE LA FLOR · SEGUNDA CANCIÓN
   ========================================= */
const finalAudio = document.getElementById("finalAudio");
finalAudio.volume = 0.8;
finalAudio.loop = true;   // la canción de la flor se repite
document.getElementById("continueBtn").addEventListener("click", () => {
  audio.pause();                                   // se detiene la primera canción
  finalAudio.currentTime = 0;
  finalAudio.play().catch(() => console.warn("No se pudo reproducir la segunda canción"));
  const stage = document.getElementById("flowerStage");
  stage.classList.add("show");
  setTimeout(() => stage.classList.remove("not-loaded"), 1000);   // empieza la animación
});