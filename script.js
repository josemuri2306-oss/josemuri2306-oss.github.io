const interestCounts = { software: 0, finance: 0, science: 0 };
// Navegación
document.querySelectorAll('nav button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('nav button').forEach(b => b.classList.toggle('active', b === btn));
    document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id === btn.dataset.page));
  });
});

// Materias expandibles + contador
const exploredSets = { software: new Set(), finance: new Set(), science: new Set() };
const totals = { software: 20, finance: 19, science: 14 };
function updateExplored(section) {
  const count = exploredSets[section].size;
  document.getElementById(section + 'Count').textContent = count;
  document.getElementById(section + 'Fill').style.width = (count / totals[section] * 100) + '%';
}
document.querySelectorAll('.subject').forEach(card => {
  card.addEventListener('click', () => {
    const wasOpen = card.classList.contains('open');
    const parent = card.closest('.subjects');
    parent.querySelectorAll('.subject.open').forEach(c => { if (c !== card) c.classList.remove('open'); });
    card.classList.toggle('open', !wasOpen);
    const section = card.closest('.page').id;
    const id = card.dataset.id;
    if (!wasOpen && id) {
      exploredSets[section].add(id);
      updateExplored(section);
    }
  });
});

function setFeedback(el, text, type) {
  el.textContent = text;
  el.className = 'feedback ' + (type || '');
}

// ===== MINI JUEGO SOFTWARE: Ordenar algoritmo =====
const algoSteps = [
  { id: 1, text: 'Definir el mensaje que se mostrará («¡Hola!»)' },
  { id: 2, text: 'Crear la instrucción para mostrar el texto en pantalla' },
  { id: 3, text: 'Ejecutar el programa' },
  { id: 4, text: 'Verificar que el saludo aparezca correctamente' }
];
let algoNext = 1;
let algoShuffled = [];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function renderAlgoGame() {
  algoShuffled = shuffle(algoSteps);
  algoNext = 1;
  const list = document.getElementById('algoList');
  list.innerHTML = '';
  algoShuffled.forEach(step => {
    const div = document.createElement('div');
    div.className = 'order-item';
    div.dataset.id = step.id;
    div.innerHTML = '<span class="order-num">?</span><span>' + step.text + '</span>';
    div.addEventListener('click', () => clickAlgoStep(div, step.id));
    list.appendChild(div);
  });
  document.getElementById('algoScore').textContent = '0';
  document.getElementById('algoStatus').textContent = 'Haz clic en el primer paso';
  setFeedback(document.getElementById('algoGameFeedback'), '', '');
}

function clickAlgoStep(el, id) {
  if (el.classList.contains('correct') || el.classList.contains('wrong')) return;
  if (id === algoNext) {
    el.classList.add('correct');
    el.querySelector('.order-num').textContent = id;
    algoNext++;
    document.getElementById('algoScore').textContent = (algoNext - 1);
    if (algoNext > 4) {
      document.getElementById('algoStatus').textContent = '¡Completado!';
      setFeedback(document.getElementById('algoGameFeedback'), '¡Excelente! Ordenaste el algoritmo correctamente. Así piensa un programador.', 'ok');
    } else {
      document.getElementById('algoStatus').textContent = 'Bien. Ahora el paso ' + algoNext;
    }
  } else {
    el.classList.add('wrong');
    setTimeout(() => el.classList.remove('wrong'), 600);
    setFeedback(document.getElementById('algoGameFeedback'), 'Ese no es el siguiente paso. Revisa el orden lógico.', 'err');
  }
}

function resetAlgoGame() { renderAlgoGame(); }

// ===== MINI JUEGO FINANCE: Presupuesto =====
function updateBudget() {
  const food = Number(document.getElementById('bFood').value) || 0;
  const transport = Number(document.getElementById('bTransport').value) || 0;
  const fun = Number(document.getElementById('bFun').value) || 0;
  const save = Number(document.getElementById('bSave').value) || 0;
  const sum = food + transport + fun + save;
  const el = document.getElementById('budgetTotal');
  document.getElementById('budgetSum').textContent = '$' + sum + ' / $100';
  el.classList.toggle('over', sum > 100);
}

