// Настройки игры: время в секундах, вероятность бесполезной находки.
const SEARCH_SECONDS = 900;
const SNAGGAT_SEARCH_SECONDS = 3;
const FAILURE_CHANCE = 0.20;
const PERSONAL_CHANCE = 0.30;
const PERSONAL_FOLDERS = {'Кирдан':'kirdan', 'Изуа':'izua', 'Иммит':'immit', 'Араазим':'aarazim'};
const CHARACTERS = ['Кирдан', 'Изуа', 'Иммит', 'Араазим', 'Снаггат'];
const KEY = 'babylon-library-v1';
const $ = id => document.getElementById(id);
let state;
try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { state = {}; }
state.players ??= {};
// Исправление имени без потери ранее сохранённого прогресса.
let renamed = false;
if (Object.hasOwn(state.players, 'Ааразим')) {
  const old = state.players['Ааразим'];
  const existing = state.players['Араазим'];
  state.players['Араазим'] = existing
    ? {...(existing.endsAt || !old.endsAt ? existing : old), archive: [...new Set([...old.archive, ...existing.archive])]}
    : old;
  delete state.players['Ааразим'];
  renamed = true;
}
if (state.current === 'Ааразим') { state.current = 'Араазим'; renamed = true; }
if (renamed) save();
let current = CHARACTERS.includes(state.current) ? state.current : null;

