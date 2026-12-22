import { llm } from './_llm.js';
import { base, check, toolsFor, LEVELS, RECIPE_TOOLS } from '../engine.js';

const NAMED = /swipe|wipe|rinse|water|soap|wait|shirt|wash/i;
const clue = (t, alt) => { const c = String(t ?? '').slice(0, 110); return c && !NAMED.test(c) ? c : alt; };
function substance(j) {
  const steps = Array.isArray(j?.steps) ? j.steps.slice(0, 3) : [];
  if (steps.length < 2 || !steps.every(x => RECIPE_TOOLS.includes(x?.tool))) return null;
  return { name:String(j.name ?? 'Strange film').slice(0, 30), color:/^#[0-9a-f]{6}$/i.test(j.color) ? j.color : '#8a5a2b',
    recipe:steps.map(x => x.tool), seen:steps.map(x => clue(x.seen, 'It changed. Keep going.')),
    look:clue(j.look, 'You have never seen this mark before.'), wrong:clue(j.wrong, 'It settles back, as if nothing happened.') };
}

const RANGE = { oil:2, inner:1, chalk:1, fog:1, drops:1, streak:1, lint:1, cloth:1, frame:1, scratch:1 };

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const n = req.body?.level === 5 ? 5 : 4;
  const habits = JSON.stringify(req.body?.habits ?? {}).slice(0, 300);
  const tools = toolsFor(n), log = [];
  const messages = [{ role:'user', content:
`Design level ${n} of a spectacle-cleaning puzzle. Player habits (mistake counts): ${habits}.
Build a level that punishes their worst habit but stays fair.
INVENT a new everyday substance stuck on the outer side of the lens (not plain oil, chalk or fog). It comes off only when 2 or 3 tools from ${JSON.stringify(RECIPE_TOOLS)} are used in a set order; any other wipe, rinse, soap or wait resets progress. Pick an order that follows real-world logic for that substance. Soaped glass cannot be wiped, so never put a wipe straight after soap. Avoid the plain orders water,swipe and soap,water,swipe.
"look", each "seen" and "wrong" describe only what the player SEES and hint at what the substance needs next. Never name a tool or action in them.
State keys with max values: ${JSON.stringify(RANGE)}. Tools: ${tools}.
Rules: swipe moves 1 oil to a clean cloth, a full cloth (1) adds oil; wiping chalk scratches (fatal); wiping fog streaks; water rinses chalk/streak, leaves drops, removes soaped oil or inner mark; flip turns the lens; a dirty frame adds oil on put-on; a scratch needs tilt.
Reply with JSON only: {"state":{},"moment":"short daily-life task","answer":"2-10 chars A-Z 0-9","substance":{"name":"","color":"#rrggbb","look":"","wrong":"","steps":[{"tool":"","seen":""}]}}` }];
  try {
    for (let i = 0; i < 3; i++) {
      const text = await llm(messages, 'openai/gpt-oss-120b', 8000);
      let why;
      try {
        const j = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1));
        const state = { ...base };
        for (const [k, max] of Object.entries(RANGE))
          state[k] = Math.max(0, Math.min(max, Math.trunc(Number(j.state?.[k]) || 0)));
        if (n === 5) state.scratch = 1;
        const sub = substance(j.substance);
        if (sub) state.gunk = 1;
        const v = sub ? check(state, tools, sub) : { ok:false, why:'substance needs 2-3 valid tool steps' };
        const answer = String(j.answer).toUpperCase();
        if (v.ok && /^[A-Z0-9 ]{2,10}$/.test(answer)) {
          log.push(`Attempt ${i+1}: accepted, solvable in ${v.moves} moves`);
          return res.json({ state, sub, answer, moment:String(j.moment).slice(0,60), hint:`${sub.name}: ${sub.look}`, log, ai:true });
        }
        why = v.ok ? 'bad answer format' : v.why;
      } catch { why = 'invalid JSON'; }
      log.push(`Attempt ${i+1}: rejected, ${why}`);
      messages.push({ role:'assistant', content:text || '{}' }, { role:'user', content:`Validator rejected it: ${why}. Fix and reply with JSON only.` });
    }
  } catch (e) { log.push(e.message); }
  res.json({ ...LEVELS[n-1], state:{ ...base, ...LEVELS[n-1].state }, log:[...log, 'Using saved level'], ai:false });
}