function checkBudgetGame() {
  const food = Number(document.getElementById('bFood').value) || 0;
  const transport = Number(document.getElementById('bTransport').value) || 0;
  const fun = Number(document.getElementById('bFun').value) || 0;
  const save = Number(document.getElementById('bSave').value) || 0;
  const sum = food + transport + fun + save;
  const fb = document.getElementById('budgetGameFeedback');

  if (sum === 0) {
    setFeedback(fb, 'Asigna montos a las categorías.', 'neutral');
    return;
  }
  if (sum > 100) {
    setFeedback(fb, 'Te pasaste del presupuesto. Reduce algún gasto. Total: $' + sum, 'err');
    return;
  }
  if (save < 15) {
    setFeedback(fb, 'Vas bien con el total, pero intenta ahorrar al menos $15. Ahora ahorras $' + save + '.', 'err');
    return;
  }
  if (food === 0 || transport === 0) {
    setFeedback(fb, 'No olvides asignar algo a comida y transporte. Son gastos básicos.', 'err');
    return;
  }
  setFeedback(fb, '¡Muy bien! Presupuesto equilibrado: gastas $' + (sum - save) + ' y ahorras $' + save + '. Así se administra el dinero.', 'ok');
}

function resetBudgetGame() {
  ['bFood', 'bTransport', 'bFun', 'bSave'].forEach(id => document.getElementById(id).value = 0);
  updateBudget();
  setFeedback(document.getElementById('budgetGameFeedback'), '', '');
}

// ===== MINI JUEGO SCIENCE: Emparejar =====
const matchPairs = [
  { id: 'bio', label: 'Biología', pair: 'Seres vivos' },
  { id: 'phys', label: 'Física', pair: 'Fuerzas y energía' },
  { id: 'chem', label: 'Química', pair: 'Materia y reacciones' },
  { id: 'inv', label: 'Investigación', pair: 'Método científico' }
];
let matchSelected = null;
let matchFound = 0;
let matchCards = [];

function renderMatchGame() {
  matchSelected = null;
  matchFound = 0;
  const items = [];
  matchPairs.forEach(p => {
    items.push({ type: 'science', id: p.id, text: p.label });
    items.push({ type: 'topic', id: p.id, text: p.pair });
  });
  matchCards = shuffle(items);
  const grid = document.getElementById('matchGrid');
  grid.innerHTML = '';
  matchCards.forEach((card, i) => {
    const div = document.createElement('div');
    div.className = 'match-card';
    div.dataset.id = card.id;
    div.dataset.type = card.type;
    div.dataset.index = i;
    div.textContent = card.text;
    div.addEventListener('click', () => clickMatchCard(div));
    grid.appendChild(div);
  });
  document.getElementById('matchScore').textContent = '0';
  document.getElementById('matchStatus').textContent = 'Elige una tarjeta';
  setFeedback(document.getElementById('matchGameFeedback'), '', '');
}

function clickMatchCard(el) {
  if (el.classList.contains('matched')) return;
  if (matchSelected === el) {
    el.classList.remove('selected');
    matchSelected = null;
    document.getElementById('matchStatus').textContent = 'Elige una tarjeta';
    return;
  }
  if (!matchSelected) {
    el.classList.add('selected');
    matchSelected = el;
    document.getElementById('matchStatus').textContent = 'Ahora elige su pareja';
    return;
  }
  // Second card
  if (matchSelected.dataset.id === el.dataset.id && matchSelected.dataset.type !== el.dataset.type) {
    matchSelected.classList.remove('selected');
    matchSelected.classList.add('matched');
    el.classList.add('matched');
    matchFound++;
    document.getElementById('matchScore').textContent = matchFound;
    matchSelected = null;
    if (matchFound === 4) {
      document.getElementById('matchStatus').textContent = '¡Completado!';
      setFeedback(document.getElementById('matchGameFeedback'), '¡Perfecto! Emparejaste todas las ciencias con lo que estudian.', 'ok');
    } else {
      document.getElementById('matchStatus').textContent = '¡Pareja correcta! Sigue así.';
    }
  } else {
    el.classList.add('wrong-flash');
    matchSelected.classList.add('wrong-flash');
    const prev = matchSelected;
    setTimeout(() => {
      el.classList.remove('wrong-flash');
      prev.classList.remove('wrong-flash', 'selected');
    }, 500);
    matchSelected = null;
    document.getElementById('matchStatus').textContent = 'No coinciden. Intenta otra vez.';
    setFeedback(document.getElementById('matchGameFeedback'), 'Esas tarjetas no forman una pareja. Prueba de nuevo.', 'err');
  }
}

