import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { webSite, faqPage, breadcrumb } from "~/lib/seo/json-ld";

const SITE_URL = "https://example.supacode.dev";

export default component$(() => {
  return (
    <article>
      <header>
        <p class="meta-tag">SUPACODE QWIK · v0.1</p>
        <h1 class="hero">Resumable apps,<br />SEO-ready by default.</h1>
        <p class="lede">
          A working Qwik + Qwik City scaffold from SupaCode. Edit{" "}
          <code>src/routes/index.tsx</code> to change this page. Add a route by
          creating a folder with <code>index.tsx</code> under <code>src/routes/</code>.
        </p>
        <p class="quote">
          &ldquo;Aviation visibility check, sir. Pre-flight green across the board.&rdquo;
          <span class="quote-attr">— Edison, the SupaCode persona</span>
        </p>
      </header>

      <section>
        <h2>What's in this starter</h2>
        <ul class="dash">
          <li><strong>SSR-first.</strong> Qwik streams resumable HTML; client JS hydrates lazily.</li>
          <li><strong>Per-route SEO via DocumentHead.</strong> Title, meta, links, scripts all driven from the route export.</li>
          <li><strong>AEO toolkit.</strong> Eight JSON-LD generators in <code>src/lib/seo/json-ld.ts</code>.</li>
          <li><strong>Brand System v5.</strong> Cream surface, coral accent, Fraunces italic display, square corners.</li>
          <li><strong>Static adapter ready.</strong> <code>npm run build.server</code> outputs a fully static site.</li>
          <li><strong>Conservative supply chain.</strong> Pinned Qwik 1.9.x and the 7-day freshness convention.</li>
        </ul>
      </section>

      <section>
        <h2>First moves</h2>
        <ol>
          <li><code>pnpm install</code></li>
          <li><code>pnpm dev</code> — Qwik dev server</li>
          <li>Edit <code>src/routes/index.tsx</code></li>
          <li><code>pnpm build</code> then add an adapter: <code>pnpm qwik add</code></li>
        </ol>
      </section>
    </article>
  );
});

export const head: DocumentHead = {
  title: "SupaCode Qwik Starter — Resumable apps, SEO-ready",
  meta: [
    {
      name: "description",
      content: "A working Qwik + Qwik City scaffold from SupaCode. SSR-first, AEO toolkit baked in, Brand System v5.",
    },
    { property: "og:type", content: "website" },
    { property: "og:title", content: "SupaCode Qwik Starter" },
    { property: "og:description", content: "Resumable apps, SEO-ready by default." },
    { property: "og:url", content: `${SITE_URL}/` },
  ],
  links: [{ rel: "canonical", href: `${SITE_URL}/` }],
  scripts: [
    {
      props: { type: "application/ld+json" },
      script: JSON.stringify(
        webSite({
          name: "SupaCode Qwik Starter",
          url: `${SITE_URL}/`,
        }),
      ),
    },
    {
      props: { type: "application/ld+json" },
      script: JSON.stringify(breadcrumb([{ name: "Home", url: `${SITE_URL}/` }])),
    },
    {
      props: { type: "application/ld+json" },
      script: JSON.stringify(
        faqPage([
          {
            q: "What does this starter give me?",
            a: "Qwik 1.9 + Qwik City, SSR-first. Brand System v5 design tokens. SEO/AEO toolkit colocated. Edison voice in the demo copy.",
          },
          {
            q: "How does Qwik differ from Next.js?",
            a: "Qwik is resumable rather than hydrating. The HTML is interactive immediately; JS for handlers loads on demand. Excellent for content-heavy SSR sites with bursty interaction.",
          },
        ]),
      ),
    },
  ],
};
