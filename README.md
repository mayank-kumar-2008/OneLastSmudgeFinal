# One Last Smudge
You keep cleaning your glasses and one smudge always survives. The right method beats a perfect-looking lens.

## Run
`node test.mjs` checks the levels. `npx vercel dev` runs locally. Deploy with `npx vercel --prod` after setting `LLM_KEY` in Vercel.

## AI
In levels 4 and 5, an open-weight model (gpt-oss-120b on Groq) gets your mistake counts and designs a level. A breadth-first solver rejects it if it is unsolvable, too short or long, or beaten by spamming. The rejection reason goes back to the model (up to 3 attempts). Saved levels cover failures.

## Play
Drag straight across the lens to swipe, drag in a loop to circle, or use the buttons. Then press Put on and type what you read. After two fails on an AI level, the saved level replaces it.

A second model (gpt-oss-20b) narrates as an old optician. Music and effects are generated in the browser.

## Endless jukebox
Pick songs (Jamendo search or your own files). An LLM turns each song title and tempo into a level; the solver checks it, and a seeded generator takes over if it fails. Levels are cached for the session.

## Environment variables
`LLM_KEY` (Groq), `JAMENDO_ID` (song search). Optional: `LLM_URL`, `LLM_MODEL`.

Background art was generated with ChatGPT.