function resetMatchGame() { renderMatchGame(); }

// Actividades simples
function checkCode() {
  const selected = document.querySelector('input[name="codeQ"]:checked');
  const fb = document.getElementById('codeFeedback');
  if (!selected) { setFeedback(fb, 'Selecciona una respuesta.', 'neutral'); return; }
  if (selected.value === 'right') setFeedback(fb, '¡Correcto! Esa instrucción muestra un mensaje en pantalla.', 'ok');
  else setFeedback(fb, 'Inténtalo de nuevo. Piensa en una acción que una aplicación pueda realizar.', 'err');
}
function checkSaving() {
  const input = document.getElementById('savingAnswer');
  const fb = document.getElementById('savingFeedback');
  if (input.value === '') { setFeedback(fb, 'Escribe una cantidad.', 'neutral'); return; }
  if (Number(input.value) === 80) setFeedback(fb, '¡Muy bien! $20 × 4 semanas = $80.', 'ok');
  else setFeedback(fb, 'Vuelve a calcular: multiplica $20 por 4 semanas.', 'err');
}
function checkScience() {
  const selected = document.querySelector('input[name="sciQ"]:checked');
  const fb = document.getElementById('scienceFeedback');
  if (!selected) { setFeedback(fb, 'Selecciona una materia.', 'neutral'); return; }
  if (selected.value === 'right') setFeedback(fb, '¡Correcto! La biología estudia los seres vivos.', 'ok');
  else setFeedback(fb, 'Inténtalo otra vez. La respuesta es la ciencia de la vida.', 'err');
}

// ===== Encuesta / "base de datos" de votos =====
// Por defecto usa localStorage (se acumula en este navegador).
// Para acumular entre muchas personas/dispositivos, configura REMOTE abajo.

const KEY = 'encuesta_especializaciones_v3';
const MY = 'mi_voto_especializacion_v3';
const LABELS = {
  software: 'Desarrollo de Software',
  finance: 'Gestión Financiera y Contable',
  science: 'Ciencias'
};

// --- Opcional: base de datos en línea (JSONBin.io gratis) ---
// 1. Crea una cuenta en https://jsonbin.io
// 2. Crea un bin con: {"software":0,"finance":0,"science":0}
// 3. Pega aquí tu Bin ID y Master Key:
const REMOTE = {
  enabled: false, // cambia a true cuando tengas bin y key
  binId: 'PEGA_AQUI_TU_BIN_ID',
  masterKey: 'PEGA_AQUI_TU_MASTER_KEY',
  get url() { return 'https://api.jsonbin.io/v3/b/' + this.binId; }
};

function emptyVotes() {
  return { software: 0, finance: 0, science: 0 };
}

function votesLocal() {
  try {
    return Object.assign(emptyVotes(), JSON.parse(localStorage.getItem(KEY) || '{}'));
  } catch (e) {
    return emptyVotes();
  }
}

function saveLocal(v) {
  localStorage.setItem(KEY, JSON.stringify(v));
}

async function votesRemoteGet() {
  const res = await fetch(REMOTE.url + '/latest', {
    headers: { 'X-Master-Key': REMOTE.masterKey }
  });
  if (!res.ok) throw new Error('No se pudo leer la base remota');
  const data = await res.json();
  return Object.assign(emptyVotes(), data.record || data);
}

