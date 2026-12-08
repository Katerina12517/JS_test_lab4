const STUDENT = { group: 'ІО-01', name: 'Прізвище Імя ' };
const THEME = 'ОСНОВИ JAVASCRIPT: УМОВНІ КОНСТРУКЦІЇ ТА ЦИКЛИ';
const LEVELS = { easy: 'Початковий', mid: 'Середній', hard: 'Складний' };
const COUNT = 10;                  
const KEY = 'lab4_results';       


const startForm = document.querySelector('#startForm');
const quizForm = document.querySelector('#quizForm');
const box = document.querySelector('#questions');


document.querySelector('#theme').textContent = THEME;


function mix(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function esc(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function clean(text) {
  return text.replaceAll(' ', '').replaceAll('\n', '');
}


class Question {
  constructor(data) {
    Object.assign(this, data);     
  }

  static create(data) {
    const types = {
      radio: RadioQuestion, checkbox: CheckboxQuestion, select: SelectQuestion,
      drag: DragQuestion, fill: FillQuestion, debug: DebugQuestion, code: CodeQuestion
    };
    return new types[data.type](data);
  }
}


class RadioQuestion extends Question {
  constructor(data) {
    super(data);
    this.items = mix(this.options.map((text, i) => ({ text: text, ok: i === this.answer })));
  }
  html() {
    return this.items.map((item, i) =>
      `<label><input type="radio" name="q${this.n}" value="${i}"> ${esc(item.text)}</label>`
    ).join('');
  }
  check() {
    const chosen = this.el.querySelector('input:checked');     
    if (chosen && this.items[chosen.value].ok) return 1;
    return 0;
  }
}


class CheckboxQuestion extends Question {
  constructor(data) {
    super(data);
    this.items = mix(this.options.map((text, i) => ({ text: text, ok: this.answers.includes(i) })));
  }
  html() {
    return this.items.map(item =>
      `<label><input type="checkbox"> ${esc(item.text)}</label>`
    ).join('');
  }
  check() {
    let allRight = true;           
    this.el.querySelectorAll('input').forEach((input, i) => {
      if (input.checked !== this.items[i].ok) allRight = false;
    });
    return allRight ? 1 : 0;
  }
}


class SelectQuestion extends RadioQuestion {
  html() {
    const options = this.items.map((item, i) => `<option value="${i}">${esc(item.text)}</option>`).join('');
    return `<select><option value="">— оберіть —</option>${options}</select>`;
  }
  check() {
    const value = this.el.querySelector('select').value;
    if (value !== '' && this.items[value].ok) return 1;
    return 0;
  }
}


class FillQuestion extends Question {
  html() {
    return '<pre>' + esc(this.code).split('___').join('<input type="text">') + '</pre>';
  }
  check() {
    let right = 0;
    this.el.querySelectorAll('input').forEach((input, i) => {
      if (input.value.trim() === this.answers[i]) right++;
    });
    return right / this.answers.length;      
  }
}


class CodeQuestion extends Question {
  html() {
    return `<textarea data-n="${this.n}" spellcheck="false">${esc(this.code)}</textarea><div class="live"></div>`;
  }
  found() {
    const text = clean(this.el.querySelector('textarea').value);
    return this.keys.filter(word => text.includes(word)).length;
  }
  live() {
    const out = this.el.querySelector('.live');
    out.textContent = `Виконано вимог: ${this.found()} з ${this.keys.length}`;
    out.style.color = this.found() === this.keys.length ? 'green' : 'darkorange';
  }
  check() {
    return this.found() / this.keys.length;
  }
}


class DebugQuestion extends CodeQuestion {}


class DragQuestion extends Question {
  html() {
    const rows = this.pairs.map(([term], k) =>
      `<div class="row"><span>${esc(term)}</span><div class="zone" data-k="${k}"></div></div>`
    ).join('');
    const chips = mix(this.pairs.map(([term, value], k) => ({ value: value, k: k }))).map(c =>
      `<span class="chip" draggable="true" id="chip${this.n}_${c.k}" data-k="${c.k}">${esc(c.value)}</span>`
    ).join('');
    return `${rows}<div class="pool">${chips}</div>`;
  }
  check() {
    let right = 0;
    this.el.querySelectorAll('.zone').forEach(zone => {
      const chip = zone.firstElementChild;                   
      if (chip && chip.getAttribute('data-k') === zone.getAttribute('data-k')) right++;
    });
    return right / this.pairs.length;
  }
}


class Quiz {
  constructor(user, level) {
    this.user = user;
    this.level = level;
    this.finished = false;
    this.questions = this.pick();
  }

  pick() {
    const all = mix(BANK[this.level]);                      
    const types = ['radio', 'checkbox', 'select', 'drag', 'fill', 'debug', 'code'];
    const first = types.map(t => all.find(d => d.type === t));         
    const rest = all.filter(d => !first.includes(d)).slice(0, COUNT - first.length);  
    return mix(first.concat(rest)).map(d => Question.create(d));
  }

  
  show() {
    box.innerHTML = '';
    this.questions.forEach((q, i) => {
      q.n = i;                                               
      q.el = document.createElement('section');              
      q.el.classList.add('card');
      q.el.innerHTML = `<h3>${i + 1}. ${esc(q.q)}</h3>` + q.html();
      box.appendChild(q.el);
    });
  }

 
  finish() {
    this.finished = true;
    const scores = this.questions.map(q => q.check());                  
    const total = scores.reduce((sum, s) => sum + s, 0);               

    this.questions.forEach((q, i) => {
      q.el.classList.add(scores[i] === 1 ? 'ok' : scores[i] > 0 ? 'part' : 'bad');
      q.el.querySelectorAll('input, select, textarea').forEach(x => x.disabled = true);
      const note = document.createElement('div');
      note.classList.add('score');
      note.textContent = 'Бал: ' + scores[i].toFixed(2);
      q.el.appendChild(note);
    });

    const record = {
      name: this.user.fname.trim(),
      group: this.user.fgroup.trim(),
      level: LEVELS[this.level],
      score: Number(total.toFixed(2)),
      date: new Date().toLocaleString()
    };
    const saved = JSON.parse(localStorage.getItem(KEY)) || [];
    saved.unshift(record);
    localStorage.setItem(KEY, JSON.stringify(saved));
    return record;
  }
}


let quiz = null;

function showHistory() {
  const saved = JSON.parse(localStorage.getItem(KEY)) || [];
  let html = '<h2>Останні результати</h2>';
  if (saved.length === 0) html += '<p>Поки що результатів немає.</p>';
  saved.slice(0, 5).forEach(r => {
    html += `<p>${r.date} — ${esc(r.name)} (${esc(r.group)}), ${r.level}: ${r.score}/${COUNT}</p>`;
  });
  document.querySelector('#history').innerHTML = html;
}


startForm.addEventListener('submit', function (event) {
  event.preventDefault();                                    

  const nameInput = startForm.elements.fname;
  if (nameInput.value.trim().includes(' ')) {
    nameInput.setCustomValidity('');
  } else {
    nameInput.setCustomValidity('Введіть прізвище та ім’я через пробіл');
  }

  if (!startForm.checkValidity()) {
    startForm.reportValidity();                              
    return;
  }

  const data = Object.fromEntries(new FormData(startForm));  
  quiz = new Quiz(data, data.level);
  quiz.show();

  document.querySelector('#start').classList.add('hidden');
  document.querySelector('#history').classList.add('hidden');
  quizForm.classList.remove('hidden');
});


quizForm.addEventListener('submit', function (event) {
  event.preventDefault();
  if (quiz.finished) return;

  const r = quiz.finish();
  const percent = Math.round(r.score / COUNT * 100);
  const result = document.querySelector('#result');
  result.innerHTML = `
    <h2>Результат: ${esc(r.name)} (${esc(r.group)})</h2>
    <div class="big">${r.score} / ${COUNT} (${percent}%)</div>
    <p>Рівень: ${r.level}</p>
    <button type="button" id="again">Пройти ще раз</button>`;
  document.querySelector('#again').addEventListener('click', () => location.reload());

  result.classList.remove('hidden');
  quizForm.querySelector('button').classList.add('hidden');
  document.querySelector('#history').classList.remove('hidden');
  showHistory();
});


box.addEventListener('input', function (event) {
  if (quiz.finished) return;
  if (event.target.matches('textarea')) {
    const n = event.target.getAttribute('data-n');           
    quiz.questions[n].live();
  }
});


box.addEventListener('dragstart', function (event) {
  if (event.target.matches('.chip')) {
    event.dataTransfer.setData('text/plain', event.target.id);
  }
});


box.addEventListener('dragover', function (event) {
  if (event.target.matches('.zone, .pool, .chip')) {
    event.preventDefault();
  }
});

box.addEventListener('drop', function (event) {
  if (quiz.finished) return;

  let place = event.target;
  if (place.matches('.chip')) place = place.parentElement;   
  if (!place.matches('.zone, .pool')) return;
  event.preventDefault();

  const chip = document.getElementById(event.dataTransfer.getData('text/plain'));
  
  if (place.matches('.zone') && place.firstElementChild) {
    const pool = place.parentElement.parentElement.querySelector('.pool');
    pool.appendChild(place.firstElementChild);
  }
  place.appendChild(chip);                                   
});

showHistory();