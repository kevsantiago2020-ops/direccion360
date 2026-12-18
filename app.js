// Dirección 360° - lógica principal de la aplicación
const modules = [
  {
    id: 1,
    title: '¿Qué es la dirección?',
    sub: 'Concepto y propósito',
    icon: '🧭',
    color: '#eee8ff',
    text: 'La dirección es el proceso administrativo que orienta los esfuerzos de las personas para alcanzar los objetivos de la organización. Se relaciona con guiar, influir y coordinar las actividades del equipo.',
    key: 'La dirección convierte los planes en acción mediante la orientación de las personas.',
    q: '¿Cuál es el propósito central de la dirección?',
    a: [
      'Orientar los esfuerzos hacia objetivos comunes',
      'Crear únicamente normas escritas',
      'Evitar la comunicación entre áreas'
    ],
    correct: 0,
    why: 'La dirección busca orientar los esfuerzos colectivos hacia los objetivos de la organización.'
  },
  {
    id: 2,
    title: 'Niveles de dirección',
    sub: 'La dirección en la organización',
    icon: '🏢',
    color: '#ffe8ef',
    text: 'La función de dirección se ejerce en los distintos niveles jerárquicos de una organización. Cada nivel tiene responsabilidades propias, pero todos contribuyen a coordinar el trabajo y alcanzar los objetivos.',
    key: 'La dirección está presente en los diferentes niveles de la organización.',
    q: '¿En qué niveles de la organización se ejerce la dirección?',
    a: [
      'Solamente en la presidencia',
      'En los distintos niveles jerárquicos',
      'Únicamente en el nivel operativo'
    ],
    correct: 1,
    why: 'La dirección se desarrolla en todos los niveles jerárquicos, con responsabilidades diferentes.'
  },
  {
    id: 3,
    title: 'Teoría X y Teoría Y',
    sub: 'Dos formas de comprender a las personas',
    icon: '🧠',
    color: '#e4f5ff',
    text: 'Douglas McGregor presentó dos perspectivas sobre las personas en el trabajo. La Teoría X parte de supuestos más tradicionales y de control; la Teoría Y considera que las personas pueden asumir responsabilidades y autodirigirse cuando existen condiciones adecuadas.',
    key: 'Teoría X: enfoque de control. Teoría Y: confianza, participación y responsabilidad.',
    q: 'Un administrador confía en que su equipo puede asumir responsabilidades. ¿Con qué enfoque se relaciona?',
    a: [
      'Teoría X',
      'Teoría Y',
      'Ninguna de las dos'
    ],
    correct: 1,
    why: 'La Teoría Y reconoce la capacidad de las personas para asumir responsabilidades y autodirigirse.'
  },
  {
    id: 4,
    title: 'Sistemas de Likert',
    sub: 'Cuatro sistemas administrativos',
    icon: '📊',
    color: '#fff1d9',
    text: 'Rensis Likert describió cuatro sistemas administrativos: autoritario-explotador, autoritario-benevolente, consultivo y participativo. Se diferencian por la confianza, la comunicación, la toma de decisiones y la participación de los miembros.',
    key: 'Los sistemas avanzan desde formas autoritarias hacia una mayor participación.',
    q: '¿Cuál de los sistemas de Likert se caracteriza por una mayor participación?',
    a: [
      'Sistema 1: autoritario-explotador',
      'Sistema 2: autoritario-benevolente',
      'Sistema 4: participativo'
    ],
    correct: 2,
    why: 'El sistema 4, participativo, se caracteriza por mayor confianza y participación.'
  },
  {
    id: 5,
    title: 'Papel de la dirección',
    sub: 'Comunicación, liderazgo y motivación',
    icon: '📣',
    color: '#e2f8ef',
    text: 'La dirección permite poner en marcha lo planeado y organizado. Para ello se apoya en elementos como la comunicación, el liderazgo y la motivación, orientando el trabajo de las personas hacia los objetivos.',
    key: 'La dirección articula comunicación, liderazgo y motivación para impulsar la acción.',
    q: '¿Qué elementos apoyan la función de dirección?',
    a: [
      'Comunicación, liderazgo y motivación',
      'Inventario, archivo y facturación',
      'Únicamente supervisión y sanciones'
    ],
    correct: 0,
    why: 'La comunicación, el liderazgo y la motivación son elementos fundamentales de la dirección.'
  },
  {
    id: 6,
    title: 'Dirección y personas',
    sub: 'Relaciones dentro de la organización',
    icon: '🤝',
    color: '#f0e9ff',
    text: 'Dirigir implica relacionarse con las personas de la organización. La coordinación, la comunicación y el manejo de las relaciones ayudan a integrar esfuerzos y a mantener el trabajo orientado a los objetivos comunes.',
    key: 'Las personas son el centro de la función de dirección.',
    q: '¿Qué debe considerar un administrador al dirigir?',
    a: [
      'Solo los resultados numéricos',
      'Las personas y sus relaciones dentro de la organización',
      'Únicamente los recursos materiales'
    ],
    correct: 1,
    why: 'La dirección actúa sobre las personas y sus relaciones para coordinar esfuerzos.'
  },
  {
    id: 7,
    title: 'Teoría Z',
    sub: 'Confianza y compromiso organizacional',
    icon: '🌱',
    color: '#e2f8ef',
    text: 'La Teoría Z plantea una visión de la organización que destaca la confianza, las relaciones humanas, el compromiso y la participación. Pone atención en el vínculo entre las personas y la organización.',
    key: 'La Teoría Z destaca confianza, compromiso y relaciones humanas.',
    q: '¿Qué aspecto destaca la Teoría Z?',
    a: [
      'Desconfianza y control permanente',
      'Confianza y compromiso de las personas',
      'Eliminar el trabajo en equipo'
    ],
    correct: 1,
    why: 'La Teoría Z enfatiza la confianza, el compromiso y las relaciones humanas.'
  }
];
const state = {
  xp: Number(localStorage.getItem('d360_xp') || 0),
  completed: JSON.parse(localStorage.getItem('d360_completed') || '[]'),
  streak: Number(localStorage.getItem('d360_streak') || 1)
};

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

