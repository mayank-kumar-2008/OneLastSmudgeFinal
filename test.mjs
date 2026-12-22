import { base, check, toolsFor, solve, LEVELS } from './engine.js';
LEVELS.forEach((l, i) => {
  const s = { ...base, ...l.state }, t = toolsFor(i + 1);
  console.log(i + 1, solve(s, t)?.join(' > '), check(s, t));
});
