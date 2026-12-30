/* Futurit. Sin librerías. El español vive en el HTML; aquí solo está el inglés y lo que se calcula. */
const FORMULARIO = 'https://formspree.io/f/mnjrjjdj';
const CORREO = 'aplicacionfuturit@gmail.com';

const EN = {
  saltar: 'Skip to content', n1: 'An example', n2: 'The app', n3: 'Try it', n4: 'Questions', avisame: 'Notify me',
  h1: 'See where your money is heading.', lede: 'Note down what you have and what you save. Futurit shows you how it is going and where it could get to.',
  cta: 'Tell me when it is out', pista: 'Drag me', supuesto: 'Starting with €10,000 and assuming 5% a year. It is a simulation, not a promise.',
  'v-h': 'Fifteen years in one line',
  v1: 'You start with what you have', 'v1-p': '€10,000 and €300 a month. That is all it takes to draw the line.',
  v2: 'You get a raise', 'v2-p': 'You put in €100 more each month and see right away how much the ending changes.',
  v3: 'The market drops 25%', 'v3-p': 'It happens. You see how much is the drop and how much is what you saved.',
  v4: 'Time for the flat deposit', 'v4-p': 'You take out €20,000. Goal reached, and the line carries on from there.',
  v5: 'And here you are', 'v5-p': 'With raises, a drop and a flat along the way. And knowing where every euro comes from.',
  'v-nota': 'A made-up story, assuming 5% a year except for the drop. Real results can be lower, including losses.',
  'a-h': 'What you have, without spreadsheets',
  hoy: 'Today', 'hoy-p': 'How much you have and whether you are ahead of or behind your plan.', 'hoy-alt': 'Futurit Today screen: net worth, chart and this month’s contribution',
  futuro: 'Future', 'futuro-p': 'How much you could have, if it goes well and if it goes badly. Move the years and see.', 'futuro-alt': 'Futurit Future screen: projection with a bad and a good scenario',
  cartera: 'Portfolio', 'cartera-p': 'Where it is spread and what the market has done in each place.', 'cartera-alt': 'Futurit Portfolio screen: coloured breakdown and list of assets',
  'p1-h': 'What if you join forces?', 'p1-p': 'Add your people and see how far you would get in 20 years, with €300 a month each.',
  g1: 'You', g2: 'Your partner', g3: 'Your sister', g4: 'Your best friend',
  'p2-h': 'What if it starts badly?', 'p2-p': 'The first years do not always help. Add a few bad ones and see how much the ending changes.',
  m0: 'None', m3: '3 bad years', m6: '6 bad years',
  't-h': 'What you have is nobody else’s business', t1: 'No account', 't1-p': 'Open the app and start. We do not even ask for your email.',
  t2: 'No bank link', 't2-p': 'You write down the amounts. Nobody connects to your accounts.',
  t3: 'On your phone', 't3-p': 'Stored encrypted on your phone. Only if you ask the coach is a summary sent to Google to answer you.',
  'f-h': 'Common questions',
  q1: 'Is Futurit financial advice?', a1: 'No. It is an educational simulation tool. It does not provide regulated investment recommendations or replace a professional advisor.',
  q2: 'Where is my data stored?', a2: 'In the app, data stays on your device. This website only collects your email if you join the waitlist.',
  q3: 'When will it be available?', a3: 'We are preparing the App Store and Google Play launch. Join the waitlist and we will let you know when Futurit is ready.',
  q4: 'Does the app cost money?', a4: 'Tracking, simulating and following your goals will be free. Futurit Plus, with more saved plans and unbranded reports, may arrive later as an in-app purchase. There is no charge today.',
  q5: 'What data does the AI coach use?', a5: 'Only if you use it: your question and a summary of your simulation. Futurit sends them to Google Gemini to generate the reply. If you do not use it, the rest of the app stays on your phone.',
  q6: 'What data does this website collect?', a6: 'Only your email if you join the waitlist, plus your consent records. We do not sell your data. The Privacy Policy has the details.',
  'l-h': 'We will tell you when it is out', 'l-p': 'Coming soon to iPhone and Android. One email on launch day, and you can unsubscribe anytime.', 'l-correo': 'Your email',
  terms: 'I confirm I am at least 16 years old and I have read and accept the <button type="button" class="modal-link" data-type="terms">Terms & Conditions</button>, the <button type="button" class="modal-link" data-type="privacy">Privacy Policy</button> and the <button type="button" class="modal-link" data-type="legal">Legal Notice</button>.',
  marketing: 'I agree to receive promotional emails and Futurit updates (optional). I can unsubscribe at any time.',
  'l-nota': 'We use your email only for the waitlist. Submissions are processed by <a href="https://formspree.io" target="_blank" rel="noopener noreferrer">Formspree</a>. Joining does not guarantee access or a launch date.',
  pie1: 'Terms', pie2: 'Privacy', pie3: 'Legal Notice', pie4: 'Contact',
  'pie-nota': 'Futurit is a project in development. Site content is for information only and is not financial advice or an offer.',
  ck: 'We store your language and this choice in your browser. The form uses Formspree. More in the <button type="button" class="modal-link" data-type="cookies">Cookie Policy</button>.',
  'ck-no': 'Reject non-essential', 'ck-si': 'Accept',
};
const EN_ETIQUETAS = {
  nav: 'Main', punto: 'Years and monthly savings: left and right change the years; up and down, what you save', gente: 'Who joins in',
  malos: 'Bad years at the start', idioma: 'Language', cerrar: 'Close',
};