function save() {
  localStorage.setItem('d360_xp', state.xp);
  localStorage.setItem('d360_completed', JSON.stringify(state.completed));
  localStorage.setItem('d360_streak', state.streak);
  renderStats();
}

function level() {
  return Math.floor(state.xp / 100) + 1;
}

function toast(t) {
  const el = $('#toast');
  el.textContent = t;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2300);
}

function renderStats() {
  const done = state.completed.length;
  const pct = Math.round((done / modules.length) * 100);

  $('#xpValue').textContent = state.xp;
  $('#levelValue').textContent = level();
  $('#doneValue').textContent = `${done}/7`;
  $('#progressText').textContent = `${pct}% completado`;
  $('#progressBar').style.width = pct + '%';
  $('#moduleCount').textContent = `${done}/7`;
  $('#streak').textContent = state.streak;

  $('#profileLevel').textContent =
    level() === 1
      ? 'Explorador novato'
      : level() < 4
      ? 'Líder en formación'
      : 'Líder 360°';
  $('#profileXP').textContent = state.xp;

  $$('.badge-card').forEach((b, i) =>
    b.classList.toggle('unlocked', [true, done > 0, state.xp >= 100, done === 7][i])
  );
}

function go(name) {
  $$('.screen').forEach((s) => s.classList.toggle('active', s.id === `screen-${name}`));
  $$('.nav-item').forEach((b) => b.classList.toggle('selected', b.dataset.go === name));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderModules() {
  $('#moduleList').innerHTML = modules
    .map(
      (m) => `
      <button class="module-card ${state.completed.includes(m.id) ? 'completed' : ''}" data-module="${m.id}">
        <span class="module-number" style="background:${m.color}">${m.icon}</span>
        <span class="module-info">
          <b>${m.title}</b>
          <small>${m.sub}</small>
        </span>
        <span class="module-status">${state.completed.includes(m.id) ? '✓' : '›'}</span>
      </button>`
    )
    .join('');

  $$('[data-module]').forEach((b) =>
    b.addEventListener('click', () => openLesson(Number(b.dataset.module)))
  );
}

const modal = $('#modalLayer');
const body = $('#modalBody');

function showModal(html) {
  body.innerHTML = html;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

$('#modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

function openLesson(id) {
  const m = modules.find((x) => x.id === id);
  if (!m) return;

  showModal(`
    <img class="lesson-character small" src="assets/img/ana-explicando.png" alt="Ana explicando">
    <span class="eyebrow">UNIDAD ${m.id} · APRENDE</span>
    <h2 id="modalTitle">${m.title}</h2>
    <img class="lesson-art" src="assets/unidades/unidad-${m.id}.png" onerror="this.onerror=null;this.src='assets/unidades/unidad-${m.id}.svg'" alt="Ilustración: ${m.title}">
    <p>${m.text}</p>
    <div class="lesson-box">
      <b>⭐ Idea clave</b>
      <p>${m.key}</p>
    </div>
    <div class="modal-actions">
      <button class="btn btn-purple" id="beginQuiz">Comenzar actividad →</button>
    </div>
  `);

  $('#beginQuiz').onclick = () => showQuestion(m);
}

function showQuestion(m) {
  showModal(`
    <img class="lesson-character" src="assets/img/max-pista.png" alt="Max te da una pista">
    <span class="eyebrow">UNIDAD ${m.id} · COMPRUEBA LO APRENDIDO</span>
    <h2 id="modalTitle">¡Tu turno!</h2>
    <p class="question">${m.q}</p>
    <div class="answer-list">
      ${m.a
        .map(
          (a, i) =>
            `<button class="answer-btn" data-answer="${i}">${String.fromCharCode(65 + i)}. ${a}</button>`
        )
        .join('')}
    </div>
    <div id="feedback"></div>
  `);

  $$('[data-answer]').forEach((b) => {
    b.onclick = () => {
      if ($('[data-answer].correct')) return;

      const chosen = Number(b.dataset.answer);
      const good = chosen === m.correct;

      $$('[data-answer]').forEach((x) => {
        x.disabled = true;
        if (Number(x.dataset.answer) === m.correct) x.classList.add('correct');
      });

      if (!good) b.classList.add('wrong');

      $('#feedback').innerHTML = `
        <img class="lesson-character" src="assets/img/${
          good ? 'ana-celebrando.png' : 'max-confundido.png'
        }" alt="${good ? 'Ana celebrando' : 'Max pensando'}">
        <div class="feedback ${good ? 'good' : 'bad'}">
          ${good ? '¡Excelente! +20 XP. ' : '¡Sigue intentando! '}${m.why}
        </div>
        <div class="modal-actions">
          <button class="btn btn-purple" id="finishQuestion">
            ${good ? 'Continuar' : 'Volver a intentarlo'}
          </button>
        </div>
      `;

      $('#finishQuestion').onclick = () => {
        if (good) {
          if (!state.completed.includes(m.id)) state.completed.push(m.id);
          state.xp += 20;
          save();
          renderModules();
          if (state.completed.length === 7) {
            toast('¡Increíble! Completaste todas las unidades 🎉');
          }
          closeModal();
        } else {
          showQuestion(m);
        }
      };
    };
  });
}

const challenges = [
  {
    q: 'Tu equipo no comprende una nueva tarea. ¿Qué haces primero?',
    a: [
      'Explicas el objetivo y escuchas sus dudas',
      'Les exiges terminar sin preguntar',
      'Cambias a todo el equipo'
    ],
    c: 0,
    why: 'La comunicación clara permite orientar el trabajo.'
  },
  {
    q: 'Una persona propone una mejora para el equipo. ¿Cómo respondes?',
    a: [
      'Ignoras la propuesta',
      'Escuchas y valoras su participación',
      'La sancionas por cuestionar'
    ],
    c: 1,
    why: 'La participación fortalece el compromiso y la coordinación.'
  },
  {
    q: 'El equipo está desmotivado ante una meta difícil. ¿Qué acción ayuda?',
    a: [
      'Reconocer avances y orientar el esfuerzo',
      'Ocultar la meta',
      'Evitar hablar con el equipo'
    ],
    c: 0,
    why: 'La motivación y el liderazgo ayudan a mantener el esfuerzo hacia los objetivos.'
  }
];

let challengeIndex = 0;

function challenge() {
  const c = challenges[challengeIndex % challenges.length];

  showModal(`
    <img class="lesson-character" src="assets/img/ana-pensando.png" alt="Ana pensando">
    <span class="eyebrow">RETO DE LIDERAZGO · ${challengeIndex + 1}/3</span>
    <h2 id="modalTitle">Toma una decisión</h2>
    <p class="question">${c.q}</p>
    <div class="answer-list">
      ${c.a.map((a, i) => `<button class="answer-btn" data-ch="${i}">${a}</button>`).join('')}
    </div>
    <div id="feedback"></div>
  `);

  $$('[data-ch]').forEach((b) => {
    b.onclick = () => {
      if ($('[data-ch].correct')) return;

      const ok = Number(b.dataset.ch) === c.c;

      $$('[data-ch]').forEach((x) => {
        x.disabled = true;
        if (Number(x.dataset.ch) === c.c) x.classList.add('correct');
      });

      if (!ok) b.classList.add('wrong');

      $('#feedback').innerHTML = `
        <img class="lesson-character" src="assets/img/${
          ok ? 'max-celebrando.png' : 'max-confundido.png'
        }" alt="${ok ? 'Max celebrando' : 'Max confundido'}">
        <div class="feedback ${ok ? 'good' : 'bad'}">
          ${ok ? '¡Buena decisión! +15 XP. ' : 'Revisa esta decisión. '}${c.why}
        </div>
        <div class="modal-actions">
          <button class="btn btn-purple" id="nextChallenge">
            ${challengeIndex === 2 ? 'Terminar reto' : 'Siguiente situación'}
          </button>
        </div>
      `;

      $('#nextChallenge').onclick = () => {
        if (ok) {
          state.xp += 15;
          save();
        }
        challengeIndex++;
        if (challengeIndex >= 3) {
          challengeIndex = 0;
          closeModal();
          toast('¡Reto terminado! Sigue practicando 🏆');
        } else {
          challenge();
        }
      };
    };
  });
}

function miniQuiz() {
  const m = modules[Math.floor(Math.random() * modules.length)];
  showQuestion(m);
}

function trueFalse() {
  const facts = [
    { q: 'La dirección se relaciona con orientar los esfuerzos de las personas.', a: true },
    { q: 'La Teoría Y considera que nadie puede asumir responsabilidades.', a: false },
    { q: 'El sistema participativo corresponde al Sistema 4 de Likert.', a: true }
  ];

  const f = facts[Math.floor(Math.random() * facts.length)];

  showModal(`
    <img class="lesson-character" src="assets/img/max-confundido.png" alt="Max pensando">
    <span class="eyebrow">MITO O REALIDAD</span>
    <h2 id="modalTitle">¿Qué opinas?</h2>
    <p class="question">${f.q}</p>
    <div class="answer-list">
      <button class="answer-btn" data-tf="true">💡 Realidad</button>
      <button class="answer-btn" data-tf="false">🤔 Mito</button>
    </div>
    <div id="feedback"></div>
  `);

  $$('[data-tf]').forEach((b) => {
    b.onclick = () => {
      const ok = (b.dataset.tf === 'true') === f.a;

      $$('[data-tf]').forEach((x) => (x.disabled = true));
      b.classList.add(ok ? 'correct' : 'wrong');

      $('#feedback').innerHTML = `
        <div class="feedback ${ok ? 'good' : 'bad'}">
          ${ok ? '¡Correcto! +10 XP' : 'No exactamente.'}
        </div>
        <button class="btn btn-purple" id="tfDone">Continuar</button>
      `;

      $('#tfDone').onclick = () => {
        if (ok) {
          state.xp += 10;
          save();
        }
        closeModal();
      };
    };
  });
}

$$('[data-go]').forEach((b) => b.addEventListener('click', () => go(b.dataset.go)));

$('#dailyChallenge').onclick = challenge;
$('#startChallenge').onclick = planeGame;

$('#resetProgress').onclick = () => {
if (confirm('¿Seguro que deseas borrar tus puntos y unidades completadas?')) {
state.xp = 0;
state.completed = [];
  localStorage.removeItem('d360_vids'); watched.length = 0; renderVideos();
save();
renderModules();
toast('Tu progreso se ha reiniciado');
}
};
$('#streakBtn').onclick = () => toast('¡Sigue aprendiendo cada día! 🔥');
renderStats();
renderModules();


const introScreen = document.getElementById("introScreen");
const introVideo = document.getElementById("introVideo");

const skipIntro = document.getElementById("skipIntro");
const soundIntro = document.getElementById("soundIntro");
const playIntro = document.getElementById("playIntro");


function finishIntro() {

    introScreen.classList.add("intro-hide");

    document.body.classList.remove("intro-lock");

    introVideo.pause();

    setTimeout(() => {
        introScreen.remove();
    }, 650);
}

// Omitir video
skipIntro.addEventListener("click", finishIntro);

// Cuando termine el video, entrar automáticamente
introVideo.addEventListener("ended", finishIntro);

// Activar o desactivar sonido
soundIntro.addEventListener("click", () => {

    introVideo.muted = !introVideo.muted;

    soundIntro.textContent = introVideo.muted
        ? "🔇 Activar sonido"
        : "🔊 Silenciar";
});

// Reproducir manualmente cuando el navegador
// no permite la reproducción automática
playIntro.addEventListener("click", async () => {

    try {
        await introVideo.play();
        playIntro.classList.add("is-hidden");

    } catch (error) {
        console.log("No se pudo reproducir el video:", error);
    }
});

// Intentar iniciar automáticamente
introVideo.play()
    .then(() => {
        playIntro.classList.add("is-hidden");
    })
    .catch(() => {
        playIntro.classList.remove("is-hidden");
    });

// Si el archivo no existe o no puede cargarse
introVideo.addEventListener("error", () => {

    playIntro.textContent = "Video no disponible";

    playIntro.classList.remove("is-hidden");

});


// Confeti al acertar
function confetti(){
  const cols=['#ff4fa3','#ffc83d','#27c6e8','#2ed39a','#8f5cff'];
  for(let i=0;i<36;i++){const s=document.createElement('i');s.className='confetti';
    s.style.left=Math.random()*100+'vw';s.style.background=cols[i%5];
    s.style.animationDelay=Math.random()*.4+'s';s.style.animationDuration=1.4+Math.random()+'s';
    document.body.appendChild(s);setTimeout(()=>s.remove(),3000);}
  if(navigator.vibrate) navigator.vibrate(40);
}
document.addEventListener('click',(e)=>{ if(e.target.closest('.answer-btn')) setTimeout(()=>{ if(document.querySelector('.answer-btn.correct:not(:disabled), .feedback.good')) confetti(); },60); });

// Botón de instalación (Android/Chrome)
let installEvt=null;
const installBtn=document.getElementById('installBtn');
window.addEventListener('beforeinstallprompt',(e)=>{e.preventDefault();installEvt=e;installBtn.style.display='flex';});
installBtn.addEventListener('click',async()=>{ if(!installEvt) return; installEvt.prompt(); await installEvt.userChoice; installEvt=null; installBtn.style.display='none'; });
window.addEventListener('appinstalled',()=>{installBtn.style.display='none';toast('¡App instalada! 🎉');});


// Sonidos (generados con Web Audio: no requieren archivos y funcionan sin internet)
let soundOn = localStorage.getItem('d360_sound') !== 'off';
let actx = null;
function tone(freq, start, dur, type = 'sine', vol = 0.22) {
  const o = actx.createOscillator(), g = actx.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, actx.currentTime + start);
  g.gain.exponentialRampToValueAtTime(vol, actx.currentTime + start + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + start + dur);
  o.connect(g).connect(actx.destination);
  o.start(actx.currentTime + start); o.stop(actx.currentTime + start + dur + 0.05);
}
function playSound(kind) {
  if (!soundOn) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === 'suspended') actx.resume();
    if (kind === 'good') { tone(523, 0, .14, 'triangle'); tone(659, .12, .14, 'triangle'); tone(784, .24, .28, 'triangle'); }
    else { tone(220, 0, .18, 'sawtooth', .16); tone(165, .16, .32, 'sawtooth', .16); }
  } catch (e) {}
}
document.addEventListener('click', (e) => {
  if (!e.target.closest('.answer-btn')) return;
  setTimeout(() => {
    if (document.querySelector('.feedback.good')) playSound('good');
    else if (document.querySelector('.feedback.bad')) playSound('bad');
  }, 60);
});

