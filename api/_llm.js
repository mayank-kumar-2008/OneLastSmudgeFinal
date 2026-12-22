export async function llm(messages, model, ms) {
  const r = await fetch(process.env.LLM_URL || 'https://api.groq.com/openai/v1/chat/completions', {
    method:'POST', signal: AbortSignal.timeout(ms),
    headers:{ 'content-type':'application/json', authorization:`Bearer ${process.env.LLM_KEY}` },
    body: JSON.stringify({ model: process.env.LLM_MODEL || model, max_tokens:1200, messages })
  });
  if (!r.ok) throw new Error(`API ${r.status}`);
  return (await r.json()).choices?.[0]?.message?.content ?? '';
}
