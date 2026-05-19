import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { article, breadcrumb } from "~/lib/seo/json-ld";

const SITE_URL = "https://example.supacode.dev";
const PAGE_URL = `${SITE_URL}/about`;

export default component$(() => {
  return (
    <article>
      <header>
        <p class="meta-tag">ABOUT · the starter</p>
        <h1 class="hero">What you're actually getting.</h1>
        <p class="lede">
          Qwik + Qwik City with the SupaCode SEO/AEO toolkit colocated. Same
          brand system, same Edison voice, same conservative supply-chain
          stance as the other SupaCode starters.
        </p>
      </header>

      <section>
        <h2>Five things to know</h2>
        <ol>
          <li><strong>Routing is file-based.</strong> Each folder under <code>src/routes/</code> with an <code>index.tsx</code> is a route.</li>
          <li><strong>DocumentHead is the SEO primitive.</strong> Export <code>head</code> from any route module.</li>
          <li><strong>Component\$ is the unit of work.</strong> Qwik serializes interactivity boundaries automatically.</li>
          <li><strong>The static adapter is wired.</strong> <code>npm run build.server</code> prerenders.</li>
          <li><strong>Edison's in the copy.</strong> Replace when you ship.</li>
        </ol>
      </section>

      <section>
        <p><a href="/">← Back to home</a></p>
      </section>
    </article>
  );
});

export const head: DocumentHead = {
  title: "About this starter — SupaCode Qwik",
  meta: [
    { name: "description", content: "Architectural decisions and the file map for the Qwik starter." },
    { property: "og:type", content: "article" },
    { property: "og:url", content: PAGE_URL },
  ],
  links: [{ rel: "canonical", href: PAGE_URL }],
  scripts: [
    {
      props: { type: "application/ld+json" },
      script: JSON.stringify(
        article({
          headline: "About the SupaCode Qwik starter",
          author: { name: "SupaCode" },
          datePublished: "2026-05-18",
          publisher: { name: "SupaCode", logo: `${SITE_URL}/favicon.svg` },
          url: PAGE_URL,
        }),
      ),
    },
    {
      props: { type: "application/ld+json" },
      script: JSON.stringify(
        breadcrumb([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "About", url: PAGE_URL },
        ]),
      ),
    },
  ],
};