// Botón para activar o silenciar
const soundBtn = document.getElementById('soundToggle');
function paintSound() { soundBtn.textContent = soundOn ? '🔊' : '🔇'; soundBtn.setAttribute('aria-label', soundOn ? 'Silenciar sonidos' : 'Activar sonidos'); }
soundBtn.addEventListener('click', () => {
  soundOn = !soundOn;
  localStorage.setItem('d360_sound', soundOn ? 'on' : 'off');
  paintSound();
  if (soundOn) playSound('good');
});
paintSound();


/* ===== JUEGO: El desafío del líder =====
   Dirige un equipo durante 6 semanas. Cada decisión cambia 3 indicadores. */
const GM = [['m', '😊', 'Motivación'], ['p', '⚙️', 'Productividad'], ['c', '💬', 'Comunicación']];
// Opciones en orden: [la mejor, la peor, la intermedia]
const leaderEvents = [
  { e: '📣', t: 'Tu equipo no entiende la nueva tarea.', o: [
    { x: 'Explicar el objetivo y escuchar sus dudas', m: 8, p: 10, c: 15, w: 'Comunicar con claridad orienta el trabajo hacia el objetivo.' },
    { x: 'Exigir resultados sin preguntas', m: -15, p: 8, c: -15, w: 'Sin diálogo, la comunicación y la motivación se rompen.' },
    { x: 'Mandar un correo largo y esperar', m: -3, p: -5, c: -5, w: 'La comunicación debe ser de ida y vuelta, no solo informar.' }] },
  { e: '💡', t: 'Una persona propone una mejora para el equipo.', o: [
    { x: 'Escucharla y probar la idea', m: 15, p: 8, c: 10, w: 'La participación fortalece el compromiso del equipo.' },
    { x: 'Ignorar la propuesta', m: -12, p: 0, c: -8, w: 'Ignorar ideas apaga la iniciativa de las personas.' },
    { x: 'Aceptarla sin analizarla', m: 5, p: -10, c: 0, w: 'Escuchar sí, pero también hay que analizar antes de decidir.' }] },
  { e: '😮‍💨', t: 'El equipo está desmotivado ante una meta difícil.', o: [
    { x: 'Reconocer avances y orientar el esfuerzo', m: 18, p: 8, c: 5, w: 'La motivación y el liderazgo mantienen el esfuerzo hacia la meta.' },
    { x: 'Presionar con más horas de trabajo', m: -18, p: 10, c: -5, w: 'La presión sola agota al equipo y baja su ánimo.' },
    { x: 'Prometer un premio que no puedes cumplir', m: 8, p: -5, c: -12, w: 'Las promesas vacías dañan la confianza.' }] },
  { e: '⚔️', t: 'Dos compañeros están en conflicto.', o: [
    { x: 'Reunirlos y mediar hasta lograr un acuerdo', m: 10, p: 5, c: 15, w: 'Un líder media y favorece el entendimiento.' },
    { x: 'Ignorarlo y esperar que se resuelva', m: -10, p: -8, c: -10, w: 'Los conflictos sin atender crecen.' },
    { x: 'Apoyar al más productivo', m: -15, p: 5, c: -12, w: 'Tomar partido divide al equipo.' }] },
  { e: '⏰', t: 'Se acerca una fecha límite importante.', o: [
    { x: 'Coordinar prioridades con el equipo', m: 5, p: 15, c: 8, w: 'Coordinar esfuerzos es parte esencial de dirigir.' },
    { x: 'Que cada quien improvise', m: -5, p: -12, c: -10, w: 'Sin orientación, el trabajo se dispersa.' },
    { x: 'Hacerlo todo tú mismo', m: -10, p: 8, c: -8, w: 'Dirigir es lograr resultados con las personas, no en lugar de ellas.' }] },
  { e: '🏅', t: 'Alguien logró un resultado excelente.', o: [
    { x: 'Reconocerlo públicamente', m: 18, p: 6, c: 8, w: 'El reconocimiento motiva y refuerza buenas conductas.' },
    { x: 'Decir que es su obligación', m: -15, p: -3, c: -8, w: 'Sin reconocimiento, baja la motivación.' },
    { x: 'Darle más trabajo sin decir nada', m: -12, p: 5, c: -10, w: 'Premiar con más carga sin comunicar desmotiva.' }] },
  { e: '🔄', t: 'Habrá un cambio en el proceso de trabajo.', o: [
    { x: 'Explicar el porqué y pedir opiniones', m: 8, p: 8, c: 15, w: 'Explicar los cambios reduce la resistencia.' },
    { x: 'Imponerlo sin explicar', m: -12, p: 5, c: -15, w: 'Imponer sin comunicar genera rechazo.' },
    { x: 'Aplazar el anuncio', m: -5, p: -8, c: -8, w: 'Retrasar la comunicación genera incertidumbre.' }] },
  { e: '🧑‍🤝‍🧑', t: 'Llega un integrante nuevo al equipo.', o: [
    { x: 'Presentarlo y asignarle un guía', m: 12, p: 8, c: 12, w: 'Integrar a las personas facilita la coordinación.' },
    { x: 'Dejar que se las arregle solo', m: -10, p: -10, c: -8, w: 'Sin orientación, la persona no sabe cómo contribuir.' },
    { x: 'Darle las tareas más difíciles', m: -8, p: 3, c: -5, w: 'Asignar sin orientar puede abrumar.' }] }
];
/* ===== JUEGO: Vuelo del líder =====
   Pilota el avión y atraviesa la nube con la mejor decisión. Usa las situaciones de leaderEvents. */
