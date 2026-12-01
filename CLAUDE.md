# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Travis Hoki's resume/portfolio site at [travishoki.com](https://travishoki.com/): a
static React 19 + TypeScript SPA built with Vite. There is no backend, no API, and no
runtime data fetching. Every page renders from typed data files committed in `src/`.

Deployment is manual FTP: `yarn build`, then upload the contents of `dist/` to the site
root. Storybook deploys the same way from `storybook-static/` to `/storybook-static`.

## Commands

Node 22 is required (`.nvmrc`, `engines.node >=22`). Run `nvm use` first; the husky hooks
hardcode `$HOME/.nvm/versions/node/v22.13.0/bin` on `PATH`.

```bash
yarn start            # Vite dev server on port 3000
yarn build            # runs resume:sync, then vite build -> dist/
yarn test             # Jest (coverage is always on, see below)
yarn lint             # ESLint over src/**/*.{js,ts,tsx}
yarn lint:css         # Stylelint over src/**/*.scss
yarn ts-check         # tsc --noEmit
yarn storybook        # Storybook on port 6006
yarn deadcode-find    # ts-prune unused exports
```

Single test file or single test:

```bash
yarn jest src/helpers/years.test.ts
yarn jest -t 'has unique itemKeys'
```

`jest.config.ts` sets `collectCoverage: true` unconditionally, so every run writes
`jest-coverage/`. There is no way to skip it from the CLI short of `--coverage=false`.

`watchman: false` is deliberate: this machine's Homebrew watchman is broken (missing
icu4c dylib) and Jest 30 fails the whole run rather than falling back. Do not re-enable it.

## Architecture

**Routing.** `src/index.tsx` -> `AppRoutes.tsx` -> `App.tsx`. `AppRoutes` holds every
route and wraps all of them in one `<Suspense>`; each page is a `React.lazy` import that
maps the module's named export onto `default`. Paths come from `~const/Routes.const.ts`,
which exports `ROUTES` (plain paths, also used for links) and `ROUTE_PATTERNS` (the same
object with the parameterized variants for `PROJECT` and `PROJECTS` overridden). Routes
that need metadata are wrapped in the local `SeoRoute`, which pairs the element with an
entry in `PageSeo.data.ts` keyed by the `ROUTES` value.

**`itemKey` is the identity convention.** Collections of content use a string `itemKey`
as a stable id, and it doubles as the URL segment: `/project/:paramItemKey` resolves
against `PROJECTS_DATA`. `src/helpers/itemKeys.ts` exports `hasUniqueItemKeys` and
`hasNoEmptyItemKeys`, and data files get a test asserting both (see
`ProjectsPage.data.test.ts`, `AboutPage.data.test.ts`). Add that test when you add a
keyed data file, since a duplicate key silently breaks routing rather than failing a build.

**Derived data.** `ProjectsPage.data.ts` is the pattern to follow: a private `PROJECTS`
array typed as `ProjectInput` (`Omit<ProjectType, 'companySlug'>`), mapped at module scope
into the exported `PROJECTS_DATA` with the derived field filled in. Derive in the data
file, not in components.

**Styling.** Two layers that coexist:

- Global, from `App.tsx` importing `./styles/styles.scss`. Gives you the element and
  utility classes used directly in JSX: `section` background modifiers (`primary-one`
  through `primary-five`, `white`, `gray-one`..`gray-five`), width wrappers (`boxed-sm`,
  `boxed`, `boxed-lg`, `boxed-xl`), and the default centered 25px/30px `h2`/`h3` inside
  `section`.
- Per-component CSS Modules (`Thing.module.scss`), which start with `@use 'styles' as *;`
  to pull in `src/styles/_index.scss`. That forwards the output-free tokens and mixins
  only: colors, the `phone-sm-down` / `phone-down` / `tablet-up` media mixins, the
  `$z-index-*` scale, and placeholders. `src` is on the Sass load path via `vite.config.ts`.

Always take z-index values from `src/styles/z-index.scss` rather than writing a number.
Stylelint enforces `order/properties-alphabetical-order`, so declarations inside a block
are alphabetical.

**Path aliases.** `~animations`, `~components`, `~const`, `~helpers`, `~hooks`, `~images`,
`~svg`, `~types`, plus bare `src`. These are declared in three places that must stay in
sync: `vite.config.ts` (`resolve.alias`), `tsconfig.json` (`paths`), and
`jest.config.ts` (`moduleNameMapper`). Note that ESLint's `import/resolver.alias` map in
`eslint.config.js` is missing `~types` and `src`, and Jest's mapper is missing `~types`,
so a new `~types` import resolves at build and type-check time but can trip ESLint and
will not resolve in a Jest test. Add the alias to all four if you lean on it.

## Code conventions

These are enforced and will fail `yarn lint` or the pre-commit hook, and several are
unusual enough to trip you up:

- **Everything is sorted.** `sort-keys` is `error` globally. Also
  `sort-destructure-keys`, `typescript-sort-keys/interface`, `typescript-sort-keys/string-enum`,
  and `react/jsx-sort-props` with `reservedFirst: ['key']`, so `key` comes first on an
  element and every other prop is alphabetical after it.
