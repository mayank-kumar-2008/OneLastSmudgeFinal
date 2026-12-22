import { llm } from './_llm.js';
import { base, check, toolsFor, LEVELS } from '../engine.js';

const RANGE = { oil:2, inner:1, chalk:1, fog:1, drops:1, streak:1, lint:1, cloth:1, frame:1, scratch:1 };

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const n = req.body?.level === 5 ? 5 : 4;
  const habits = JSON.stringify(req.body?.habits ?? {}).slice(0, 300);
  const tools = toolsFor(n), log = [];
  const messages = [{ role:'user', content:
`Design level ${n} of a spectacle-cleaning puzzle. Player habits (mistake counts): ${habits}.
Build a level that punishes their worst habit but stays fair.
State keys with max values: ${JSON.stringify(RANGE)}. Tools: ${tools}.
Rules: swipe moves 1 oil to a clean cloth, a full cloth (1) adds oil; wiping chalk scratches (fatal); wiping fog streaks; water rinses chalk/streak, leaves drops, removes soaped oil or inner mark; flip turns the lens; a dirty frame adds oil on put-on; a scratch needs tilt.
Reply with JSON only: {"state":{},"moment":"short daily-life task","answer":"2-10 chars A-Z 0-9","hint":"one observable clue, say which habit you targeted","report":"two lines on their habits"}` }];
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
        const v = check(state, tools);
        const answer = String(j.answer).toUpperCase();
        if (v.ok && /^[A-Z0-9 ]{2,10}$/.test(answer)) {
          log.push(`Attempt ${i+1}: accepted, solvable in ${v.moves} moves`);
          return res.json({ state, answer, moment:String(j.moment).slice(0,60), hint:String(j.hint).slice(0,160), report:String(j.report).slice(0,240), log, ai:true });
        }
        why = v.ok ? 'bad answer format' : v.why;
      } catch { why = 'invalid JSON'; }
      log.push(`Attempt ${i+1}: rejected, ${why}`);
      messages.push({ role:'assistant', content:text || '{}' }, { role:'user', content:`Validator rejected it: ${why}. Fix and reply with JSON only.` });
    }
  } catch (e) { log.push(e.message); }
  res.json({ ...LEVELS[n-1], state:{ ...base, ...LEVELS[n-1].state }, log:[...log, 'Using saved level'], ai:false });
}