let P = null;
const PLANE_SVG = '<svg viewBox="0 0 64 72"><path d="M32 2C36 2 38 10 38 18V30L60 44V50L38 44V58L46 64V68L32 64L18 68V64L26 58V44L4 50V44L26 30V18C26 10 28 2 32 2Z" fill="#fff" stroke="#5b34e8" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="32" cy="17" rx="4.2" ry="8" fill="#27c6e8"/><path d="M26 44L6 49M38 44L58 49" stroke="#ff4fa3" stroke-width="3" stroke-linecap="round"/></svg>';
const PLANE_ROUNDS = 8;

function planeGame() {
  let L = document.getElementById('planeLayer');
  if (!L) { L = document.createElement('div'); L.id = 'planeLayer'; document.body.appendChild(L); }
  L.innerHTML = `
    <div class="g-top"><button class="g-x" id="pX" aria-label="Salir">✕</button><span class="g-round" id="pRound">Vuelo del líder</span><span class="g-score" id="pLives">❤️❤️❤️</span></div>
    <div class="p-prompt" id="pPrompt">✈️ Elige la nube correcta</div>
    <div class="p-sky" id="pSky">
      <i class="p-deco" style="left:8%;animation-duration:7s"></i><i class="p-deco" style="left:70%;animation-duration:9s;animation-delay:-3s"></i><i class="p-deco" style="left:40%;animation-duration:11s;animation-delay:-6s"></i>
      <div class="p-clouds" id="pClouds"></div>
      <div class="p-plane" id="pPlane">${PLANE_SVG}</div>
      <div class="p-fb" id="pFb"></div>
      <div class="p-overlay" id="pOv"></div>
    </div>
    <div class="p-ctrl"><button id="pL" aria-label="Izquierda">◀</button><span id="pScore">⚡ 0</span><button id="pR" aria-label="Derecha">▶</button></div>`;
  L.classList.add('open'); document.body.classList.add('intro-lock');
  const me = P = { r: 0, lives: 3, ok: 0, xp: 0, lane: 1, x: 0.5, prev: 0.5, state: 'intro', t: 0, fall: 10, clouds: [], tm: null, ev: [...leaderEvents].sort(() => Math.random() - .5).slice(0, PLANE_ROUNDS), last: performance.now() };
  const close = () => { clearTimeout(me.tm); me.state = 'off'; L.classList.remove('open'); document.body.classList.remove('intro-lock'); };
  $('#pX').onclick = () => { if (me.state === 'intro' || me.state === 'end' || confirm('¿Salir del juego? Perderás esta partida.')) close(); };
  const move = (d) => { me.lane = Math.max(0, Math.min(2, me.lane + d)); };
  $('#pL').onclick = () => move(-1); $('#pR').onclick = () => move(1);
  const sky = $('#pSky');
  const laneAt = (e) => { const r = sky.getBoundingClientRect(); me.lane = Math.max(0, Math.min(2, Math.floor((e.clientX - r.left) / r.width * 3))); };
  sky.onpointerdown = (e) => { if (e.target.closest('button')) return; laneAt(e); sky.setPointerCapture(e.pointerId); sky.onpointermove = laneAt; };
  sky.onpointerup = sky.onpointercancel = () => { sky.onpointermove = null; };
  document.onkeydown = (e) => { if (me.state === 'off') return; if (e.key === 'ArrowLeft') move(-1); if (e.key === 'ArrowRight') move(1); };

  $('#pOv').innerHTML = `<div class="g-card"><span class="eyebrow">NUEVA MISIÓN</span><h2>Vuelo del líder</h2>
    <p>Pilota tu avión ✈️ y atraviesa la <b>nube con la mejor decisión</b> antes de que lleguen a ti. Muévete tocando un carril, deslizando el dedo o con las flechas ◀ ▶.<br>Tienes 3 ❤️: si eliges una nube de tormenta, pierdes una.</p>
    <button class="btn btn-purple" id="pGo">¡Despegar! →</button></div>`;
  $('#pGo').onclick = () => { $('#pOv').innerHTML = ''; round(); };

  function round() {
    const ev = me.ev[me.r]; me.t = 0; me.state = 'fly'; me.fall = Math.max(6, 10.5 - me.r * 0.5);
    $('#pRound').textContent = `Vuelo ${me.r + 1} de ${PLANE_ROUNDS}`;
    $('#pPrompt').innerHTML = `<span>${ev.e}</span> ${ev.t}`;
    $('#pFb').className = 'p-fb';
    const opts = ev.o.map((o, i) => ({ ...o, ok: i === 0 })).sort(() => Math.random() - .5);
    $('#pClouds').innerHTML = opts.map((o, i) => `<div class="p-cloud" style="left:${i * 33.333 + 1.2}%"><span>${o.x}</span></div>`).join('');
    me.clouds = opts.map((o, i) => ({ ...o, el: $('#pClouds').children[i] }));
  }
  function judge() {
    me.state = 'fb';
    const c = me.clouds[me.lane], good = me.clouds.find((x) => x.ok), fb = $('#pFb');
    me.clouds.forEach((x) => { if (x !== c && x !== good) x.el.classList.add('dim'); });
    if (c.ok) {
      me.ok++; me.xp += 12; c.el.classList.add('good'); playSound('good'); confetti();
      fb.innerHTML = `<b>¡Gran decisión! +12 XP</b><br>${c.w}`; fb.className = 'p-fb show good';
    } else {
      me.lives--; c.el.classList.add('bad'); good.el.classList.add('good'); playSound('bad'); if (navigator.vibrate) navigator.vibrate(120);
      $('#pPlane').classList.add('hit'); setTimeout(() => $('#pPlane').classList.remove('hit'), 600);
      fb.innerHTML = `<b>¡Turbulencia!</b> La mejor opción era: <u>${good.x}</u><br>${good.w}`; fb.className = 'p-fb show bad';
    }
    $('#pLives').textContent = '❤️'.repeat(me.lives) + '🖤'.repeat(3 - me.lives);
    $('#pScore').textContent = '⚡ ' + me.xp;
    me.tm = setTimeout(() => { me.r++; (me.lives <= 0 || me.r >= PLANE_ROUNDS) ? end() : round(); }, 3200);
  }
  function end() {
    me.state = 'end'; $('#pFb').className = 'p-fb'; $('#pClouds').innerHTML = '';
    const out = me.lives <= 0, stars = out ? 0 : me.ok >= 7 ? 3 : me.ok >= 5 ? 2 : 1, bonus = out ? 0 : 20, total = me.xp + bonus;
    state.xp += total; save();
    const T = [['¡Aterrizaje de emergencia!', 'Te quedaste sin vidas. Repasa las unidades y vuelve a despegar.', 'max-confundido'],
      ['¡Aterrizaste!', 'Completaste el vuelo. Repasa los videos para afinar tus decisiones.', 'ana-explicando'],
      ['¡Buen piloto líder!', 'Elegiste varias decisiones acertadas. ¡Sigue así!', 'ana-celebrando'],
      ['¡Líder 360°!', 'Volaste casi perfecto: tus decisiones fueron muy acertadas.', 'max-celebrando']][stars];
    $('#pRound').textContent = 'Resultado';
    $('#pOv').innerHTML = `<div class="g-card"><img class="g-ana" style="height:110px;margin:-6px auto 0;display:block" src="assets/img/${T[2]}.png" alt="">
      <div class="g-stars">${[1, 2, 3].map((n) => `<span class="${n <= stars ? 'on' : ''}">★</span>`).join('')}</div><h2>${T[0]}</h2><p>${T[1]}</p>
      <p class="g-sum">Nubes correctas: <b>${me.ok}/${me.r}</b> · XP ganado: <b>+${total}</b>${bonus ? ' (incluye +20 por terminar)' : ''}</p>
      <button class="btn btn-purple" id="pAgain">Volar de nuevo</button><button class="g-exit" id="pExit">Salir</button></div>`;
    if (stars >= 2) { playSound('good'); confetti(); } else playSound('bad');
    $('#pAgain').onclick = planeGame; $('#pExit').onclick = close;
  }
  function tick(now) {
    if (me.state === 'off' || !L.classList.contains('open')) return;
    const dt = Math.min(0.05, (now - me.last) / 1000); me.last = now;
    const target = me.lane * 0.3333 + 0.1667; me.prev = me.x; me.x += (target - me.x) * Math.min(1, dt * 9);
    const H = sky.clientHeight, pl = $('#pPlane');
    pl.style.left = me.x * 100 + '%'; pl.style.transform = `translateX(-50%) rotate(${Math.max(-25, Math.min(25, (me.x - me.prev) * 4000 * dt * 10))}deg)`;
    if (me.state === 'fly') {
      me.t += dt; const p = Math.min(1, me.t / me.fall), ch = 112;
      me.clouds.forEach((c) => { c.el.style.transform = `translateY(${-ch + p * (H - 70)}px)`; });
      if (p >= 1) judge();
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame((t) => { me.last = t; tick(t); });
}

/* ===== MINI CLASES ANIMADAS (videos dentro de la app) ===== */
const narrDur = {"1": [11.57, 10.65, 8.31, 5.04], "2": [9.25, 10.46, 8.76, 4.51], "3": [7.16, 9.33, 8.12, 5.85], "4": [10.25, 10.97, 8.58, 5.19], "5": [7.56, 5.28, 7.58, 5.15], "6": [6.32, 7.05, 6.49, 3.4], "7": [6.41, 5.83, 6.62, 4.47]};
// Narración: archivos MP3 (compatibles con iPhone y todos los navegadores). Si uno falla, usa la voz del dispositivo.
function vNarrate(i, n, dur) {
  if (!soundOn || !V || !V.audio) return;
  const a = V.audio; a.src = `assets/audio/u${V.id}-${i}.mp3`;
  const p = a.play(); if (p && p.catch) p.catch(() => vSpeak(n, dur * 1000));
}
const videoScenes = {
  1: [['Dirigir es orientar', 'La dirección es la etapa del proceso administrativo que pone en marcha lo planeado y organizado. Su misión es orientar los esfuerzos de las personas hacia los objetivos de la organización.', [['🧭', 'Guiar'], ['🎯', 'Objetivos'], ['👥', 'Personas']]],
      ['Guiar, influir y coordinar', 'Para lograrlo, quien dirige guía al equipo, influye en su forma de trabajar con la comunicación y el ejemplo, y coordina las actividades para que todos avancen en la misma dirección.', [['🧭', 'Guiar'], ['🌟', 'Influir'], ['🔗', 'Coordinar']]],
      ['De los planes a la acción', 'Sin dirección, los planes se quedan en el papel. Dirigir convierte lo planeado en acciones concretas, día a día, a través de las personas.', [['📝', 'Planes'], ['🗣️', 'Orientación'], ['✅', 'Resultados']]]],
  2: [['Dirección en todos los niveles', 'La dirección no es solo del jefe principal. Se ejerce en los distintos niveles jerárquicos de la organización, y todos contribuyen a coordinar el trabajo.', [['🏛️', 'Alta'], ['🏢', 'Media'], ['🔧', 'Operativa']]],
      ['Alta dirección y dirección media', 'En la alta dirección se definen el rumbo y las grandes decisiones. En la dirección media esas decisiones se traducen en programas y se coordina a las distintas áreas.', [['🔭', 'Rumbo'], ['🗂️', 'Programas'], ['🔗', 'Coordinación']]],
      ['El nivel operativo', 'En el nivel operativo se guía el trabajo diario del personal y se cuida que las tareas se cumplan. Cada nivel tiene responsabilidades propias.', [['👷', 'Supervisión'], ['📋', 'Tareas'], ['🤝', 'Apoyo']]]],
  3: [['Dos formas de ver a las personas', 'Douglas McGregor presentó dos perspectivas sobre las personas en el trabajo: la Teoría X y la Teoría Y.', [['👨‍🏫', 'McGregor'], ['❌', 'Teoría X'], ['✅', 'Teoría Y']]],
      ['Teoría X: control', 'La Teoría X parte de supuestos tradicionales: considera que las personas necesitan control, supervisión cercana y reglas claras para cumplir.', [['👀', 'Control'], ['📏', 'Reglas'], ['⏰', 'Presión']]],
      ['Teoría Y: confianza', 'La Teoría Y considera que las personas pueden asumir responsabilidades y autodirigirse cuando se les da confianza y participación.', [['🤝', 'Confianza'], ['💡', 'Participación'], ['🙋', 'Responsabilidad']]]],
  4: [['Cuatro sistemas administrativos', 'Rensis Likert describió cuatro sistemas administrativos. Se diferencian por la confianza, la comunicación, la toma de decisiones y la participación de los miembros.', [['🤝', 'Confianza'], ['💬', 'Comunicación'], ['🗳️', 'Decisiones']]],
      ['Sistemas autoritarios', 'En el autoritario explotador, las decisiones vienen de arriba y casi no hay confianza. En el autoritario benevolente, el jefe sigue decidiendo, pero con cierta condescendencia.', [['🔒', 'Explotador'], ['🙂', 'Benevolente']]],
      ['Consultivo y participativo', 'En el sistema consultivo se pide opinión al equipo. En el participativo hay mucha confianza y los miembros participan en las decisiones.', [['💬', 'Consultivo'], ['🤝', 'Participativo']]]],
  5: [['Poner en marcha', 'La dirección permite poner en marcha lo planeado y organizado. Es el momento en que las ideas se convierten en trabajo real.', [['📝', 'Planear'], ['🗂️', 'Organizar'], ['▶️', 'Dirigir']]],
      ['Tres apoyos clave', 'Para hacerlo, la dirección se apoya en la comunicación, el liderazgo y la motivación.', [['💬', 'Comunicación'], ['⭐', 'Liderazgo'], ['🔥', 'Motivación']]],
      ['Hacia los objetivos', 'Con estos elementos se orienta el trabajo de las personas para que sus esfuerzos avancen hacia los objetivos de la organización.', [['👥', 'Equipo'], ['➡️', 'Orientación'], ['🎯', 'Objetivos']]]],
  6: [['Las personas, en el centro', 'Dirigir implica relacionarse con las personas de la organización. Ellas son el centro de esta función.', [['👥', 'Personas'], ['🤝', 'Relaciones']]],
      ['Coordinar esfuerzos', 'La coordinación ayuda a integrar los esfuerzos de cada persona, para que el trabajo del equipo encaje y avance.', [['🔗', 'Coordinación'], ['🧩', 'Integración']]],
      ['Comunicar y relacionarse', 'La comunicación y el manejo de las relaciones mantienen al equipo orientado hacia los objetivos comunes.', [['💬', 'Comunicación'], ['🤝', 'Relaciones'], ['🎯', 'Objetivos comunes']]]],
  7: [['Una visión humana', 'La Teoría Z plantea una visión de la organización que destaca la confianza y las relaciones humanas.', [['❤️', 'Confianza'], ['🤝', 'Relaciones']]],
      ['Compromiso y participación', 'También resalta el compromiso y la participación de las personas en la vida de la organización.', [['🙌', 'Compromiso'], ['🗳️', 'Participación']]],
      ['El vínculo con la organización', 'Pone atención en el vínculo entre las personas y la organización, y en cómo ambas se fortalecen mutuamente.', [['🏢', 'Organización'], ['🔗', 'Vínculo'], ['👥', 'Personas']]]]
};
const watched = JSON.parse(localStorage.getItem('d360_vids') || '[]');
const artImg = (id) => `<img src="assets/unidades/unidad-${id}.png" onerror="this.onerror=null;this.src='assets/unidades/unidad-${id}.svg'" alt="">`;

function renderVideos() {
  $('#vidCount').textContent = `${watched.length}/${modules.length}`;
  $('#videoList').innerHTML = modules.map((m) => `
    <button class="vid-card" data-vid="${m.id}">
      <div class="vid-thumb">${artImg(m.id)}<span class="vid-play">▶</span></div>
      <div class="vid-info"><small>VIDEO ${m.id} · 1 min</small><b>${m.title}</b><span>${watched.includes(m.id) ? '✅ Visto' : '🎬 Mini clase animada'}</span></div>
    </button>`).join('');
  $$('[data-vid]').forEach((b) => b.onclick = () => playVideo(Number(b.dataset.vid)));
}

let V = null;
const vMascots = ['ana-explicando', 'max-saludando', 'ana-pensando', 'max-celebrando'];
function vStop() { if (V) { V.tok++; if (V.audio) V.audio.pause(); } try { speechSynthesis.cancel(); } catch (e) {} }
function vClose() { vStop(); const L = $('#vidLayer'); L.classList.remove('open'); L.innerHTML = ''; document.body.classList.remove('intro-lock'); renderVideos(); }
function vSpeak(txt, maxMs) {
  return new Promise((res) => {
    const t = setTimeout(res, maxMs);
    if (!soundOn || !('speechSynthesis' in window)) { clearTimeout(t); return res(); }
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(txt); u.lang = 'es-MX';
      const v = speechSynthesis.getVoices().find((x) => /^es/i.test(x.lang)); if (v) u.voice = v;
      u.onend = u.onerror = () => { clearTimeout(t); res(); };
      speechSynthesis.speak(u);
    } catch (e) { clearTimeout(t); res(); }
  });
}

function playVideo(id) {
  const m = modules.find((x) => x.id === id);
  const sc = [...videoScenes[id], ['Idea clave', m.key, [['⭐', 'Idea clave']]]];
  let L = document.getElementById('vidLayer');
  if (!L) { L = document.createElement('div'); L.id = 'vidLayer'; document.body.appendChild(L); }
  L.innerHTML = `
    <div class="v-bars">${sc.map(() => '<i><b></b></i>').join('')}</div>
    <div class="v-top"><button class="g-x" id="vX" aria-label="Cerrar">✕</button><span class="v-title">${m.title}</span><button class="g-x" id="vSnd" aria-label="Voz"></button></div>
    <div class="v-stage" id="vStage"></div>
    <div class="v-sub" id="vSub"></div>
    <div class="v-ctrl"><button id="vPrev" aria-label="Anterior">⏮</button><button id="vPlay" class="main" aria-label="Pausa">⏸</button><button id="vNext" aria-label="Siguiente">⏭</button></div>`;
  L.classList.add('open'); document.body.classList.add('intro-lock');
  V = { id, i: 0, tok: 0, paused: false, audio: new Audio() };
  V.audio.preload = 'auto';
  const paintSnd = () => { $('#vSnd').textContent = soundOn ? '🔊' : '🔇'; };
  paintSnd();

  function scene(i) {
    vStop(); const tok = V.tok; V.i = i; V.paused = false; $('#vPlay').textContent = '⏸';
    if (i >= sc.length) return end();
    const [t, n, chips] = sc[i];
    const words = n.split(' '), real = (narrDur[id] || [])[i], dur = real ? real + 0.5 : Math.max(5, words.length * 0.4 + 1.5);
    $$('.v-bars i b').forEach((b, k) => { b.style.transition = 'none'; b.style.width = k < i ? '100%' : '0'; });
    const cur = $$('.v-bars i b')[i]; void cur.offsetWidth; cur.style.transition = `width ${dur}s linear`; cur.style.width = '100%';
    const mascot = i === sc.length - 1 ? 'ana-celebrando' : vMascots[i % 3];
    $('#vStage').className = 'v-stage';
    $('#vStage').innerHTML = `
      ${i === 0 ? `<div class="v-art">${artImg(id)}</div>` : ''}
      <h3 class="v-h" key="${i}">${t}</h3>
      <div class="v-chips">${chips.map((c, k) => `<div class="v-chip" style="animation-delay:${0.5 + k * Math.min(1.2, dur / (chips.length + 1))}s"><span>${c[0]}</span><b>${c[1]}</b></div>`).join('')}</div>
      <img class="v-mascot" src="assets/img/${mascot}.png" alt="">`;
    $('#vSub').innerHTML = words.map((w, k) => `<span style="animation-delay:${(k * (dur - 1.2) / words.length).toFixed(2)}s">${w} </span>`).join('');
    vNarrate(i, n, dur);
    new Promise((r) => setTimeout(r, dur * 1000)).then(() => { if (tok === V.tok && !V.paused) scene(i + 1); });
  }
  function end() {
    vStop();
    $$('.v-bars i b').forEach((b) => { b.style.transition = 'none'; b.style.width = '100%'; });
    const first = !watched.includes(id);
    if (first) { watched.push(id); localStorage.setItem('d360_vids', JSON.stringify(watched)); state.xp += 10; save(); }
    $('#vSub').innerHTML = '';
    $('#vStage').innerHTML = `<div class="g-card v-end"><div class="v-big">🎉</div><h2>¡Mini clase completada!</h2>
      <p>${first ? 'Ganaste <b>+10 XP</b> por ver este video.' : 'Puedes repasarla cuando quieras.'}</p>
      <button class="btn btn-purple" id="vLesson">Ir a la unidad</button><button class="g-exit" id="vAgain">Ver de nuevo</button></div>`;
    playSound('good'); confetti();
    $('#vLesson').onclick = () => { vClose(); openLesson(id); };
    $('#vAgain').onclick = () => scene(0);
  }
  $('#vX').onclick = vClose;
  $('#vSnd').onclick = () => { soundOn = !soundOn; localStorage.setItem('d360_sound', soundOn ? 'on' : 'off'); paintSnd(); if (typeof paintSound === 'function') paintSound(); if (!V.paused && V.i < sc.length) scene(V.i); };
  $('#vPrev').onclick = () => scene(Math.max(0, V.i - 1));
  $('#vNext').onclick = () => scene(Math.min(sc.length, V.i + 1));
  $('#vPlay').onclick = () => {
    if (V.i >= sc.length) return scene(0);
    if (!V.paused) { V.paused = true; vStop(); $('#vPlay').textContent = '▶'; $('#vStage').classList.add('paused'); const b = $$('.v-bars i b')[V.i]; b.style.transition = 'none'; b.style.width = getComputedStyle(b).width; }
    else scene(V.i);
  };
  scene(0);
}
renderVideos();
