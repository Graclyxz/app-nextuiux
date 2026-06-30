# Component Docs Site — app-nextuiux

**Date:** 2026-06-30
**Status:** Approved design, pending implementation plan
**Project:** `app-nextuiux` (Next.js 16.2.9 App Router, React 19, Tailwind v4, npm)
**Consumes:** `@nextui-ux/react` (installed via local tarball)

## Goal

Turn `app-nextuiux` into a living documentation + testbed site for `@nextui-ux/react`, in the style of popular component docs (shadcn/ui, Radix, MUI): a global header, a footer, a sidebar of components, a dashboard landing, and one route per component where each component gets live examples and a props table.

This first build delivers the **full shell + Button fully documented as the reference template + stub routes for the other 8 components**. The remaining components are filled in later by copying the Button mold.

## Core principle: dogfooding

The docs site styles itself with the **library's own semantic tokens** (`bg-background`, `text-foreground`, `border-border`, `bg-muted`, `text-muted-foreground`, `bg-primary`, ...). The chrome is themed by the same contract as the components, so the site is simultaneously the best visual test of the theming system. Switching the theme re-themes the entire site.

## Decisions

1. **Authoring model:** TSX pages with reusable doc primitives (not MDX, not single-scroll). Each example renders live AND shows its code.
2. **Routing:** explicit per-component folders (`app/docs/button/page.tsx`), not a dynamic `[slug]` route — type-safe, and each page can hold unique examples without a central JSX registry.
3. **Single source of nav:** `lib/nav.ts` feeds both the sidebar and the dashboard grid. Adding a component = one entry there + its folder.
4. **Theme switcher is built from the library's own `Button`** (dogfooding): three buttons, active = `intent="default"`, inactive = `intent="ghost"`.
5. **No unit tests** for the docs chrome (it is not the library). Verification = `tsc --noEmit` + dev smoke (HTTP 200 + rendered content).
6. **`next-themes`** added explicitly to the app's `package.json` (same version `^0.4.6` as the library → npm dedupes to one copy → shared theme context).

## Out of scope (YAGNI)

Search, syntax highlighting (CodeBlock is plain monospace for v1), MDX, docs versioning, `prefers-color-scheme` (theming is explicit via the switcher), automated code-string extraction (authors pass the code string alongside the live JSX).

## File structure

```
app/
  layout.tsx              # MODIFY: add <SiteHeader> + <SiteFooter> around children (ThemeProvider already wired)
  page.tsx                # REWRITE: dashboard (hero + component grid + install block)
  docs/
    layout.tsx            # CREATE: docs shell — [Sidebar | content] two-column
    button/page.tsx       # CREATE: Button reference template (full)
    badge/page.tsx        # CREATE: stub
    input/page.tsx        # CREATE: stub
    card/page.tsx         # CREATE: stub
    checkbox/page.tsx     # CREATE: stub
    switch/page.tsx       # CREATE: stub
    tooltip/page.tsx      # CREATE: stub
    dialog/page.tsx       # CREATE: stub
    tabs/page.tsx         # CREATE: stub
components/
  site/
    site-header.tsx       # server; logo, repo link, renders <ThemeSwitcher/>
    site-footer.tsx       # server; version + links
    sidebar.tsx           # client ('use client'); usePathname active highlight; reads lib/nav.ts
    theme-switcher.tsx    # client; next-themes useTheme + mount guard; 3 library Buttons
  docs/
    component-preview.tsx # client; Preview|Code tabs; props { code: string; children }
    code-block.tsx        # client; <pre> + copy button; props { code: string }
    props-table.tsx       # server; props { rows: PropRow[] }
    doc-page-header.tsx   # server; props { title: string; description: string } — shared page heading
lib/
  nav.ts                  # NavItem[] config
```

Imports use the `@/*` alias (e.g. `@/components/site/site-header`).

## Interfaces

### `lib/nav.ts`
```ts
export type NavItem = { slug: string; title: string; status: 'ready' | 'stub' }

export const components: NavItem[] = [
  { slug: 'button', title: 'Button', status: 'ready' },
  { slug: 'badge', title: 'Badge', status: 'stub' },
  { slug: 'input', title: 'Input', status: 'stub' },
  { slug: 'card', title: 'Card', status: 'stub' },
  { slug: 'checkbox', title: 'Checkbox', status: 'stub' },
  { slug: 'switch', title: 'Switch', status: 'stub' },
  { slug: 'tooltip', title: 'Tooltip', status: 'stub' },
  { slug: 'dialog', title: 'Dialog', status: 'stub' },
  { slug: 'tabs', title: 'Tabs', status: 'stub' },
]
```

