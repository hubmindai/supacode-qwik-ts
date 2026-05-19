# SupaCode Qwik TypeScript Starter

> SSR-first Qwik City scaffold with the full SupaCode SEO/AEO toolkit and Brand System v5.

Qwik is resumable rather than hydrating — the HTML is interactive immediately and JS for handlers loads on demand. Excellent for content-heavy SSR sites.

## Quick start
```bash
pnpm install
pnpm dev
```

Open http://localhost:5173.

## Deploy
```bash
pnpm build         # builds client + static SSR output
pnpm qwik add      # add an adapter for your host (cloudflare, vercel, node, etc.)
```

## File map
```
supacode-qwik-ts/
├── src/
│   ├── root.tsx                   # Provider + document head
│   ├── entry.ssr.tsx              # SSR entry
│   ├── entry.dev.tsx              # Dev entry
│   ├── entry.preview.tsx          # Preview server
│   ├── components/router-head/    # <head> renderer
│   ├── routes/
│   │   ├── layout.tsx             # App shell
│   │   ├── index.tsx              # Home — DocumentHead + WebSite/FAQ JSON-LD
│   │   └── about/index.tsx        # About — Article + Breadcrumb JSON-LD
│   ├── lib/seo/                   # JSON-LD, llms.txt, sitemap, robots builders
│   └── global.css                 # Brand v5 tokens
├── adapters/static/vite.config.ts # Static adapter
├── public/
└── vite.config.ts
```

## Five things to know
1. **DocumentHead is the SEO primitive.** Export `head` from each route.
2. **JSON-LD goes in `head.scripts`** with `type: "application/ld+json"`.
3. **`~/*` is the alias.** Tilde, not @, by Qwik convention.
4. **Static adapter is wired.** `pnpm build.server` prerenders the whole site.
5. **Edison's in the copy.** Replace when you ship.

MIT. — SupaCode · Let's build.
