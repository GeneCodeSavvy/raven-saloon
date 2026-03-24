# AGENTS.md — Kshetra Codebase Guidelines

This file documents conventions and commands for agentic coding agents operating in this repository.

---

## Project Overview

**Stack:** React 19 + TypeScript 5.9 + Vite 8 + Tailwind CSS v4  
**Entry point:** `src/main.tsx`  
**Root component:** `src/App.tsx`  
**Styling:** Tailwind CSS v4 (via `@tailwindcss/vite`) + plain CSS files co-located with components (`App.css`, `src/index.css`)  
**Design tokens:** `design_system.json` (Raven Beauty Ritual design system — see below)  
**Data:** `src/data.json` for static data used by components  

---

## Commands

### Development

```bash
npm run dev        # Start Vite dev server with HMR
npm run preview    # Preview the production build locally
```

### Build

```bash
npm run build      # Type-check (tsc -b) then Vite production build
```

The build output goes to `dist/`. The type-check runs first; a type error will abort the build.

### Lint

```bash
npm run lint       # Run ESLint across all .ts/.tsx files
```

ESLint uses the flat config format (`eslint.config.js`). Rules in scope:
- `@eslint/js` recommended
- `typescript-eslint` recommended
- `eslint-plugin-react-hooks` recommended
- `eslint-plugin-react-refresh` (Vite mode)

### Testing

There is **no test runner configured** in this project (no Vitest, Jest, or similar).  
Before adding tests, install and configure a runner (Vitest is the recommended choice for Vite projects):

```bash
npm install -D vitest @testing-library/react @testing-library/user-event jsdom
```

Then add to `vite.config.ts`:
```ts
test: { environment: 'jsdom' }
```

Run a single test file once configured:
```bash
npx vitest run src/components/MyComponent.test.tsx
```

---

## TypeScript Configuration

Relevant flags from `tsconfig.app.json`:

| Flag | Value | Effect |
|---|---|---|
| `strict` | `true` | Full strict mode |
| `noUnusedLocals` | `true` | Error on unused local variables |
| `noUnusedParameters` | `true` | Error on unused function parameters |
| `noFallthroughCasesInSwitch` | `true` | No implicit switch fallthrough |
| `verbatimModuleSyntax` | `true` | Use `import type` for type-only imports |
| `erasableSyntaxOnly` | `true` | No TS-only runtime syntax (enums, namespaces) |
| `target` | `ES2023` | Modern JS output |

**Consequence:** Always use `import type { Foo }` for type-only imports. Never use TypeScript `enum`; use `as const` objects instead.

---

## Code Style Guidelines

### File & Component Naming

- React component files: **PascalCase** — `DesignSystemCard.tsx`
- Utility/helper files: **camelCase** — `formatColor.ts`
- CSS module files: match the component — `DesignSystemCard.css`
- Test files: `ComponentName.test.tsx` or `util.test.ts`

### Imports Order (enforce manually; no auto-sort plugin active)

1. React and React ecosystem (`react`, `react-dom`)
2. Third-party libraries
3. Internal absolute paths (if path aliases are added)
4. Relative imports (`./`, `../`)
5. CSS/asset imports last

```ts
import { useState } from 'react'
import type { FC } from 'react'

import './Component.css'
import logoSrc from './assets/logo.svg'
```

### TypeScript

- Prefer `interface` for object shapes that may be extended; `type` for unions, intersections, and primitives.
- Never use `any`. Use `unknown` and narrow explicitly.
- Prefer explicit return types on exported functions and components.
- Use `as const` for fixed value sets instead of `enum`.
- Non-null assertion (`!`) is acceptable only on `document.getElementById` in `main.tsx`; avoid elsewhere.

```ts
// Good
const STATUS = { active: 'active', idle: 'idle' } as const
type Status = typeof STATUS[keyof typeof STATUS]

// Bad
enum Status { Active, Idle }
```

### React Components

- Use function components exclusively; no class components.
- Declare prop types inline with `interface` above the component.
- Export the component as a default export at the bottom of the file.
- Keep one component per file unless subcomponents are small and only used locally.

```tsx
interface CardProps {
  title: string
  description?: string
}

function Card({ title, description }: CardProps) {
  return (
    <div className="card">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

export default Card
```

### Hooks

- Custom hooks go in `src/hooks/` and are prefixed with `use`.
- Follow Rules of Hooks strictly — `eslint-plugin-react-hooks` is enforced.
- Prefer derived state over `useEffect` + `useState` chains where possible.

### CSS & Tailwind

