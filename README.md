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

English narration was generated locally from `narration.js` with Kokoro-82M
v1.0 (af_heart, speed 0.98). The recordings are in `public/voice`.
The original interview study guide is included as `reference.html`.
