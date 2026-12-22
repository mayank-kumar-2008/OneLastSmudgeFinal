import { base, check, TOOLS, LEVELS } from './engine.js';
export function make(track, round) {
  let h = 2166136261;
  for (const ch of `${track.id}#${round}`) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const rand = () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
  const want = Math.min(3 + Math.floor(round / 2), 6);
  let state = { ...base, ...LEVELS[3].state };
  for (let i = 0; i < 300; i++) {
    const s = { ...base, oil: rand()*3|0 };
    for (const k of ['inner','chalk','fog','drops','streak','lint','cloth','frame','scratch']) s[k] = rand() < .25 ? 1 : 0;
    const v = check(s, TOOLS);
    if (v.ok && v.moves >= want) { state = s; break; }
  }
  const clues = [[state.chalk,'Grit under a dry cloth scratches.'],[state.inner,'One mark ignores the outside.'],[state.fog,'Steam leaves on its own.'],[state.frame,'The rim glistens.'],[state.cloth,'That cloth is shiny.'],[state.scratch,'One glint follows the angle.'],[1,'Look before you wipe.']];
  return { endless:true, round, tools:TOOLS, theme: 1 + (rand()*5|0), state, answer:String(100 + (rand()*900|0)), moment:`${track.name} (round ${round})`, hint: clues.find(c => c[0])[1] };
}
