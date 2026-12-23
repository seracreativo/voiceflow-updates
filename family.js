/* The pieces the /usage, Dubby and VoiceFlow sites share: the animated marks, the window
   viewer and the floating link to the other two apps. Source: dubby/landing/family.js; the
   other two sites carry a copy.

   <script src="/family.js" data-app="dubby" defer></script>
   <div data-mark="dubby"></div>
   <div data-shots='{"path":"/shots/","list":[["live","En vivo","Live"]]}'></div>  (name-light.webp, name-dark.webp).
   A {lang} in the path follows the page's language: shots/{lang}/ → shots/es/, shots/en/. */
(() => {
  const APPS = {
    usage: { name: '/usage', url: 'https://usage.seracreativo.com/',
      es: 'Tus límites de Claude, siempre a la vista.', en: 'Your Claude limits, always in view.' },
    dubby: { name: 'Dubby', url: 'https://dubby.seracreativo.com/',
      es: 'Tus videollamadas, traducidas en vivo.', en: 'Your video calls, translated live.' },
    voiceflow: { name: 'VoiceFlow', url: 'https://voiceflow.seracreativo.com/',
      es: 'Hablas y aparece escrito, sin internet.', en: 'Speak and it types, offline.' },
  };

  // Same geometry as the app icons: 104 stroke on 1024, radii 260 and 116.
  const line = 'fill="none" stroke="currentColor" stroke-width="104" stroke-linecap="round"';
  const ring = (r, i) => `<circle cx="512" cy="512" r="${r}" ${line} opacity=".3"/>` +
    `<circle class="fg-${i}" cx="512" cy="512" r="${r}" ${line} pathLength="360" transform="rotate(-90 512 512)"/>`;
  const arcs = (x, sweep, cls) => `<path class="${cls}-far" d="M${x} 252a260 260 0 0 ${sweep} 0 520" ${line}/>` +
    `<path class="${cls}-near" d="M${x} 396a116 116 0 0 ${sweep} 0 232" ${line}/>`;
  const MARKS = {
    usage: ring(260, 1) + ring(116, 2),
    dubby: `<g class="fd-in">${arcs(414, 0, 'fi')}</g>` + arcs(610, 1, 'fo'),
    voiceflow: `<path class="fv" d="M200 512C236 380 290 380 326 512S416 644 452 512S520 420 560 512H824" pathLength="100" ${line}/>`,
  };
  const tile = app => `<span class="ftile"><svg viewBox="0 0 1024 1024" aria-hidden="true">${MARKS[app]}</svg></span>`;

  const css = `
.ftile{display:block;aspect-ratio:1;border-radius:23%;background:linear-gradient(#272727,#1b1b1b);color:#f4f4f6;box-shadow:inset 0 0 0 1px rgba(255,255,255,.09)}
.ftile svg{display:block;width:100%;height:100%}
.fg-1{stroke-dasharray:250 360;animation:fg1 5s cubic-bezier(.3,.7,.2,1) infinite}
.fg-2{stroke-dasharray:150 360;animation:fg2 5s cubic-bezier(.3,.7,.2,1) infinite}
@keyframes fg1{0%,100%{stroke-dasharray:40 360}45%,85%{stroke-dasharray:250 360}}
@keyframes fg2{0%,100%{stroke-dasharray:20 360}55%,85%{stroke-dasharray:150 360}}
.fd-in{opacity:.3;animation:fdin 2.4s ease-in-out infinite}
.fo-near{animation:fdout 2.4s ease-in-out .9s infinite}.fo-far{animation:fdout 2.4s ease-in-out 1.2s infinite}
@keyframes fdin{0%,100%{opacity:.3}20%{opacity:.75}}
@keyframes fdout{0%,60%,100%{opacity:.45}25%{opacity:1}}
.fv{stroke-dasharray:100 100;animation:fvw 4s ease-in-out infinite}
@keyframes fvw{0%{stroke-dashoffset:100}55%,90%{stroke-dashoffset:0}100%{stroke-dashoffset:-100}}

.fshots{display:grid;grid-template-columns:minmax(0,1fr);gap:18px;justify-items:center;width:100%}
.ftabs{display:flex;flex-wrap:wrap;justify-content:center;gap:4px;padding:4px;border-radius:99px;background:rgba(128,128,128,.12)}
.ftabs button{font:inherit;font-size:14px;color:inherit;opacity:.6;background:none;border:0;border-radius:99px;padding:6px 16px;cursor:pointer}
.ftabs button[aria-selected=true]{opacity:1;background:rgba(128,128,128,.2)}
.fwin{display:grid;width:100%}
.fwin picture{grid-area:1/1;opacity:0;transition:opacity .45s,translate .45s;translate:0 10px}
.fwin picture.on{opacity:1;translate:0 0}
.fwin img{display:block;width:100%;height:auto;filter:drop-shadow(0 30px 50px rgba(0,0,0,.28))}

.fdock{position:fixed!important;right:18px;bottom:18px;z-index:60!important;display:grid;justify-items:end;gap:10px;font-size:14px;line-height:1.4}
.fdock>button{display:flex;align-items:center;gap:8px;font:inherit;color:#f4f4f6;background:rgba(22,22,24,.82);backdrop-filter:blur(20px) saturate(1.6);-webkit-backdrop-filter:blur(20px) saturate(1.6);border:1px solid rgba(255,255,255,.14);border-radius:99px;padding:7px 14px 7px 8px;cursor:pointer;box-shadow:0 14px 34px rgba(0,0,0,.3)}
.fdock>button .ftile{width:28px}.fdock>button .ftile+.ftile{margin-left:-6px}
.fpanel{display:grid;gap:8px;width:min(330px,calc(100vw - 36px));padding:8px;border-radius:24px;color:#f4f4f6;background:rgba(22,22,24,.86);backdrop-filter:blur(30px) saturate(1.6);-webkit-backdrop-filter:blur(30px) saturate(1.6);border:1px solid rgba(255,255,255,.14);box-shadow:0 24px 60px rgba(0,0,0,.4);transform-origin:bottom right;transition:opacity .25s,scale .35s cubic-bezier(.3,1.3,.45,1),visibility .25s}
.fdock:not(.open) .fpanel{opacity:0;scale:.9;visibility:hidden}
.fpanel a{display:grid;grid-template-columns:64px minmax(0,1fr);gap:14px;align-items:center;padding:10px;border-radius:17px;color:inherit;text-decoration:none;background:rgba(255,255,255,.05)}
.fpanel a:hover{background:rgba(255,255,255,.11)}
.fpanel b{display:block;font-weight:500;font-size:16px}.fpanel small{display:block;font-size:13px;opacity:.6}
@media(max-width:600px){.fdock>button span:last-child{display:none}.fdock>button{padding:7px 8px}}
@media(prefers-reduced-motion:reduce){.ftile *{animation:none!important}.fwin picture{transition:none}}`;
  document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);

  const current = document.currentScript?.dataset.app;
  const lang = () => (document.documentElement.lang.startsWith('es') ? 'es' : 'en');
  const relabel = [];

  document.querySelectorAll('[data-mark]').forEach(n => { n.innerHTML = tile(n.dataset.mark); });

  document.querySelectorAll('[data-shots]').forEach(host => {
    const { path, list } = JSON.parse(host.dataset.shots);
    host.classList.add('fshots');
    host.innerHTML = '<div class="ftabs" role="tablist"></div><div class="fwin">' + list.map(([file], i) =>
      `<picture class="${i ? '' : 'on'}"><source media="(prefers-color-scheme: dark)">` +
      `<img alt="" loading="lazy" decoding="async"></picture>`).join('') + '</div>';
    const tabs = host.querySelector('.ftabs'), pictures = host.querySelectorAll('picture');
    let at = 0, timer;
    const show = i => {
      at = i;
      pictures.forEach((p, n) => p.classList.toggle('on', n === i));
      tabs.querySelectorAll('button').forEach((b, n) => b.setAttribute('aria-selected', n === i));
    };
    list.forEach((_, i) => {
      const b = document.createElement('button');
      b.role = 'tab';
      b.onclick = () => { clearInterval(timer); show(i); };
      tabs.append(b);
    });
    relabel.push(() => {
      tabs.querySelectorAll('button').forEach((b, i) => { b.textContent = list[i][lang() === 'es' ? 1 : 2]; });
      const folder = path.replace('{lang}', lang());
      pictures.forEach((p, i) => {
        const source = p.querySelector('source'), img = p.querySelector('img'), file = folder + list[i][0];
        source.srcset = `${file}-dark.webp`;
        img.src = `${file}-light.webp`;
        img.alt = list[i][lang() === 'es' ? 1 : 2];
      });
    });
    show(0);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => show((at + 1) % list.length), 4500);
  });

  if (current) {
    const others = Object.keys(APPS).filter(a => a !== current);
    const dock = document.createElement('aside');
    dock.className = 'fdock';
    dock.innerHTML = '<div class="fpanel" id="fpanel">' +
      others.map(a => `<a href="${APPS[a].url}">${tile(a)}<span><b>${APPS[a].name}</b><small data-app="${a}"></small></span></a>`).join('') +
      `</div><button type="button" aria-expanded="false" aria-controls="fpanel">${others.map(tile).join('')}<span></span></button>`;
    document.body.append(dock);
    const button = dock.querySelector(':scope > button');
    const open = on => { dock.classList.toggle('open', on); button.setAttribute('aria-expanded', on); };
    button.onclick = () => open(!dock.classList.contains('open'));
    addEventListener('keydown', e => { if (e.key === 'Escape') open(false); });
    addEventListener('pointerdown', e => { if (!dock.contains(e.target)) open(false); });
    relabel.push(() => {
      dock.querySelectorAll('small').forEach(s => { s.textContent = APPS[s.dataset.app][lang()]; });
      button.lastElementChild.textContent = lang() === 'es' ? 'De la misma familia' : 'From the same family';
    });
  }

  const apply = () => relabel.forEach(f => f());
  apply();
  new MutationObserver(apply).observe(document.documentElement, { attributeFilter: ['lang'] });
})();