async function votesRemoteSet(v) {
  const res = await fetch(REMOTE.url, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'X-Master-Key': REMOTE.masterKey
    },
    body: JSON.stringify(v)
  });
  if (!res.ok) throw new Error('No se pudo guardar en la base remota');
}

async function getVotes() {
  if (REMOTE.enabled) {
    try { return await votesRemoteGet(); }
    catch (e) {
      console.warn(e);
      return votesLocal();
    }
  }
  return votesLocal();
}

async function setVotes(v) {
  saveLocal(v);
  if (REMOTE.enabled) {
    try { await votesRemoteSet(v); }
    catch (e) { console.warn(e); }
  }
}

function renderDiff(v) {
  const box = document.getElementById('voteDiff');
  if (!box) return;
  const entries = Object.keys(LABELS).map(k => ({
    key: k,
    name: LABELS[k],
    n: Number(v[k]) || 0
  })).sort((a, b) => b.n - a.n);

  const total = entries.reduce((s, e) => s + e.n, 0);
  if (total === 0) {
    box.innerHTML = '<p class="small">Aún no hay votos. Sé el primero en votar.</p>';
    return;
  }

  const max = entries[0].n;
  let html = '<ul class="diff-list">';
  entries.forEach((e, i) => {
    const pct = Math.round((e.n / total) * 100);
    let extra = '';
    if (i === 0 && entries.length > 1) {
      const lead = max - entries[1].n;
      if (lead === 0) extra = ' · Empate en el primer lugar';
      else extra = ' · Va arriba por <strong>' + lead + '</strong> voto' + (lead === 1 ? '' : 's');
    } else if (i > 0) {
      const behind = max - e.n;
      extra = ' · A <strong>' + behind + '</strong> del primero';
    }
    html += '<li class="diff-item diff-' + e.key + '">' +
      '<div class="diff-rank">' + (i + 1) + 'º</div>' +
      '<div class="diff-body">' +
        '<div class="diff-name">' + e.name + '</div>' +
        '<div class="diff-meta"><strong>' + e.n + '</strong> ' +
          (e.n === 1 ? 'persona' : 'personas') +
          ' (' + pct + '%)' + extra + '</div>' +
      '</div></li>';
  });
  html += '</ul>';

  // Comparación directa entre las tres
  const [a, b, c] = entries;
  html += '<p class="diff-summary small">Comparación: <strong>' + a.name + '</strong> tiene ' +
    a.n + ', <strong>' + b.name + '</strong> ' + b.n +
    ' y <strong>' + c.name + '</strong> ' + c.n + '.</p>';
  box.innerHTML = html;
}

async function render() {
  const v = await getVotes();
  const t = Object.values(v).reduce((a, b) => a + (Number(b) || 0), 0);
  const totalEl = document.getElementById('total');
  if (totalEl) {
    totalEl.textContent = t + ' ' + (t === 1 ? 'voto registrado' : 'votos registrados');
  }
  ['software', 'finance', 'science'].forEach(k => {
    const n = Number(v[k]) || 0;
    const p = t ? Math.round(n / t * 100) : 0;
    const pct = document.getElementById(k + 'Pct');
    const bar = document.getElementById(k + 'Bar');
    const cnt = document.getElementById(k + 'CountVote');
    if (pct) pct.textContent = p + '%';
    if (bar) bar.style.width = p + '%';
    if (cnt) cnt.textContent = n + ' ' + (n === 1 ? 'persona' : 'personas');
  });
  renderDiff(v);
}