const $ = (id) => document.getElementById(id);
const acotar = (n, a, b) => Math.min(b, Math.max(a, n));
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const guardado = { leer: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, poner: (k, v) => { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento también funciona */ } } };
let idioma = guardado.leer('futurit-lang') === 'en' ? 'en' : 'es';
const di = (es, en) => (idioma === 'en' ? en : es);
const euros = (n, paso = 1000) => {
  const v = String(Math.round(n / paso) * paso).replace(/\B(?=(\d{3})+$)/g, di('.', ','));
  return di(`${v} €`, `€${v}`);
};

/** Valor mes a mes. `tasa` y `mensual` pueden depender del mes; `extra` suma o resta una vez. */
function simular({ inicio, meses, mensual, tasa, extra = () => 0 }) {
  const serie = [inicio];
  for (let m = 1; m <= meses; m += 1) serie.push(serie[m - 1] * (1 + tasa(m)) + mensual(m) + extra(m));
  return serie;
}
const anual = (pct) => (1 + pct / 100) ** (1 / 12) - 1;
const trazo = (ps) => `M${ps.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}`;
const alCambiarIdioma = [];

/* 1. Portada */
function portada() {
  const caja = $('portada');
  const punto = $('punto');
  const pista = $('pista');
  const ANOS = 30;
  const TOPE = 1500;
  let anos = 10;
  let mensual = 500;
  let W = 0;
  let H = 0;
  let zona = null;

  function medir() {
    W = caja.clientWidth;
    H = caja.clientHeight;
    const movil = W <= 900;
    const r = movil ? 72 : 104;
    caja.style.setProperty('--r', `${r}px`);
    if (movil) {
      const texto = caja.querySelector('.portada-texto');
      const lectura = texto.offsetTop + texto.offsetHeight + 22;
      caja.style.setProperty('--lectura', `${lectura}px`);
      caja.style.setProperty('--alto', `${H}px`);
      const arriba = Math.min(lectura + 160, H - 190);
      zona = { x0: W * 0.36, x1: W - r / 2 - 14, y0: arriba, y1: H - 116, hoy: [W * 0.14, H - 92], grosor: 26 };
    } else {
      zona = { x0: W * 0.52, x1: W - r / 2 - 36, y0: 140, y1: H * 0.6, hoy: [W * 0.17, H * 0.86], grosor: 44 };
    }
    $('lienzo').setAttribute('viewBox', `0 0 ${W} ${H}`);
    pintar();
  }

  function pintar() {
    const { x0, x1, y0, y1, hoy, grosor } = zona;
    const px = x0 + ((x1 - x0) * (anos - 1)) / (ANOS - 1);
    const py = y1 - ((y1 - y0) * mensual) / TOPE;
    const meses = Math.round(anos * 12);
    const serie = simular({ inicio: 10000, meses, mensual: () => mensual, tasa: () => anual(5) });
    const fin = serie[meses];
    const [hx, hy] = hoy;
    const ps = [[-60, hy + 40], [hx * 0.52, hy - 62], [hx, hy]];
    const n = 40;
    for (let i = 1; i <= n; i += 1) {
      const m = (meses * i) / n;
      const v = serie[Math.floor(m)] + (serie[Math.ceil(m)] - serie[Math.floor(m)]) * (m % 1);
      ps.push([hx + ((px - hx) * i) / n, hy + ((py - hy) * (v - 10000)) / (fin - 10000 || 1)]);
    }
    const [ax, ay] = ps[ps.length - 4];
    const cuesta = (py - ay) / (px - ax);
    $('l-valor').setAttribute('d', trazo(ps));
    $('l-valor').setAttribute('stroke-width', grosor);
    $('l-futuro').setAttribute('d', `M${px} ${py}L${W + 40} ${py + cuesta * (W + 40 - px)}`);
    punto.style.transform = `translate(${px}px, ${py}px)`;
    pista.style.transform = `translate(${px}px, ${py}px) translate(-50%, ${W <= 900 ? -86 : -112}px)`;
    const a = Math.round(anos);
    const cifra = euros(fin);
    const texto = di(`en ${a} ${a === 1 ? 'año' : 'años'}, ahorrando ${euros(mensual, 1)} al mes`, `in ${a} ${a === 1 ? 'year' : 'years'}, saving ${euros(mensual, 1)} a month`);
    $('cifra').textContent = cifra;
    $('cifra-texto').textContent = texto;
    punto.setAttribute('aria-valuenow', a);
    punto.setAttribute('aria-valuetext', `${cifra} ${texto}`);
  }

  let agarre = null;
  const mover = (e) => {
    const b = caja.getBoundingClientRect();
    const { x0, x1, y0, y1 } = zona;
    anos = Math.round((1 + acotar((e.clientX - b.left - agarre[0] - x0) / (x1 - x0), 0, 1) * (ANOS - 1)) * 4) / 4;
    mensual = Math.round((acotar((y1 - (e.clientY - b.top - agarre[1])) / (y1 - y0), 0, 1) * TOPE) / 25) * 25;
    pintar();
  };
  punto.addEventListener('pointerdown', (e) => {
    const r = punto.getBoundingClientRect();
    agarre = [e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2];
    punto.setPointerCapture(e.pointerId);
    caja.classList.add('movido');
  });
  punto.addEventListener('pointermove', (e) => { if (agarre) mover(e); });
  const soltar = () => { agarre = null; };
  punto.addEventListener('pointerup', soltar);
  punto.addEventListener('pointercancel', soltar);
  punto.addEventListener('keydown', (e) => {
    const paso = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 50], ArrowDown: [0, -50], Home: [-ANOS, 0], End: [ANOS, 0] }[e.key];
    if (!paso) return;
    e.preventDefault();
    caja.classList.add('movido');
    anos = acotar(Math.round(anos) + paso[0], 1, ANOS);
    mensual = acotar(mensual + paso[1], 0, TOPE);
    pintar();
  });

  new ResizeObserver(medir).observe(caja);
  alCambiarIdioma.push(medir);
  document.fonts?.ready.then(medir);
  // La primera vez, el punto llega solo a su sitio.
  if (!quieto) {
    const t0 = performance.now();
    const paso = (t) => {
      if (caja.classList.contains('movido')) return;
      const p = acotar((t - t0) / 1500, 0, 1);
      anos = 1 + 9 * (1 - (1 - p) ** 4);
      if (zona) pintar();
      if (p < 1) requestAnimationFrame(paso);
    };
    anos = 1;
    requestAnimationFrame(paso);
  }
}

