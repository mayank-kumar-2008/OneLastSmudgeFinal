export const base = { oil:0, inner:0, chalk:0, fog:0, drops:0, streak:0, lint:0, soap:null, cloth:0, frame:0, scratch:0, side:0, tilt:0, gunk:0, gstep:0 };
export const TOOLS = ['swipe','circle','shirt','fold','water','wait','soap','flip','frame','tilt'];
export const toolsFor = n => TOOLS.slice(0, [4,5,6,9,10][n-1]);

// AI-invented substance: it comes off only when the recipe tools are used in order on the outer side
export const RECIPE_TOOLS = ['swipe','water','soap','wait','shirt'];
const BREAKS = [...RECIPE_TOOLS, 'circle'];
export function step(state, tool, sub) {
  const s = apply(state, tool);
  const blocked = ['swipe','circle','shirt'].includes(tool) && state.soap === state.side;
  if (!sub || !s.gunk || s.side !== 0 || blocked || !BREAKS.includes(tool)) return s;
  s.gstep = tool === sub.recipe[s.gstep] ? s.gstep + 1 : tool === sub.recipe[0] ? 1 : 0;
  if (s.gstep >= sub.recipe.length) { s.gunk = 0; s.gstep = 0; }
  return s;
}

// moves the AI may make against the player
export const COUNTERS = { smear:['oil',2], fog:['fog',1], drip:['drops',1], dirtycloth:['cloth',1], lint:['lint',1] };
export function counter(state, name) {
  if (!Object.hasOwn(COUNTERS, name)) return null;
  const [key, max] = COUNTERS[name];
  return state[key] >= max ? null : { ...state, [key]: state[key] + 1 };
}

function apply(state, tool) {
  const s = { ...state };
  if (['swipe','circle','shirt'].includes(tool)) {
    if (s.soap === s.side) return s;
    if (s.chalk) { s.scratch = 1; s.dead = 1; return s; }
    if (s.fog) { s.fog = 0; s.streak = 1; }
    if (tool === 'shirt') s.lint = 1;
    if (tool === 'swipe') {
      s.drops = 0; s.lint = 0;
      if (s.side === 0) {
        if (s.cloth) s.oil = Math.min(2, s.oil + 1);
        else if (s.oil) { s.oil--; s.cloth = 1; }
      }
    }
    if (tool === 'circle' && s.side === 0) {
      if (s.cloth) s.oil = Math.min(2, s.oil + 1);
      if (s.oil) s.streak = 1;
    }
  }
  if (tool === 'fold') s.cloth = 0;
  if (tool === 'water') {
    s.chalk = 0; s.streak = 0; s.drops = 1;
    if (s.soap === s.side) { s[s.side ? 'inner' : 'oil'] = 0; s.soap = null; }
  }
  if (tool === 'soap') s.soap = s.side;
  if (tool === 'wait') s.fog = 0;
  if (tool === 'frame') s.frame = 0;
  if (tool === 'flip') s.side ^= 1;
  if (tool === 'tilt') s.tilt ^= 1;
  return s;
}

export const wins = s => !s.dead && !s.frame && s.soap === null && (!s.scratch || s.tilt === 1) &&
  !(s.gunk || s.oil || s.inner || s.chalk || s.fog || s.drops || s.streak || s.lint);

export function solve(start, tools, sub) {
  const seen = new Set([JSON.stringify(start)]);
  let queue = [[start, []]];
  while (queue.length) {
    const next = [];
    for (const [s, path] of queue) {
      if (wins(s)) return path;
      for (const t of tools) {
        const n = step(s, t, sub), k = JSON.stringify(n);
        if (!n.dead && !seen.has(k)) { seen.add(k); next.push([n, [...path, t]]); }
      }
    }
    queue = next;
  }
  return null;
}

const NAIVE = [['circle'], ['swipe'], ['shirt'], ['water','swipe'], ['soap','water','swipe']];
export function check(start, tools, sub) {
  const path = solve(start, tools, sub);
  if (!path) return { ok:false, why:'unsolvable' };
  if (path.length < 3 || path.length > 10) return { ok:false, why:`shortest solution is ${path.length} moves, need 3-10` };
  for (const p of NAIVE.filter(p => p.every(t => tools.includes(t)))) {
    let s = start;
    for (let i = 0; i < 12; i++) {
      s = step(s, p[i % p.length], sub);
      if (wins(s)) return { ok:false, why:`spamming ${p.join('+')} wins` };
    }
  }
  return { ok:true, moves:path.length };
}

export const LEVELS = [
  { moment:'Read the bus number', answer:'534', state:{ oil:2 }, hint:'Watch the cloth. It turns shiny.' },
  { moment:'Copy the board', answer:'F=MA', state:{ oil:2, chalk:1 }, hint:'Grit under a dry cloth scratches.' },
  { moment:'Read your token', answer:'B47', state:{ fog:1, drops:1, cloth:1 }, hint:'Steam leaves on its own.' },
  { moment:'Enter the OTP', answer:'7291', state:{ inner:1, frame:1 }, hint:'Which side is that mark on?' },
  { moment:'Read the message', answer:'COME DOWN', state:{ oil:1, inner:1, fog:1, scratch:1, frame:1 }, hint:'One glint moves only with the angle.' }
];