document.getElementById('voteForm').addEventListener('submit', async e => {
  e.preventDefault();
  const choice = new FormData(e.target).get('specialty');
  if (!choice) return;
  const fb = document.getElementById('voteFeedback');
  const btn = e.target.querySelector('button[type="submit"]');
  if (btn) btn.disabled = true;

  try {
    let v = await getVotes();
    const old = localStorage.getItem(MY);
    if (old !== choice) {
      if (old) v[old] = Math.max(0, (Number(v[old]) || 0) - 1);
      v[choice] = (Number(v[choice]) || 0) + 1;
      await setVotes(v);
      localStorage.setItem(MY, choice);
      setFeedback(fb, '¡Tu voto se guardó y se sumó al total!', 'ok');
    } else {
      setFeedback(fb, 'Tu voto ya está registrado. Puedes cambiarlo con el botón de abajo.', 'neutral');
    }
    await render();
  } catch (err) {
    setFeedback(fb, 'No se pudo guardar. Intenta de nuevo.', 'err');
  } finally {
    if (btn) btn.disabled = false;
  }
});

async function removeVote() {
  const old = localStorage.getItem(MY);
  const fb = document.getElementById('voteFeedback');
  if (!old) {
    setFeedback(fb, 'Todavía no tienes un voto registrado.', 'neutral');
    return;
  }
  try {
    let v = await getVotes();
    v[old] = Math.max(0, (Number(v[old]) || 0) - 1);
    await setVotes(v);
    localStorage.removeItem(MY);
    document.getElementById('voteForm').reset();
    setFeedback(fb, 'Voto eliminado. Ya puedes elegir otra opción.', 'ok');
    await render();
  } catch (err) {
    setFeedback(fb, 'No se pudo eliminar el voto.', 'err');
  }
}

(async function initVotes() {
  const old = localStorage.getItem(MY);
  if (old) {
    const r = document.querySelector('input[value="' + old + '"]');
    if (r) r.checked = true;
    setFeedback(document.getElementById('voteFeedback'), 'Ya tienes un voto guardado en este dispositivo.', 'neutral');
  }
  await render();
})();


// Iniciar mini juegos
renderAlgoGame();
renderMatchGame();


// ===== Progreso global =====
const gameDone = { algo: false, budget: false, match: false };
const INTEREST_KEY = 'carreras_interes_v1';

function loadInterests() {
  try { return JSON.parse(localStorage.getItem(INTEREST_KEY) || '{}'); }
  catch { return {}; }
}
function saveInterests(data) {
  localStorage.setItem(INTEREST_KEY, JSON.stringify(data));
}

function updateGlobalProgress() {
  const subjects = exploredSets.software.size + exploredSets.finance.size + exploredSets.science.size;
  const games = Object.values(gameDone).filter(Boolean).length;
  const interests = interestCounts.software + interestCounts.finance + interestCounts.science;
  // max subjects ~53, games 3, interests soft cap 15 for bar
  const totalScore = Math.min(subjects, 30) + games * 8 + Math.min(interests, 12);
  const maxScore = 30 + 24 + 12; // 66
  const pct = Math.round((totalScore / maxScore) * 100);
  const elS = document.getElementById('progSubjects');
  const elG = document.getElementById('progGames');
  const elI = document.getElementById('progInterests');
  const elF = document.getElementById('progFill');
  if (elS) elS.textContent = subjects;
  if (elG) elG.textContent = games;
  if (elI) elI.textContent = interests;
  if (elF) elF.style.width = pct + '%';
}

// Hook explore updates
const _updateExplored = updateExplored;
updateExplored = function(section) {
  _updateExplored(section);
  updateGlobalProgress();
};

// ===== Celebrate games =====
const _clickAlgoStep = clickAlgoStep;
clickAlgoStep = function(el, id) {
  _clickAlgoStep(el, id);
  if (algoNext > 4) {
    gameDone.algo = true;
    document.getElementById('algoList')?.closest('.game-box')?.classList.add('won');
    updateGlobalProgress();
  }
};

const _checkBudgetGame = checkBudgetGame;
checkBudgetGame = function() {
  _checkBudgetGame();
  const fb = document.getElementById('budgetGameFeedback');
  if (fb && fb.classList.contains('ok')) {
    gameDone.budget = true;
    fb.closest('.game-box')?.classList.add('won');
    updateGlobalProgress();
  }
};

const _clickMatchCard = clickMatchCard;
clickMatchCard = function(el) {
  _clickMatchCard(el);
  if (matchFound === 4) {
    gameDone.match = true;
    document.getElementById('matchGrid')?.closest('.game-box')?.classList.add('won');
    updateGlobalProgress();
  }
};