/* 2. Quince años en una línea: el punto se queda quieto y el mundo pasa por debajo */
function viaje() {
  if (quieto) return;
  document.body.classList.remove('quieto');
  const seccion = $('viaje');
  const mundo = $('mundo');
  const MESES = 180;
  const PISO = 96;
  const serie = simular({
    inicio: 10000, meses: MESES, mensual: (m) => (m < 24 ? 300 : 400),
    tasa: (m) => (m > 48 && m <= 51 ? 0.75 ** (1 / 3) - 1 : anual(5)), extra: (m) => (m === PISO ? -20000 : 0),
  });
  const max = Math.max(...serie);
  const linea = $('v-linea');
  const hitos = [...$('hitos').children];
  let W = 0;
  let H = 0;
  let ancla = 0;
  let ps = [];
  let largos = [];

  function medir() {
    W = seccion.clientWidth;
    H = seccion.querySelector('.viaje-vista').clientHeight;
    const movil = W <= 900;
    const paso = movil ? 11 : Math.max(15, W / 88);
    ancla = W * (movil ? 0.24 : 0.42);
    const [arriba, abajo] = [H * (movil ? 0.42 : 0.34), H * (movil ? 0.78 : 0.88)];
    ps = serie.map((v, m) => [m * paso, abajo - ((abajo - arriba) * v) / max]);
    let suma = 0;
    largos = ps.map(([x, y], i) => (i ? (suma += Math.hypot(x - ps[i - 1][0], y - ps[i - 1][1])) : 0));
    const ancho = MESES * paso;
    mundo.style.width = `${ancho}px`;
    const svg = $('v-svg');
    svg.setAttribute('viewBox', `0 0 ${ancho} ${H}`);
    svg.style.width = `${ancho}px`;
    svg.style.overflow = 'visible';
    // La línea llega desde fuera de la pantalla y sigue más allá del final.
    $('v-fondo').setAttribute('d', `${trazo([[-W, ps[0][1] + 30], ...ps])}L${ancho + W} ${ps[MESES][1] - W * (movil ? 0.16 : 0.08)}`);
    linea.setAttribute('d', trazo([[-W, ps[0][1] + 30], ...ps]));
    const antes = Math.hypot(W, 30);
    linea.dataset.antes = antes;
    linea.style.strokeDasharray = `${antes + suma} ${antes + suma + 60}`;
    hitos.forEach((li) => {
      const m = Number(li.dataset.mes);
      const alto = li.offsetHeight;
      const cerca = Math.min(...ps.slice(Math.max(0, m - 4), m + Math.ceil(li.offsetWidth / paso) + 1).map((p) => p[1]));
      if (li.hasAttribute('data-fin')) {
        li.style.left = `${ps[MESES][0] - (movil ? 60 : li.offsetWidth * 0.4)}px`;
        li.style.top = movil ? `${ps[MESES][1] + 90}px` : `${Math.min(H - alto - 60, ps[MESES][1] + 130)}px`;
      } else {
        li.style.left = `${ps[m][0]}px`;
        li.style.top = `${cerca - alto - (movil ? 34 : 56)}px`;
      }
    });
    pintar();
  }

  function pintar() {
    const b = seccion.getBoundingClientRect();
    const p = acotar(-b.top / (b.height - H), 0, 1);
    const f = p * MESES;
    const i = Math.min(MESES - 1, Math.floor(f));
    const r = f - i;
    const x = ps[i][0] + (ps[i + 1][0] - ps[i][0]) * r;
    const y = ps[i][1] + (ps[i + 1][1] - ps[i][1]) * r;
    mundo.style.transform = `translateX(${(ancla - x).toFixed(1)}px)`;
    $('v-punto').style.transform = `translate(${ancla}px, ${y.toFixed(1)}px)`;
    const total = Number(linea.dataset.antes) + largos[MESES];
    linea.style.strokeDashoffset = total - (Number(linea.dataset.antes) + largos[i] + (largos[i + 1] - largos[i]) * r);
    $('v-ano').textContent = 2026 + Math.floor(f / 12);
    $('v-valor').textContent = euros(serie[i] + (serie[i + 1] - serie[i]) * r, 100);
    // De uno en uno: el siguiente apaga al anterior.
    const actual = hitos.findLast((li) => f >= Number(li.dataset.mes) - 6);
    hitos.forEach((li) => li.classList.toggle('visto', li === actual));
  }

  new ResizeObserver(medir).observe(seccion);
  alCambiarIdioma.push(medir);
  document.fonts?.ready.then(medir);
  let pedido = false;
  addEventListener('scroll', () => {
    if (pedido) return;
    pedido = true;
    requestAnimationFrame(() => { pedido = false; pintar(); });
  }, { passive: true });
}