### `<ComponentPreview>` (client)
```ts
{ code: string; children: React.ReactNode }
```
Bordered container using `border-border rounded-lg`. Two tabs (Preview | Code) with local state. Preview pane: live `children` centered on a `bg-muted/40` canvas with padding. Code pane: `<CodeBlock code={code} />`. Default tab: Preview.

### `<CodeBlock>` (client)
```ts
{ code: string }
```
`<pre>` with `bg-muted text-foreground` mono styling + a copy button (top-right) using `navigator.clipboard.writeText`; shows a transient "Copied" state. No syntax highlighting in v1.

### `<PropsTable>` (server)
```ts
type PropRow = { name: string; type: string; default?: string; description: string }
{ rows: PropRow[] }
```
Renders a `<table>` themed with `border-border`, `text-muted-foreground` headers, `font-mono` for `name`/`type`/`default`.

### `<ThemeSwitcher>` (client)
Uses `useTheme` from `next-themes`. Theme list: `classic-light` ("Claro"), `classic-dark` ("Oscuro"), `purple-night` ("Morado"). Mount guard (`useState(false)` + `useEffect`) before reading `theme` to avoid hydration mismatch. Renders three `Button`s from `@nextui-ux/react`: active theme → `intent="default" size="sm"`, others → `intent="ghost" size="sm"`, each calling `setTheme(id)`.

### `<Sidebar>` (client)
Reads `components` from `lib/nav.ts`. Two groups: "Getting Started" (Introduction → `/`) and "Components" (each item → `/docs/<slug>`). Active link (via `usePathname`) gets `bg-muted text-foreground`; others `text-muted-foreground hover:text-foreground`. `status: 'stub'` items render with a muted "Soon" tag but remain navigable.

## Layouts & pages

- **`app/layout.tsx`** (existing): keep `ThemeProvider`, the CSS imports, and `suppressHydrationWarning`. Add `<SiteHeader />` before and `<SiteFooter />` after `{children}` inside `<body>` (flex column, `min-h-full`). Header is `sticky top-0 z-40 border-b border-border bg-background`.
- **`app/page.tsx`** (dashboard): hero (h1 "@nextui-ux/react", tagline, two CTAs → `/docs/button` and repo), an install `<CodeBlock>`, and a responsive grid of cards (one per `NavItem`) linking to each component's docs. Moderate hero — not full-screen.
- **`app/docs/layout.tsx`**: a centered max-width container with a two-column grid `[sidebar 240px | content]`; renders `<Sidebar />` + `{children}`. Sidebar hidden below `md` (stacks).
- **`app/docs/button/page.tsx`** (template): `<DocPageHeader title="Button" description="Clickable action element with five intents, four sizes, and asChild composition." />`, an import `<CodeBlock>`, then `<ComponentPreview>` sections — **Intents** (all 5), **Sizes** (sm/md/lg), **As Child** (render as `<a>`), **Disabled** — each with live JSX + its code string, then `<PropsTable>` for `ButtonProps`.
- **stub pages**: `<DocPageHeader title="<Name>" description="Part of the @nextui-ux/react foundation set." />` + a muted "Documentation coming soon." note. Same shell so they're navigable.

### Button `PropsTable` rows
```
intent   | "default" | "secondary" | "outline" | "ghost" | "destructive"  | "default" | Visual emphasis / role.
size     | "sm" | "md" | "lg" | "icon"                                     | "md"      | Control height; icon is square.
asChild  | boolean                                                         | false     | Render styles onto the child element instead of a <button>.
...      | React.ButtonHTMLAttributes<HTMLButtonElement>                   | —         | All native button props (onClick, disabled, type, ...).
```

## Setup step

Add `next-themes` to the app:
```
npm i next-themes@^0.4.6
```
(Already hoisted from the library tarball at the same version; this makes it an explicit dependency rather than a phantom one.)

## Success criteria

- `npm run dev` serves `/` (dashboard), `/docs/button` (full), and the 8 stub routes, all HTTP 200.
- Header theme switcher changes `data-theme` on `<html>` and re-themes the whole site live across all three themes.
- Button page shows live, interactive examples with copy-able code and a props table.
- `npx tsc --noEmit` is clean.
- Adding a future component requires only: a `lib/nav.ts` entry (status flip) + a `app/docs/<slug>/page.tsx` following the Button mold.
```

## Pre-implementation note

Per the app's `AGENTS.md`, before writing routing/layout code, consult `node_modules/next/dist/docs/01-app/01-getting-started/03-layouts-and-pages.md` and heed any Next 16 deprecation notices.
