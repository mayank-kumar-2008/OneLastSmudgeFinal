import { llm } from './_llm.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const report = req.body?.event === 'report';
  const data = JSON.stringify(req.body ?? {}).slice(0, 2500);
  const task = report
    ? 'The game is over. Give an honest optician report in at most two sentences, under 40 words, citing specific patterns in their actual moves.'
    : 'One or two short English sentences, under 30 words, about the event and what their recent moves actually did.';
  try {
    const line = await llm([
      { role:'system', content:'You narrate "One Last Smudge", a cozy indie puzzle about cleaning glasses. Voice: a dry, warm old optician. Never name the tools or order that solve the level. ' + task },
      { role:'user', content:data }], 'openai/gpt-oss-20b', 6000);
    res.json({ line: line?.slice(0, 280) ?? '' });
  } catch { res.json({ line:'' }); }
}
