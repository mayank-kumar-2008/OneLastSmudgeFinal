export default async function handler(req, res) {
  const q = new URLSearchParams({ client_id: process.env.JAMENDO_ID ?? '', format:'json', limit:'6', include:'musicinfo', search: String(req.query.q ?? '').slice(0, 60) });
  try {
    const j = await (await fetch(`https://api.jamendo.com/v3.0/tracks/?${q}`, { signal: AbortSignal.timeout(6000) })).json();
    if (j.headers?.status !== 'success') throw new Error(j.headers?.error_message);
    res.json(j.results.map(t => ({ id:t.id, name:`${t.name} by ${t.artist_name}`, url:t.audio, speed:t.musicinfo?.speed, license:t.license_ccurl })));
  } catch (e) { res.status(502).json({ error: e.message }); }
}