- Global variables and resets live in `src/index.css` using `:root` custom properties.
- `src/index.css` starts with `@import "tailwindcss"` and an `@theme` block that registers all design tokens as Tailwind theme variables — **do not remove either**.
- Component-scoped styles use a co-located `.css` file (plain CSS, not CSS Modules currently).
- Standalone CSS files that use `@apply` must start with `@reference "tailwindcss"` (required by Tailwind v4 for files that don't directly import Tailwind).
- CSS custom properties follow kebab-case: `--brand-primary`, `--text-secondary`.
- Prefer Tailwind utility classes in JSX over writing new CSS rules. Fall back to plain CSS only for values that must be dynamic at runtime (e.g., colors from JS data).
- Avoid inline styles except for truly dynamic values (e.g., colors from data).
- Responsive breakpoints use `max-width: 1024px` as the primary mobile breakpoint — available as the `mobile:` Tailwind variant (see `index.css` `@theme`).

#### Available Tailwind utility classes (mapped from design tokens)

| Category | Example classes |
|---|---|
| Background | `bg-brand-primary`, `bg-brand-primary-dark`, `bg-brand-accent`, `bg-brand-soft`, `bg-bg`, `bg-surface`, `bg-panel`, `bg-muted` |
| Text color | `text-text`, `text-muted-text`, `text-placeholder`, `text-brand-primary`, `text-brand-accent`, `text-brand-soft` |
| Border color | `border-border`, `border-brand-primary`, `border-muted` |
| Status colors | `bg-success`, `bg-warning`, `bg-danger`, `bg-info` / `text-success`, `text-warning`, `text-danger`, `text-info` |
| Font family | `font-heading` (Playfair Display), `font-body` (Source Sans 3), `font-mono` (JetBrains Mono) |
| Font size | `text-h1` (48px), `text-h2` (32px), `text-h3` (22px), `text-body` (16px), `text-small` (13px), `text-caption` (12px) |
| Responsive | `mobile:` variant prefix — maps to `max-width: 1024px` |

### Error Handling

- Use `try/catch` around all async operations; never swallow errors silently.
- Surface errors to the user via state rather than console-only logging.
- For expected/typed errors, define an error type rather than catching `unknown` blindly.

```ts
try {
  const data = await fetchSomething()
  setData(data)
} catch (err) {
  const message = err instanceof Error ? err.message : 'Unknown error'
  setError(message)
}
```

### Formatting

No Prettier is configured. Follow these rules manually:
- 2-space indentation
- Single quotes for strings in JS/TS; double quotes acceptable in JSX attributes
- No trailing commas in function parameters; trailing commas in multi-line arrays/objects
- Semicolons: **none** (the existing codebase omits them — match this style)
- Max line length: ~100 characters (soft limit)

---

## Design System (`design_system.json`)

The `design_system.json` at the project root defines the **Raven Beauty Ritual** design language. When building or styling components:

- **Primary color:** `#7B2540` (Raven Berry 500) — use for CTAs, links, key accents
- **Accent:** `#C9A76C` (Moonlit Gold) — hover states, decorative dividers
- **Soft accent:** `#F2D6DA` (Rose Blush) — badges, card backgrounds
- **Background:** `#0F0F10` / Surface: `#141213` — very dark, high-contrast base
- **Text:** `#EFEFF0` (primary), `#BFBFC1` (secondary)
- **Heading font:** `'Playfair Display', Georgia, serif` — H1–H3
- **Body font:** `'Source Sans 3', system-ui, sans-serif` — UI copy
- **Monospace:** `'JetBrains Mono', ui-monospace, monospace` — code only

Implement tokens as CSS custom properties matching `tokens.colorTokens` and `tokens.typographyTokens`. Load Google Fonts (`Playfair Display`, `Source Sans 3`, `JetBrains Mono`) via `<link>` in `index.html`.

---

## Repository Structure

```
kshetra/
├── public/             # Static assets served as-is
├── src/
│   ├── assets/         # Images, SVGs imported by components
│   ├── App.tsx         # Root component
│   ├── App.css         # Root component styles
│   ├── main.tsx        # React DOM entry point
│   ├── index.css       # Global styles and CSS variables
│   └── data.json       # Static data used by the app
├── design_system.json  # Design token source of truth
├── eslint.config.js    # ESLint flat config
├── vite.config.ts      # Vite configuration
├── tsconfig.app.json   # TS config for src/
├── tsconfig.node.json  # TS config for vite.config.ts
└── index.html          # HTML shell
```
