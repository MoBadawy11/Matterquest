(() => {
const LEVELS = [
 {n:1,name:'Matter Explorer',tag:'Beginner',desc:'States of matter and the seven phase changes',color:'#60A5FA',icon:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5"/>'},
 {n:2,name:'Energy Laboratory',tag:'Intermediate',desc:'Boiling and melting points, pressure, enthalpy',color:'#FB923C',icon:'<path d="M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z"/>'},
 {n:3,name:'Equilibrium Chamber',tag:'Advanced',desc:'Dynamic equilibrium and vapor pressure',color:'#2DD4BF',icon:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/>'},
 {n:4,name:'Phase Master',tag:'Expert',desc:'Phase diagrams, triple and critical points',color:'#F472B6',icon:'<path d="M4 4v16h16M7 16c3 0 3-8 6-8s2 4 5 4"/>'}
];
const KEY = 'matterquest-progress';
let state = {completed:{}}; // {levelNumber: {score, stars}}
try { const s = sessionStorage.getItem(KEY); if (s) state = JSON.parse(s); } catch (e) {}
const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
const $ = id => document.getElementById(id);
const unlocked = n => n === 1 || !!state.completed[n-1];
const total = () => Object.values(state.completed).reduce((a,c) => a + c.score, 0);

function show(name){
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === 'screen-' + name));
  window.scrollTo(0,0);
  render();
}
function toast(msg){
  const t = $('toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.id); toast.id = setTimeout(() => t.classList.remove('show'), 2600);
}
function render(){
  const done = Object.keys(state.completed).length;
  $('total-score').textContent = total();
  $('progress').innerHTML = LEVELS.map(l => `<i class="${state.completed[l.n] ? 'done' : ''}"></i>`).join('');
  $('progress').setAttribute('aria-valuenow', done);
  $('progress-text').textContent = done + ' of 4 levels complete';
  $('level-list').innerHTML = LEVELS.map(l => {
    const c = state.completed[l.n], open = unlocked(l.n);
    const meta = c ? c.score + '/100<br>' + '★'.repeat(c.stars) + '☆'.repeat(3 - c.stars) : (open ? 'Ready' : 'Locked');
    return `<button class="level" style="--lc:${l.color}" data-level="${l.n}" aria-disabled="${!open}">
      <svg viewBox="0 0 24 24" aria-hidden="true">${l.icon}</svg>
      <span><strong>Level ${l.n}: ${l.name}</strong><small>${l.tag}. ${open ? l.desc : 'Complete Level ' + (l.n-1) + ' to unlock'}</small></span>
      <span class="meta">${meta}</span></button>`;
  }).join('');
}
document.addEventListener('click', e => {
  const go = e.target.closest('[data-go]');
  if (go) return show(go.dataset.go);
  const lv = e.target.closest('[data-level]');
  if (lv) {
    const n = +lv.dataset.level;
    if (!unlocked(n)) return toast('Complete Level ' + (n-1) + ' with at least 70% to unlock this level.');
    if (window.MQ && typeof window.MQ.startLevel === 'function') return window.MQ.startLevel(n);
    toast('Level ' + n + ' is built in a later task.');
  }
});
$('reset').addEventListener('click', () => {
  if (confirm('Restart the game and clear all progress?')) { state = {completed:{}}; save(); render(); toast('Progress cleared.'); }
});

// Public API for later levels
window.MQ = {
  show, toast,
  completeLevel(n, score, stars){ state.completed[n] = {score, stars}; save(); render(); }
};

// Menu canvas: particle behavior in each state
const cv = $('menu-canvas'), ctx = cv.getContext('2d');
const W = cv.width, H = cv.height, pw = W / 3;
const cols = ['#60A5FA','#2DD4BF','#A78BFA'];
const rnd = (a,b) => a + Math.random() * (b - a);
const parts = [];
for (let i = 0; i < 3; i++) {
  const x0 = i * pw;
  const n = i === 0 ? 20 : i === 1 ? 22 : 9;
  for (let k = 0; k < n; k++) {
    let p = {s:i};
    if (i === 0) { p.hx = x0 + 40 + (k % 5) * ((pw-80)/4); p.hy = 60 + Math.floor(k/5) * 42; p.x = p.hx; p.y = p.hy; }
    else {
      p.x = rnd(x0 + 20, x0 + pw - 20); p.y = i === 1 ? rnd(H*0.5, H-20) : rnd(20, H-20);
      const v = i === 1 ? 1.1 : 3.2, a = rnd(0, 6.28); p.vx = Math.cos(a)*v; p.vy = Math.sin(a)*v;
    }
    parts.push(p);
  }
}
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
function frame(t){
  ctx.clearRect(0,0,W,H);
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = cols[i] + '88'; ctx.lineWidth = 2; ctx.strokeRect(i*pw + 6, 6, pw - 12, H - 12);
  }
  for (const p of parts) {
    const x0 = p.s * pw, lo = x0 + 16, hi = x0 + pw - 16;
    if (!still) {
      if (p.s === 0) { p.x = p.hx + Math.sin(t/60 + p.hy) * 2.5; p.y = p.hy + Math.cos(t/55 + p.hx) * 2.5; }
      else {
        p.x += p.vx; p.y += p.vy;
        const top = p.s === 1 ? H*0.45 : 16;
        if (p.x < lo || p.x > hi) { p.vx *= -1; p.x = Math.min(hi, Math.max(lo, p.x)); }
        if (p.y < top || p.y > H - 16) { p.vy *= -1; p.y = Math.min(H - 16, Math.max(top, p.y)); }
      }
    }
    ctx.fillStyle = cols[p.s]; ctx.beginPath(); ctx.arc(p.x, p.y, 8, 0, 6.283); ctx.fill();
  }
  if (!still) requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
render();
})();