- **`*.data.ts` sorts differently.** That glob turns `sort-keys` off and uses
  `perfectionist/sort-objects` with the group order `['name', 'title', 'itemKey', 'unknown']`.
  So `name`, then `title`, then `itemKey`, then everything else alphabetically. Content
  objects read lead-field-first; application code stays strictly alphabetical.
- **Named exports only** for components, helpers, and data. The only `export default`
  statements in `src/` are the `meta` objects Storybook requires in `*.stories.tsx`, and
  one in `types/styles.d.ts`. Page modules are consumed through the `React.lazy` +
  `.then(m => ({ default: m.X }))` shim because of this.
- **Props types go after the component**, declared as a `type` alias named
  `<Component>Props`, not an interface, not above the component. Every component in the
  repo follows this.
- **`no-magic-numbers`** is on, ignoring only `-1`, `0`, `1`, array indexes, and default
  values. Pull numbers into a named const or a SCSS variable. It is off in `*.stories.tsx`
  and `*.test.*`.
- **Tabs, single quotes, semicolons, trailing commas**, `arrow-parens: always`, max one
  blank line, and a blank line required before every `return`.
- **`import/order`** is enforced with `newlines-between: always` and alphabetization:
  `react` first, then external, then `~*/**` aliases, then relative, with `*.scss` last.
  Run `eslint --fix` rather than hand-sorting.

`yarn lint` currently reports **0 errors and 9 warnings** on a clean checkout: unused
`React` or `classNames` imports in a handful of files, and two `react/no-unknown-property`
hits on `onPointerDown`/`onPointerUp` in `ImageGallery.tsx` (false positives, the rule
predates pointer events). That is the baseline, so do not assume you introduced them.

`eslint.config.js` is flat config migrated through `FlatCompat` from the old `.eslintrc`,
left deliberately untranslated to avoid behavioral drift. It ignores itself, plus
`job-applications/`, `dist/`, and `storybook-static/`. There is no `.eslintignore`;
flat config does not read one.

## Testing

Jest with `ts-jest`. **`testEnvironment` is `node`**, not jsdom, so any test that renders
a component needs the docblock on line 1:

```ts
/** @jest-environment jsdom */
```

`TechCatalogueList.test.tsx`, `CareerOverview.test.tsx`, and `Tooltip.test.tsx` are the
existing examples. Most tests are pure-function tests of `src/helpers/` and
`*.helpers.ts`, plus the data-integrity tests described above. Tests import `expect` from
`expect` explicitly. `@testing-library/jest-dom` is wired up in `testing/setupTests.js`,
and asset imports are stubbed by `testing/fileMock.ts`.

`vitest.config.ts` is **only** for Storybook's a11y/interaction tests through
`@storybook/addon-vitest` with a real Chromium via Playwright. It is not a second unit
test runner, and `yarn test` does not touch it.

## Git hooks

- `pre-commit`: `lint-staged`. `eslint --cache --fix` on staged `js,ts,tsx`;
  `stylelint --fix` then `prettier --write` on staged `css,scss`.
- `pre-push`: the full `yarn test` suite. Pushing takes ~35s.

Note that lint-staged, not the editor, is what normalizes formatting on commit. The
`.claude/settings.json` `PostToolUse` Prettier hook only fires for the Write and Edit
tools, so edits made another way (a shell `sed`, for instance) rely on the commit hook.

## job-applications/

A self-contained Node project inside the repo that generates the ATS resume and cover
letters. It has its own `package.json` and `node_modules` (`npm install --prefix
job-applications/build` once per checkout), is excluded from ESLint, and nothing in `src/`
imports from it.

`build/resume.content.js` is the single source of truth; `build-docx.js` and
`build-html.js` consume it so the `.docx` and `.pdf` can never drift, and headless Chrome
prints the HTML to PDF. **Never edit a generated `.docx` or `.pdf`, and never edit an
existing dated output folder.** Edit the content file and rebuild into a new dated folder.

`yarn build` runs `resume:sync` first, which copies the newest plain-dated master resume
into `public/` under the stable undated names `travis-hoki-resume.{pdf,docx}` that
`ResumePage/DownloadSection/DownloadSection.const.ts` hardcodes.

See `job-applications/README.md` for the full workflow, including per-application
tailoring. It is thorough; read it before touching anything in there.

## Content writing

Site copy, resume content, and cover letters must not contain em dashes (U+2014). Recast
with a comma, colon, or parentheses, or use a spaced en dash for label separators. En
dashes in date ranges are the established style and are fine.

## Odds and ends

- `.env.development` and `.env.production` define `REACT_APP_SITE_URL`, a leftover from
  the Create React App era. Nothing reads it, and the `REACT_APP_` prefix would not be
  exposed by Vite anyway, which uses `VITE_`.
- `react.version` in the ESLint settings is pinned to `0.14.8`, which is wrong but
  harmless with the current rule set. Leave it unless a version-sensitive React rule
  starts misbehaving.
- Bootstrap 5 is a dependency but is loaded as CSS only from a CDN in `index.html`; none
  of its JavaScript is available, so there is no Bootstrap modal, popover, or tooltip to
  reach for. Use `~components/Tooltip/Tooltip` and `~components/ImageModal/` instead.
- `ImageModal` renders through a portal onto `document.body` on purpose, so an ancestor's
  `clip-path` or `transform` cannot clip it. Keep that if you touch it.
