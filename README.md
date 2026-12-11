# astryx-integration-example

A small, complete [Astryx](https://www.npmjs.com/package/@astryxdesign/cli) integration you can copy.

An Astryx integration is **a normal npm package** with one extra file, `astryx.integration.mjs`, at its root. Install the package in an app and the Astryx CLI finds everything in it: no registration, no config, no allowlist. This repo is one such package, with one of each thing an integration can add:

| Kind | Name | Where it lives |
| --- | --- | --- |
| Component | `ExampleCallout` | `components/ExampleCallout.tsx` + `.doc.mjs` |
| Component example (showcase) | `example-callout-showcase` | `templates/example-callout-showcase.tsx` + `.doc.mjs` |
| Page template | `example-welcome` | `templates/example-welcome.tsx` + `.doc.mjs` |
| Theme | `example-sunrise` | `themes/example-sunrise/` |
| Docs | `example-integration`, plus a section added to the built-in `theme` doc | `docs/` |
| Logo | | `assets/logo.svg` |

Fork it, rename it, replace the examples with your own, and publish it to npm.

---

## Use it in an app

### 1. Install it

Install it like any other npm package, next to Astryx Core and the Astryx CLI:

```bash
npm install @astryxdesign/core @astryxdesign/cli astryx-integration-example
```

Before it is published to npm you can install it straight from git, or from a packed tarball:

```bash
# from GitHub
npm install github:josephfarina/astryx-integration-example

# from a tarball you made with `npm pack` in this repo
npm install ../astryx-integration-example-0.1.0.tgz
```

### 2. How the CLI finds it

There is nothing to set up. When you run `npx astryx` in the app, the CLI looks at the app's `package.json` dependencies and loads every installed package that has an `astryx.integration.mjs` file at its root. That file says which folders hold the components, templates, themes and docs:

```js
// astryx.integration.mjs
export default {
  components: './components',
  themes: './themes',
  templates: './templates',
  docs: './docs',
  logo: {light: './assets/logo.svg'},
};
```

Two conditions:

- The app must list the package as a dependency (`dependencies` or `devDependencies`). A package that is only in `node_modules` because something else depends on it is not loaded.
- Astryx CLI 0.6.1 or newer. Older CLIs load an integration only when the app's `astryx.config` lists it under `integrations`.

### 3. See what it adds

```bash
npx astryx discover --installed        # the package and everything in it
npx astryx component ExampleCallout    # import, props and examples
npx astryx search callout              # it ranks next to Core's components
npx astryx template --list             # includes example-welcome and example-callout-showcase
npx astryx theme list                  # includes example-sunrise
npx astryx docs example-integration    # the package's own doc
```

### 4. Use each part

**Component.** Import it from the path `npx astryx component` prints:

```tsx
import {ExampleCallout} from 'astryx-integration-example/components/ExampleCallout';

<ExampleCallout title="Tip" tone="info">Press / to search from anywhere.</ExampleCallout>;
```

**Template.** Copy the page into your app. The copy is yours to edit:

```bash
npx astryx template example-welcome src/app/welcome
```

**Theme.** Add it, then wrap the app once with the generated module:

```bash
npx astryx theme add example-sunrise --package astryx-integration-example
```

```tsx
import {Theme} from '@astryxdesign/core/theme';
import {themes, defaultThemeSlug} from './astryx-themes';

<Theme theme={themes[defaultThemeSlug]}>{children}</Theme>;
```

### 5. Next.js: compile the package

This package ships its components and templates as TypeScript source (`.tsx`), which is what the Astryx authoring guide recommends. Next.js does not compile code inside `node_modules` unless you ask, so add the package to `transpilePackages`:

```js
// next.config.mjs
export default {
  transpilePackages: ['astryx-integration-example'],
};
```

Without it, `next build` fails with `Unknown module type`. Other bundlers may need a similar setting.

---

## Make your own integration

### 1. Copy this repo

Fork it on GitHub, then clone your copy:

```bash
git clone https://github.com/<you>/<your-repo>.git
cd <your-repo>
npm install
```

### 2. Rename the package

Pick an npm name nobody has taken (check with `npm view <name>`). A scope you own, such as `@yourname/astryx-widgets`, is the safest.

The package name appears in more places than `package.json`, because docs and templates name the public import. Replace `astryx-integration-example` everywhere:

```bash
grep -rl astryx-integration-example --exclude-dir=node_modules . \
  | xargs sed -i.bak 's#astryx-integration-example#@yourname/astryx-widgets#g' && find . -name '*.bak' -delete
```

That covers `package.json`, `package-lock.json`, `components/ExampleCallout.doc.mjs` (`import`), both templates (they import `ExampleCallout`), both docs, and this README (fix its GitHub links by hand).

### 3. Replace the examples with your own

Delete what you do not need and add your own items with the CLI. It writes the source file, the `.doc.mjs`, the `package.json` export and the `astryx.integration.mjs` entry for you:

```bash
npx astryx integration add component AcmeCarousel
npx astryx integration add template acme-dashboard            # a page
npx astryx integration add template acme-stat-card --type block
npx astryx integration add theme ocean                         # or --from neutral to fork a theme
npx astryx integration add doc acme-getting-started
```

Then:

- **Component:** write the component in the `.tsx` file and describe it in the `.doc.mjs` beside it: what it is for, every prop, and a few examples. `npm run typecheck` fails if the doc's props drift from the TypeScript props. Add a small block template with `exampleFor: '<Component>'` and `isShowcase: true` so listings and docs have a preview (see `templates/example-callout-showcase.*`).
- **Template:** one self-contained file with a default export. The CLI copies only that file into the app, so it can import only Core, React and your package's public exports, never a sibling file.
- **Theme:** edit `themes/<slug>/<name>Theme.ts`, then build it with `npx astryx theme build themes/<slug>/<name>Theme.ts`. Commit the built `.js`, `.css` and `.d.ts` files: apps import those, not the source. To grow a palette from one color, see `themes/example-sunrise/palette.config.json` and `npx astryx theme palette generate`.
- **Docs:** write `{@command ...}` and `{@pm ...}` tokens instead of `npx astryx ...` or `npm install ...`, so each reader sees their own package manager. To add to a built-in topic, set `extends: '<topic>'` (see `docs/example-sunrise-theme.doc.mjs`).

The full guide ships with the CLI: `npx astryx docs authoring`. Every field of every file is in `npx astryx docs authoring/field-reference`.

### 4. Keep it green

```bash
npm run typecheck   # TypeScript + every integration check, strict
npm run verify      # packs the package the way npm will and installs it in a temporary app
```

`typecheck` runs `astryx integration check --strict`; the Astryx guide asks every integration to run it in CI. If you change a theme, rebuild it before you commit; `npx astryx theme build <file> --check` fails when the built files are stale.

### 5. Try it in a real app

```bash
npm pack --pack-destination ..
cd .. && mkdir try-it && cd try-it && npm init -y
npm install @astryxdesign/core @astryxdesign/cli ../<your-package>-0.1.0.tgz
npx astryx discover --installed
```

### 6. Publish

```bash
npm publish --dry-run --access public   # check the file list first
npm publish --access public
```

Bump `version` for every release. Apps that install your package get everything in it the next time they run `npx astryx`.

---

## Things the format requires

These are easy to miss. `npm run typecheck` and `npm run verify` catch most of them.

- **`"type": "module"`** in `package.json`. Built themes are ES modules; `npm init -y` on npm 11 writes `"commonjs"`.
- **Start with `"exports": {}`.** `integration add` writes each component's and template's public path into it, and `verify` checks every documented import resolves through it. Public paths must not end in `.ts` or `.tsx`.
- **`files` must list every root** (`components`, `templates`, `themes`, `docs`, `assets`) **and `astryx.integration.mjs`.** `verify` fails if one is missing.
- **Ship exactly one `astryx.integration.mjs`, at the package root,** as `.mjs` (not `.ts`).
- **Doc file names match the source file** beside them: `ExampleCallout.doc.mjs` next to `ExampleCallout.tsx`, and `name` equals the exported component.
- **Templates are one file.** No `./helper` or `./styles` imports; `use client` only when the file needs hooks, handlers or passes a component as a prop.
- **Buttons in templates need an action** (`href`, `onClick`, ...). `npx astryx doctor` in the app warns about buttons that do nothing.
- **Theme local imports stay inside the theme folder.** One that leaves it hides every theme in the package.
- **Commit built theme files** and rebuild after every theme change.
- **Peers:** `@astryxdesign/core` (and `react`) as peers with a range, not an exact version. Declare `@astryxdesign/cli` as an *optional* peer at the oldest CLI that reads every feature you use. Here that is `>=0.7.4`, because the docs use `{@command}` tokens (template `keywords` alone need `>=0.6.6`, themes `>=0.6.4`). `verify` tells you when the range is too low.
- **Components compose Core** instead of using a CSS-in-JS compiler, so they work in any app without extra build setup and follow the app's theme.
- **TypeScript source needs compiling in Next.js** (`transpilePackages`, above). If you would rather not ask that of apps, compile your components to `.js` and point `exports` and the doc `import` at the compiled files.

---

## Getting found

There is no registry to sign up for and no listing to request. Publish to npm and anyone can install your package; the CLI loads it from the app's dependencies, as above.

- **Once installed,** your components, templates, themes and docs show up in `discover --installed`, `search`, `component`, `template`, `theme list` and `docs`, right next to Astryx's own.
- **Before it is installed,** `npx astryx discover --available` (what an app *could* add) lists the official Astryx packages, plus any catalog the app or an installed integration adds as a `discover` source (see `npx astryx docs authoring/field-reference discover-source`). Other npm packages do not appear there on their own.
- **On npm,** add the `astryx` and `astryx-integration` keywords to `package.json` so people searching npm find it.
- **Add a `logo` and a showcase block.** They are what any listing of your package shows.

---

## License

MIT