/** Mueve unos números hasta otros y pinta cada paso. */
function animar(destino, pinta) {
  let actual = null;
  let ciclo = 0;
  return () => {
    const fin = destino();
    if (!actual || quieto) { actual = fin; pinta(actual); return; }
    const ini = actual;
    const t0 = performance.now();
    cancelAnimationFrame(ciclo);
    const paso = (t) => {
      const p = acotar((t - t0) / 600, 0, 1);
      const e = 1 - (1 - p) ** 3;
      actual = fin.map((v, i) => ini[i] + (v - ini[i]) * e);
      pinta(actual);
      if (p < 1) ciclo = requestAnimationFrame(paso);
    };
    ciclo = requestAnimationFrame(paso);
  };
}

/* 3. Demos: 20 años, al 5 % */
function gente() {
  const botones = [...$('gente').children];
  const COLORES = ['#140b4a', '#7c2ae8', '#4ade80', '#b48cff'];
  const MESES = 240;
  const base = simular({ inicio: 0, meses: MESES, mensual: () => 300, tasa: () => anual(5) });
  const capas = COLORES.map((c) => {
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('fill', c);
    return p;
  });
  $('gente-svg').append(...[...capas].reverse());
  const escribir = () => {
    const n = botones.filter((b) => b.getAttribute('aria-pressed') === 'true').length;
    $('gente-total').innerHTML = n
      ? `<b>${euros(base[MESES] * n)}</b>${di(`De ellos, ${euros(72000 * n)} los ponéis ${n === 1 ? 'tú' : 'entre todos'}.`, `Of that, ${euros(72000 * n)} is what you put in${n === 1 ? '' : ' together'}.`)}`
      : `<b>${euros(0)}</b>${di('Alguien tendrá que empezar.', 'Someone has to go first.')}`;
  };
  const mover = animar(
    () => botones.map((b) => Number(b.getAttribute('aria-pressed') === 'true')),
    (pesos) => {
      let suma = 0;
      pesos.forEach((peso, i) => {
        suma += peso;
        const ps = [];
        for (let m = 0; m <= MESES; m += 12) ps.push([(800 * m) / MESES, 380 - (380 * 0.97 * suma * base[m]) / (4 * base[MESES])]);
        capas[i].setAttribute('d', `${trazo(ps)}L800 380L0 380Z`);
      });
    }
  );
  botones.forEach((b) => b.addEventListener('click', () => {
    b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
    mover();
    escribir();
  }));
  alCambiarIdioma.push(escribir);
  mover();
}

