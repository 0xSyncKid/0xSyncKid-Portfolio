<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Commands
- Use npm: `package-lock.json` is the committed lockfile. README's yarn/pnpm/bun lines are template boilerplate and would create extra lockfiles.
- Scripts are only `dev`, `build`, `start`, `lint` — no test, typecheck, format, codegen, or CI config exists.
- Verify with `npm run lint` then `npm run build` (`next build` also type-checks). Focused: `npx eslint app/page.tsx`; typecheck only: `npx tsc --noEmit`.
- With `cacheComponents` on, prerender failures are common: `npx next build --debug-prerender` gives server source maps and keeps checking other routes.
- `next dev` owns the marker block above and, because `experimental.agentFeedback: true`, may also inject a `nextjs-agent-feedback` block. Leave both alone; next dev rewrites them and preserves everything outside them.

## Structure
- One App Router page: `app/page.tsx` composes the sections; `app/layout.tsx` is the global shell (fonts, Navbar, CustomCursor, CustomScrollbar, theme lock).
- Two component roots: app code lives in `app/components/{home,layout,ui,icons}` and is imported relatively from `app/`; root `components/ui/` is shadcn-generated only (`input.tsx` today). `components.json` aliases point at the root dirs, so `@/components/ui/button` does not exist — `Button` is at `app/components/ui/button.tsx`.
- `@/*` maps to the repo root. `lib/utils.ts` intentionally just re-exports `cn` from the `cn` package; don't replace it with clsx/tailwind-merge boilerplate.
- Add primitives with the shadcn v4 CLI (`npx shadcn add ...`); style is `base-nova` with Base UI (`@base-ui/react`) and lucide, writing to root `components/ui/` and `app/globals.css`.

## Toolchain & runtime quirks
- Next 16.4.6 / React 19.3. `cacheComponents: true` + `partialPrefetching: true` are enabled: dynamic reads must be inside `<Suspense>` or `"use cache"` or the route won't prerender. Check `node_modules/next/dist/docs/` before touching data fetching/caching — the managed block above is not boilerplate.
- Turbopack is the bundler; Tailwind v4 is wired via `turbopack.rules` / `@tailwindcss/turbopack` in `next.config.ts`. There is no `tailwind.config.*` or PostCSS config; theme tokens and custom keyframes live in `app/globals.css`.
- Light only: an inline script in `app/layout.tsx` clears stored theme and the `dark` class on every load. Dark CSS in `globals.css` is inert unless that script is removed.
- Native cursor is hidden globally (`cursor: none !important` in CSS plus an injected style); `CustomCursor` renders the replacement and reads `data-cursor-text` / `data-cursor-id`. Set those attributes on new interactive elements.
- `app/components/home/contact.tsx` is a client-only mock (800ms timeout, no fetch/API route/env); "fix delivery" means building a backend, not debugging config.
- Art is in `public/site-material/{PNG,SVG}`, referenced as absolute `/site-material/...` URLs. `.next/`, `next-env.d.ts`, `*.tsbuildinfo`, and `.env*` are gitignored — don't commit or hand-recreate them.
