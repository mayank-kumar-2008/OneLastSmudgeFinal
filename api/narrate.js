import { llm } from './_llm.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const data = JSON.stringify(req.body ?? {}).slice(0, 500);
  try {
    const line = await llm([
      { role:'system', content:'You narrate "One Last Smudge", a cozy indie puzzle about cleaning glasses. Voice: a dry, warm old optician. One or two short English sentences, under 30 words, about the event and the player\'s habits. Never name the tools or order that solve the level.' },
      { role:'user', content:data }], 'openai/gpt-oss-20b', 6000);
    res.json({ line: line?.slice(0, 220) ?? '' });
  } catch { res.json({ line:'' }); }
}