function malos() {
  const botones = [...$('malos').children];
  const MESES = 240;
  const con = (n) => simular({ inicio: 10000, meses: MESES, mensual: () => 300, tasa: (m) => anual(m <= n * 12 ? -4 : 5) });
  const bueno = con(0);
  let n = 3;
  const y = (v) => 350 - (300 * v) / bueno[MESES];
  const camino = (s) => trazo(s.map((v, i) => [(700 * i * 12) / MESES, y(v)]));
  const cadaAno = (s) => s.filter((_, m) => m % 12 === 0);
  const svg = $('malos-svg');
  svg.setAttribute('preserveAspectRatio', 'xMinYMax meet');
  svg.innerHTML = `<path d="${camino(cadaAno(bueno))}" fill="none" stroke="#140b4a" stroke-width="5" stroke-dasharray="4 13" stroke-linecap="round"/><path id="malos-linea" fill="none" stroke="#140b4a" stroke-width="26"/><circle id="malos-punto" cx="700" r="30" fill="#7c2ae8"/>`;
  const mover = animar(() => cadaAno(con(n)), (s) => {
    $('malos-linea').setAttribute('d', camino(s));
    $('malos-punto').setAttribute('cy', y(s[s.length - 1]));
  });
  const escribir = () => {
    const fin = con(n)[MESES];
    $('malos-total').innerHTML = `<b>${euros(fin)}</b>${n
      ? di(`En 20 años. Son ${euros(bueno[MESES] - fin)} menos que sin años malos.`, `In 20 years. That is ${euros(bueno[MESES] - fin)} less than without bad years.`)
      : di('En 20 años, con 10.000 € de salida y 300 € al mes.', 'In 20 years, starting with €10,000 and saving €300 a month.')}<br><span class="nota">${di('La línea de puntos es sin años malos. Los malos bajan un 4 % y los demás suben un 5 %; son supuestos de ejemplo.', 'The dotted line is without bad years. Bad ones drop 4% and the rest grow 5%; these are example assumptions.')}</span>`;
  };
  const elegir = (b) => {
    n = Number(b.dataset.n);
    botones.forEach((o) => { o.setAttribute('aria-checked', String(o === b)); o.tabIndex = o === b ? 0 : -1; });
    mover();
    escribir();
  };
  botones.forEach((b, i) => {
    b.tabIndex = b.getAttribute('aria-checked') === 'true' ? 0 : -1;
    b.addEventListener('click', () => elegir(b));
    b.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      const otro = botones[(i + d + botones.length) % botones.length];
      elegir(otro);
      otro.focus();
    });
  });
  alCambiarIdioma.push(escribir);
  mover();
}

