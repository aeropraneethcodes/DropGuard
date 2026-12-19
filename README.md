# DropGuard

[Project website](https://aeropraneethcodes.github.io/DropGuard/) · [Compression lab](https://aeropraneethcodes.github.io/DropGuard/lab/) · [Sample inspection record](https://aeropraneethcodes.github.io/DropGuard/insight/sample/?asset=DG-P01-DEMO01)

DropGuard explores two questions about a shared drone. Can replaceable cushions soften a landing? Can the next pilot tell how far the cushion moved after it springs back?

Praneeth Aravelli and Salem Safadi are developing the concept for the Conrad Challenge in Aerospace & Aviation.

## Evidence

The interactive model compares the initial stiffness of C01, C03 and P01 under assumed material properties. It covers the first 0.020 mm of compression. The remaining work includes measuring printed parts, comparing them with equal-mass foam and checking a proposed mechanical travel marker. The website presents simulations and practice records. It makes no claim of measured impact reduction or flight readiness.

## Development

Use Node.js 24 with npm. From the repository root run

```sh
npm ci
npm run build
npm test
npm run dev -- --port 4180
```

Open [the local preview](http://localhost:4180/DropGuard/). The preview serves the most recent build. Edit the source, rebuild and run the tests. Commit the source and the generated `docs/` directory together on `main`.

GitHub Pages publishes from the root of `gh-pages`. To release a new version, copy the contents of `docs/` (including `.nojekyll`) to the root of that branch, commit and push. Check the [Pages deployment](https://github.com/aeropraneethcodes/DropGuard/actions) before sharing the public link. A commit on `main` alone will not publish changes.

| Location | Contents |
| --- | --- |
| src/pages | Team, technology, research, Insight and the sample record |
| src/data.ts | Routes, descriptions, specimen information and references |
| src/ModelDialog.tsx and src/mesh.ts | Interactive STL viewer |
| public/lab | Standalone simulation, energy calculator and CSV analyzer |
| public | Fonts, licenses, team photographs, brand and model assets |
| docs | Static build on `main`, copied to the root of `gh-pages` for publication |

The site runs without an API or server-side database. The sample log stays in the browser on that origin. It is separate from the standalone Insight prototype. Use only fictional data in the demo.

## Credits

The research page lists engineering sources and AI assistance. The fonts and bundled libraries carry their respective license notices. The mockups illustrate a proposed mounting system. All print geometries shown here are bench specimens.


## Research lab development acknowledgment

Model and code developed with OpenAI ChatGPT.
