# stetig

Lern-App für Mathe 2: jeden Tag eine kurze Runde. Aktuell reine UI mit Dummy-Daten, ohne Backend.
Ein Reload setzt den Stand zurück.

## Aufbau

| Ordner | Inhalt |
| --- | --- |
| `src/components/base` | Bausteine ohne Fachbezug (Button, Input, Sheet, …) |
| `src/components/math` | KaTeX: `MathFormula` für Formeln, `MathText` für Text mit `$…$` |
| `src/components/*` | Komponenten je Bereich, nur Props und Events, kein Store-Zugriff |
| `src/views` | Bildschirme, verbinden Stores und Komponenten |
| `src/stores` | Dummy-Zustand für Profil und laufende Runde |
| `src/data` | Dummy-Aufgaben, Themen, Formelkarten |

Konventionen: Options API, Tailwind CSS, Tests in `__tests__` neben dem Code. Die Farbe eines Themas
kommt über `.topic-blue` usw. und wird mit `bg-topic` / `text-topic` verwendet.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
npm run test:unit
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```