/* 4. El ojo que esconde los importes, como en la app */
function secreto() {
  let visto = false;
  const pintar = () => {
    $('secreto').textContent = visto ? euros(49466, 1) : '••••••';
    $('ojo').setAttribute('aria-pressed', String(visto));
    $('ojo').setAttribute('aria-label', visto ? di('Ocultar importe', 'Hide amount') : di('Mostrar importe', 'Show amount'));
    $('ojo-raya').style.display = visto ? 'none' : '';
  };
  $('ojo').addEventListener('click', () => { visto = !visto; pintar(); });
  alCambiarIdioma.push(pintar);
}

/* 5. La cabecera toma el color de la sección que tiene debajo */
function cabecera() {
  const barra = $('cabecera');
  const zonas = [...document.querySelectorAll('[data-cabecera]')];
  const mirar = () => {
    const z = zonas.findLast((s) => s.getBoundingClientRect().top <= 38);
    barra.className = `cabecera ${z?.dataset.cabecera ?? ''}`;
  };
  addEventListener('scroll', mirar, { passive: true });
  addEventListener('resize', mirar);
  mirar();
}

/* 6. Textos legales, lista de espera y avisos */
let textosLegales = null;
const pedirTextos = () => (textosLegales ??= new Promise((ok, mal) => {
  const s = document.createElement('script');
  s.src = './legal.js?v=20';
  s.onload = ok;
  s.onerror = () => { textosLegales = null; mal(new Error('legal.js')); };
  document.head.append(s);
}));
document.addEventListener('click', (e) => {
  const enlace = e.target.closest('[data-type]');
  if (!enlace) return;
  e.preventDefault();
  pedirTextos().then(() => {
    const doc = LEGAL_TEXTS[idioma][enlace.dataset.type];
    if (!doc) return;
    $('dialogo-titulo').textContent = doc.title;
    $('dialogo-texto').innerHTML = doc.content;
    if (!$('dialogo').open) $('dialogo').showModal();
    $('dialogo').scrollTop = 0;
  }, () => { location.href = enlace.dataset.type === 'terms' ? './terminos.html' : './privacidad.html'; });
});

