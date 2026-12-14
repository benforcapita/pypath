# PyPath

A mobile-first Python and AI bootcamp with 60 narrated lessons, 18 interview
challenges and six practical projects. The Python editor runs Pyodide in a
browser worker. Progress, notes and bookmarks stay in the current browser.

## Local development

Use Node.js 22.12+ or Node.js 24 LTS.

```sh
npm ci
npm test
npm run dev
```

## Production

Run `npm run build` and then `npm run preview`. Open http://localhost:4180
to test offline access. The production build bundles the Python runtime and
MP3 narration, then generates a versioned service worker. The initial download
is about 22 MB. No backend, external speech service or API keys are needed.

On Vercel, use the repository root, the Vite preset, `npm run build` and
the `dist` output directory. Serve at the root of an HTTPS domain.
The bonus scikit-learn lab is a separate download for local Python.

## Credits

English narration was generated with Deepgram Aura-2 Thalia from the
60 scripts in `narration.js` and 10 module recaps in `recaps.js`.
Recordings are in `public/voice`. The Listen tab plays the full sequence
or just the recaps. Playback position and history are stored on the device
separately from exercise completion. The service worker caches the tracks.
The original interview study guide is included as `reference.html`.

## Regenerating audio (maintainers only)

Run `node deepgram.js greeting` or `node deepgram.js --all` for a local
character count. Neither command makes requests. To generate a paid sample,
set `DEEPGRAM_API_KEY` in the ignored `.env.local` file, then run:

```sh
node --env-file=.env.local deepgram.js greeting aura-2-thalia-en --generate
```

Replace `greeting` with `--all` for the full course including recaps. Only transcripts are
sent. New MP3s are staged under `.voice/deepgram/` by voice, lesson ID
and script hash. Existing samples are skipped. After reviewing the new clips,
`node deepgram.js greeting aura-2-thalia-en --install` copies the selected
recording into `public/voice`. Use `--all` instead of `greeting` to install
the full set. Never use a `VITE_` prefix for the
key. Generation is separate from builds and playback.