// У каждого персонажа свой архив и время окончания поиска.
function player() {
  return state.players[current] ??= { archive: [], endsAt: null, last: null };
}
function save() { localStorage.setItem(KEY, JSON.stringify(state)); }
function drawArchive() {
  const list = $('archive');
  list.replaceChildren();
  for (const id of player().archive) {
    const doc = DOCUMENTS.find(d => d.id === id && accessible(d));
    if (!doc) continue;
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = '#reading'; a.textContent = doc.title;
    a.addEventListener('click', event => { event.preventDefault(); showDocument(doc); });
    li.append(a); list.append(li);
  }
  $('empty').hidden = list.children.length > 0;
}
function render() {
  $('login').hidden = !!current;
  $('room').hidden = !current;
  if (!current) { showDocument(null, false); return; }
  $('greeting').textContent = `Библиотека приветствует тебя, ${current}.`;
  drawArchive(); showDocument(lastResult(), false); tick();
}
$('login-form').addEventListener('submit', event => {
  event.preventDefault();
  const input = $('name').value.trim().toLowerCase();
  const name = CHARACTERS.find(n => n.toLowerCase() === input);
  if (!name) { $('error').textContent = 'Библиотека не знает твоего имени.'; return; }
  current = name; state.current = name; $('error').textContent = ''; save(); render();
});
$('logout').addEventListener('click', () => {
  current = null; state.current = null; save(); $('name').value = ''; render();
});
$('reset').addEventListener('click', () => {
  if (!current || !confirm('Очистить архив и текущий поиск персонажа '+current+'?')) return;
  state.players[current] = {archive: [], endsAt: null, last: null}; save(); render();
});
$('search').addEventListener('click', () => {
  if (!current || player().endsAt ) return;
  // Храним абсолютное время окончания, а не количество оставшихся секунд.
  player().endsAt = Date.now() + (current === 'Снаггат' ? SNAGGAT_SEARCH_SECONDS : SEARCH_SECONDS) * 1000;
  player().last = null; player().failure = null; showDocument(null); save(); tick();
});
// Документы, которых ещё нет в архиве текущего персонажа.
function accessible(d) { return current === 'Снаггат' || d.type === 'lore' || d.type === PERSONAL_FOLDERS[current]; }
function available() { return DOCUMENTS.filter(d => accessible(d) && !player().archive.includes(d.id)); }
function lastResult() {
  const p = player();
  return p.failure ? {title:'', paragraphs:p.failure} : DOCUMENTS.find(d => accessible(d) && d.id === p.last);
}
function gibberish() {
  const alphabet = 'абвгдежзийклмнопрстуфхцчшщъыьэюя';
  return Array.from({length:3}, () => Array.from({length:12}, () => Array.from({length:3+Math.floor(Math.random()*9)}, () => alphabet[Math.floor(Math.random()*alphabet.length)]).join('')).join(' '));
}
window.BABYLON_MANUSCRIPTS = Object.create(null);
const pendingManuscripts = new Map();
let readingVersion = 0;
function loadManuscript(doc) {
  if (Object.hasOwn(window.BABYLON_MANUSCRIPTS, doc.id)) return Promise.resolve(window.BABYLON_MANUSCRIPTS[doc.id]);
  if (pendingManuscripts.has(doc.id)) return pendingManuscripts.get(doc.id);
  const promise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = doc.content;
    script.onload = () => { script.remove(); const blocks = window.BABYLON_MANUSCRIPTS[doc.id]; Array.isArray(blocks) ? resolve(blocks) : reject(new Error('Invalid manuscript')); };
    script.onerror = () => { script.remove(); reject(new Error('Manuscript unavailable')); };
    document.head.append(script);
  }).finally(() => pendingManuscripts.delete(doc.id));
  pendingManuscripts.set(doc.id, promise);
  return promise;
}
async function showDocument(doc, scroll = true) {
  const version = ++readingVersion;
  $('reading').hidden = !doc;
  if (!doc) { $('reading-text').replaceChildren(); $('download-doc').hidden = true; return; }
  $('reading-title').textContent = doc.title;
  $('reading-title').hidden = !doc.title;
  const reader = $('reading-text');
  reader.replaceChildren();
  $('download-doc').hidden = !doc.path;
  if (doc.path) $('download-doc').href = doc.path; else $('download-doc').removeAttribute('href');
  if (scroll) $('reading').scrollIntoView({behavior: 'smooth', block: 'start'});
  let blocks;
  try {
    if (doc.content) {
      reader.textContent = 'Загрузка рукописи…';
      blocks = await loadManuscript(doc);
    } else blocks = doc.blocks || (Array.isArray(doc.paragraphs) ? doc.paragraphs : [doc.paragraphs]).map(text => ({type:'text', text}));
  } catch (error) {
    if (version !== readingVersion) return;
    reader.textContent = 'Не удалось загрузить рукопись. Запись сохранена в архиве. ';
    const retry = document.createElement('button'); retry.textContent = 'Повторить';
    retry.addEventListener('click', () => showDocument(doc, false)); reader.append(retry); return;
  }
  if (version !== readingVersion) return;
  reader.replaceChildren();
  for (const block of blocks) {
    if (block.type === 'image') {
      const img = document.createElement('img');
      img.src = block.src; img.alt = 'Иллюстрация к записи';
      img.style.cssText = 'display:block;max-width:100%;height:auto;margin:20px auto;cursor:zoom-in';
      const link = document.createElement('a');
      link.href = '#reading'; link.append(img);
      link.addEventListener('click', event => {
        event.preventDefault();
        const dialog = document.createElement('dialog');
        dialog.style.cssText = 'max-width:96vw;max-height:96vh;padding:12px;background:#09090b;border:1px solid #c7ac72;color:white';
        const full = img.cloneNode();
        full.style.cssText = 'display:block;max-width:100%;max-height:78vh;height:auto;margin:auto;object-fit:contain';
        const close = document.createElement('button'); close.textContent = 'Закрыть';
        close.addEventListener('click', () => dialog.close());
        dialog.append(full, close); document.body.append(dialog);
        dialog.addEventListener('close', () => dialog.remove(), {once:true});
        dialog.showModal();
      });
      reader.append(link);
    } else if (block.type === 'text') {
      const p = document.createElement('p'); p.textContent = block.text;
      p.style.whiteSpace = 'pre-wrap'; reader.append(p);
    }
  }
}
// Провал всегда 20%; если одна категория пуста, другая получает весь шанс успеха.
function choosePool(roll, personal, common) {
  if (roll < FAILURE_CHANCE) return [];
  if (!common.length) return personal;
  if (!personal.length) return common;
  return roll < FAILURE_CHANCE + PERSONAL_CHANCE ? personal : common;
}
function finish() {
  const p = player();
  const fresh = available();
  const personal = fresh.filter(d => d.type !== 'lore');
  const common = fresh.filter(d => d.type === 'lore');
  const roll = Math.random();
  const choices = choosePool(roll, personal, common);
  const doc = choices[Math.floor(Math.random() * choices.length)];
  p.endsAt = null;
  p.last = null; p.failure = null;
  if (doc) { p.last = doc.id; p.archive.push(doc.id); }
  else { p.failure = gibberish(); }
  save(); drawArchive(); showDocument(lastResult());
}
function tick() {
  if (!current) return;
  const p = player();
  if (p.endsAt && Date.now() >= p.endsAt) finish();
  $('search').disabled = !!p.endsAt ;
  $('search').textContent = p.endsAt ? 'Поиск…' : 'Начать поиск';
  $('room').classList.toggle('searching', !!p.endsAt);
  $('count').textContent = `${player().archive.filter(id => DOCUMENTS.some(d => d.id === id && accessible(d))).length} / ${DOCUMENTS.filter(accessible).length}`;
  const seconds = p.endsAt ? Math.max(0, Math.ceil((p.endsAt - Date.now()) / 1000)) : 0;
  $('timer').textContent = p.endsAt ? `Поиск… ${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}` : '';
  const doc = DOCUMENTS.find(d => accessible(d) && d.id === p.last);
  $('result').textContent = doc ? `Найдено: «${doc.title}». Документ помещён в архив.` : '';
}
setInterval(tick, 250);
render();