function lista() {
  const form = $('waitlist-form');
  const estado = $('estado');
  const decir = (texto, mal = false) => {
    estado.textContent = texto;
    estado.classList.toggle('mal', mal);
    estado.hidden = false;
  };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const boton = form.querySelector('[type=submit]');
    const si = (id) => ($(id).checked ? 'yes' : 'no');
    form.elements.age_confirmed.value = si('terms');
    form.elements.privacy_accepted.value = si('terms');
    form.elements.marketing_consent.value = si('marketing');
    form.elements.consent_language.value = idioma;
    form.elements.consent_timestamp.value = new Date().toISOString();
    const datos = new FormData(form);
    datos.append('_subject', '[Futurit] Waitlist');
    boton.disabled = true;
    decir(di('Enviando…', 'Sending…'));
    try {
      const r = await fetch(FORMULARIO, { method: 'POST', body: datos, headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(String(r.status));
      form.reset();
      decir(di('¡Apuntado! Te avisaremos cuando Futurit esté disponible.', 'You are in! We will let you know when Futurit is available.'));
      const hecho = $('final-hecho');
      hecho.setAttribute('opacity', 1);
      hecho.style.transition = 'stroke-dashoffset .6s ease-out';
      requestAnimationFrame(() => { hecho.style.strokeDashoffset = 0; });
    } catch {
      decir(di(`No se ha podido enviar. Escríbenos a ${CORREO}`, `It could not be sent. Email us at ${CORREO}`), true);
    } finally {
      boton.disabled = false;
    }
  });
}

function cookies() {
  const CLAVE = 'futurit-cookie-consent';
  $('cookies').hidden = guardado.leer(CLAVE) != null;
  $('cookies').addEventListener('click', (e) => {
    const eleccion = e.target.closest('[data-cookies]')?.dataset.cookies;
    if (!eleccion) return;
    guardado.poner(CLAVE, eleccion);
    $('cookies').hidden = true;
  });
}

const textos = [...document.querySelectorAll('[data-t]')].map((el) => [el, el.innerHTML]);
const etiquetas = [...document.querySelectorAll('[data-label]')].map((el) => [el, el.getAttribute('aria-label')]);
const alternativas = [...document.querySelectorAll('[data-alt]')].map((el) => [el, el.alt]);
function ponerIdioma(nuevo) {
  idioma = nuevo;
  document.documentElement.lang = nuevo;
  $('idioma').value = nuevo;
  textos.forEach(([el, es]) => { el.innerHTML = di(es, EN[el.dataset.t] ?? es); });
  etiquetas.forEach(([el, es]) => el.setAttribute('aria-label', di(es, EN_ETIQUETAS[el.dataset.label] ?? es)));
  alternativas.forEach(([el, es]) => { el.alt = di(es, EN[el.dataset.alt] ?? es); });
  document.title = di('Futurit: mira a dónde llega tu dinero', 'Futurit: see where your money is heading');
  $('correo').placeholder = di('tu@email.com', 'you@email.com');
  alCambiarIdioma.forEach((f) => f());
}

document.body.classList.remove('sin-js');
$('ano').textContent = new Date().getFullYear();
$('idioma').addEventListener('change', (e) => { guardado.poner('futurit-lang', e.target.value); ponerIdioma(e.target.value); });
$('dialogo-cerrar').addEventListener('click', () => $('dialogo').close());
$('dialogo').addEventListener('click', (e) => { if (e.target === $('dialogo')) $('dialogo').close(); });
[portada, viaje, gente, malos, secreto, cabecera, lista, cookies].forEach((f) => f());
ponerIdioma(idioma);
