document.documentElement.classList.add('js');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = id => document.getElementById(id);

const seen = new IntersectionObserver(entries => entries.forEach(e => e.target.classList.toggle('in', e.isIntersecting)), { rootMargin: '0px 0px -40px' });
document.querySelectorAll('.reveal').forEach(el => seen.observe(el));

// The other pages link to answers that live inside a closed <details>.
const openTarget = () => {
  const target = $(location.hash.slice(1));
  if (target?.tagName !== 'DETAILS') return;
  target.open = true;
  target.scrollIntoView();
};
addEventListener('hashchange', openTarget);
openTarget();

// A leading ~ marks a word the cleanup drops.
const TAKES = {
  es: { states: ['Escuchando', 'Puliendo', 'Escribiendo'], lines: [
    { app: 'Correo — Mensaje nuevo', said: '~eh… nos vemos mañana ~a ~las ~dos, ~no, ~mejor a las tres', typed: 'Nos vemos mañana a las tres.' },
    { app: 'Notas', said: '~bueno movemos la reunión de mañana porque Marta no puede mejor el jueves', typed: 'Movemos la reunión de mañana porque Marta no puede, mejor el jueves.' },
  ] },
  en: { states: ['Listening', 'Polishing', 'Typing'], lines: [
    { app: 'Mail — New message', said: '~uh… see you tomorrow at ~two, ~no, ~make ~it three', typed: 'See you tomorrow at three.' },
    { app: 'Notes', said: "~so let's move tomorrow's meeting Marta can't make it better Thursday", typed: "Let's move tomorrow's meeting, Marta can't make it, better Thursday." },
  ] },
};
const wait = ms => new Promise(r => setTimeout(r, ms));

const word = raw => {
  const span = document.createElement('span');
  span.textContent = raw.replace('~', '') + ' ';
  if (raw.startsWith('~')) span.className = 'drop';
  return span;
};

async function type(el, text, pace) {
  for (const raw of text.split(' ')) {
    el.append(word(raw));
    await wait(pace);
  }
}

async function play() {
  const island = $('island');
  if (!island) return;
  const { states, lines } = TAKES[document.documentElement.lang];
  const stage = island.closest('.stage');
  const load = line => {
    $('doctitle').textContent = line.app;
    $('heard').textContent = $('typed').textContent = '';
    $('state').textContent = states[0];
  };
  if (calm) {
    const [line] = lines;
    load(line);
    island.classList.add('open', 'clean');
    $('heard').append(...line.said.split(' ').map(word));
    $('typed').textContent = line.typed;
    $('state').textContent = states[2];
    return;
  }
  for (let i = 0; ; i = (i + 1) % lines.length) {
    while (!stage.classList.contains('in')) await wait(300);
    const line = lines[i];
    load(line);
    await wait(700);
    stage.classList.add('held');
    island.classList.add('open', 'hearing');
    await type($('heard'), line.said, 230);
    await wait(400);
    stage.classList.remove('held');
    island.classList.remove('hearing');
    island.classList.add('clean');
    $('state').textContent = states[1];
    await wait(1100);
    $('state').textContent = states[2];
    await type($('typed'), line.typed, 80);
    await wait(500);
    island.classList.remove('open', 'clean');
    await wait(2200);
  }
}
play();
