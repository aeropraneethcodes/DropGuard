# DropGuard

[Project website](https://dropguard-aerospace.nativepitch10.chatgpt.site/) · [Compression lab](https://dropguard-aerospace.nativepitch10.chatgpt.site/lab/) · [Sample inspection record](https://dropguard-aerospace.nativepitch10.chatgpt.site/insight/sample/?asset=DG-P01-DEMO01)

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

Open [the local preview](http://localhost:4180/DropGuard/). The preview serves the most recent build. To publish a change, edit the source, build and test, then commit the source and the generated docs directory together.

| Location | Contents |
| --- | --- |
| src/pages | Team, technology, research, Insight and the sample record |
| src/data.ts | Routes, descriptions, specimen information and references |
| src/ModelDialog.tsx and src/mesh.ts | Interactive STL viewer |
| public/lab | Standalone simulation, energy calculator and CSV analyzer |
| public | Fonts, licenses, team photographs, brand and model assets |
| docs | Built GitHub Pages site, served from the main branch |

The site runs without an API or server-side database. The sample log stays in the browser on that origin. It is separate from the standalone Insight prototype. Use only fictional data in the demo.

## Credits

The research page lists engineering sources and AI assistance. The fonts and bundled libraries carry their respective license notices. The mockups illustrate a proposed mounting system. All print geometries shown here are bench specimens.
