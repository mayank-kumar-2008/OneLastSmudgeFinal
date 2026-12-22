import { llm } from './_llm.js';
import { COUNTERS, TOOLS } from '../engine.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const moves = (Array.isArray(req.body?.moves) ? req.body.moves : []).filter(t => TOOLS.includes(t)).slice(-30);
  try {
    const text = await llm([{ role:'user', content:
`You are the smudge in a glasses-cleaning puzzle, playing against the player. Their moves so far, oldest first: ${moves.join(',') || 'none'}.
Predict their next tool from ${TOOLS.join(',')}. Pick the one counter that hurts that plan most from ${Object.keys(COUNTERS).join(',')} (smear adds oil, fog adds steam, drip adds droplets, dirtycloth fills their cloth, lint adds fibres).
JSON only: {"predict":"tool","counter":"name","line":"one taunt under 20 words about their pattern, saying what you just did"}` }], 'openai/gpt-oss-20b', 6000);
    const j = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1));
    if (!Object.hasOwn(COUNTERS, j.counter)) return res.json({});
    res.json({ counter:j.counter, predict:TOOLS.includes(j.predict) ? j.predict : '', line:String(j.line ?? '').slice(0, 160) });
  } catch { res.json({}); }
}