const _resetAlgoGame = resetAlgoGame;
resetAlgoGame = function() {
  document.getElementById('algoList')?.closest('.game-box')?.classList.remove('won');
  gameDone.algo = false;
  _resetAlgoGame();
  updateGlobalProgress();
};
const _resetMatchGame = resetMatchGame;
resetMatchGame = function() {
  document.getElementById('matchGrid')?.closest('.game-box')?.classList.remove('won');
  gameDone.match = false;
  _resetMatchGame();
  updateGlobalProgress();
};
const _resetBudgetGame = resetBudgetGame;
resetBudgetGame = function() {
  document.getElementById('budgetGameFeedback')?.closest('.game-box')?.classList.remove('won');
  gameDone.budget = false;
  _resetBudgetGame();
  updateGlobalProgress();
};

// ===== Orientation quiz =====
(function orientQuiz() {
  let step = 0;
  const answers = [];
  const qs = document.querySelectorAll('.orient-q');
  const prev = document.getElementById('orientPrev');
  const next = document.getElementById('orientNext');
  const feedback = document.getElementById('orientFeedback');
  const resultBox = document.getElementById('orientResult');
  const quizBox = document.getElementById('orientQuiz');
  if (!next) return;

  const info = {
    software: {
      emoji: '💻',
      title: 'Desarrollo de Software',
      text: 'Tu perfil apunta a crear soluciones con tecnología. Explora programación, proyectos prácticos y carreras como Ingeniería de Software o una startup digital.'
    },
    finance: {
      emoji: '📊',
      title: 'Gestión Financiera y Contable',
      text: 'Te atrae organizar recursos y tomar decisiones con números. Revisa contabilidad, presupuestos y caminos como Contaduría, Finanzas o asesoría.'
    },
    science: {
      emoji: '🔬',
      title: 'Ciencias',
      text: 'Tu curiosidad va hacia entender el mundo con evidencia. Profundiza en investigación, biología, química o física y mira carreras científicas o de laboratorio.'
    }
  };

  function showStep() {
    qs.forEach((q, i) => { q.hidden = i !== step; });
    prev.hidden = step === 0;
    next.textContent = step === qs.length - 1 ? 'Ver resultado' : 'Siguiente';
    setFeedback(feedback, '', '');
  }

  next.addEventListener('click', () => {
    const selected = document.querySelector('input[name="oq' + step + '"]:checked');
    if (!selected) {
      setFeedback(feedback, 'Elige una opción para continuar.', 'neutral');
      return;
    }
    answers[step] = selected.value;
    if (step < qs.length - 1) {
      step++;
      showStep();
    } else {
      const tally = { software: 0, finance: 0, science: 0 };
      answers.forEach(a => tally[a]++);
      let winner = 'software';
      let max = -1;
      Object.keys(tally).forEach(k => { if (tally[k] > max) { max = tally[k]; winner = k; } });
      const r = info[winner];
      document.getElementById('orientEmoji').textContent = r.emoji;
      document.getElementById('orientTitle').textContent = r.title;
      document.getElementById('orientText').textContent = r.text;
      quizBox.hidden = true;
      resultBox.hidden = false;
      document.getElementById('orientGo').dataset.go = winner;
    }
  });

  prev.addEventListener('click', () => {
    if (step > 0) { step--; showStep(); }
  });

  document.getElementById('orientRetry')?.addEventListener('click', () => {
    step = 0;
    answers.length = 0;
    document.querySelectorAll('#orientQuiz input[type=radio]').forEach(r => { r.checked = false; });
    resultBox.hidden = true;
    quizBox.hidden = false;
    showStep();
  });

  document.getElementById('orientGo')?.addEventListener('click', () => {
    const id = document.getElementById('orientGo').dataset.go;
    const navBtn = document.querySelector('nav button[data-page="' + id + '"]');
    if (navBtn) navBtn.click();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

updateGlobalProgress();