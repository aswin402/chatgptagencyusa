import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialPageHeader } from "@/components/layout/page-header";
import { BlogBrowser } from "@/components/blog/blog-browser";

export const metadata = buildMetadata({
  title: "Blog & Field Studies: ChatGPT SEO, GEO & OpenAI Engineering",
  description:
    "Empirical US field studies, technical llms.txt and OAI-SearchBot guides, ChatGPT Ads economics, and enterprise RAG architecture math.",
  path: "/blog",
  image: "/images/plate-hero-manilla.jpg",
  keywords: [
    "ChatGPT SEO blog",
    "Generative Engine Optimization guides",
    "llms.txt engineering guide",
    "OpenAI RAG architecture blog",
  ],
});

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />

      <EditorialPageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
        titleLines={["Field studies,", "not filler."]}
        standfirst="Technical GEO guides, prompt fan-out research, ChatGPT Ads math, and enterprise OpenAI security checklists written by our US practice leads."
        metaNote="Every article opens with a 3-bullet executive summary, named author credentials, and verified revision dates."
      />

      <section className="w-full bg-[var(--bg)] pb-24 md:pb-32">
        <div className="editorial-frame">
          <BlogBrowser />
        </div>
      </section>
    </>
  );
}
