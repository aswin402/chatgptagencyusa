import { homepageContent } from "@/data/homepage";
import { buildMetadata, faqJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { HeroMasthead } from "@/components/home/hero-masthead";
import { WorkStripsSection } from "@/components/home/work-strips";
import {
  GsapComparisonShowcase,
  GsapProcessStaircase,
} from "@/components/home/gsap-sections";
import {
  GsapCapabilityMarquee,
  OpeningWindowScene,
} from "@/components/motion/primitives";
import {
  BlogEditorialPreview,
  EditorialCtaBand,
  IntroEditorial,
  LiveGraderSection,
  OpenFaqTable,
  ServicesEditorialIndex,
  StatsLedger,
  TwoFieldPricing,
} from "@/components/home/sections";

export const metadata = buildMetadata({
  title: homepageContent.seo.title,
  description: homepageContent.seo.description,
  path: "/",
  keywords: homepageContent.seo.keywords,
});

const marqueeCapabilities = [
  "ChatGPT Search GEO",
  "OAI-SearchBot Crawl Architecture",
  "Conversational ChatGPT Ads",
  "Zero Data Retention RAG",
  "Prompt Fan-Out Research",
  "OpenAI Business Agents",
  "JSON-LD Entity Graphs",
  "Dynamic llms.txt Pipelines",
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(homepageContent.faqs.items)} />
      <HeroMasthead />
      <GsapCapabilityMarquee items={marqueeCapabilities} />
      <IntroEditorial />
      <GsapComparisonShowcase />
      <LiveGraderSection />
      <OpeningWindowScene
        assetKey={homepageContent.parallaxScene.imageKey}
        heading={homepageContent.parallaxScene.heading}
        caption={homepageContent.parallaxScene.caption}
      />
      <WorkStripsSection />
      <ServicesEditorialIndex />
      <GsapProcessStaircase />
      <StatsLedger />
      <BlogEditorialPreview />
      <TwoFieldPricing />
      <OpenFaqTable />
      <EditorialCtaBand />
    </>
  );
}
