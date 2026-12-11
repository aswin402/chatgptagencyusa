export interface MediaAsset {
  id: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export const mediaAssets = {
  heroFacade: {
    id: "plate-hero-manilla",
    src: "/images/plate-hero-manilla.jpg",
    alt: "Vintage scientific monograph illustration of a branching botanical-neural taxonomy tree with compass arcs, moth specimens, and a terracotta focal bloom on warm manilla paper",
    caption: "Plate I: Branching Context Hint taxonomy mapping commercial ChatGPT conversations.",
    width: 1344,
    height: 756,
  },
  heroStudioTable: {
    id: "plate-prompt-taxonomy",
    src: "/images/plate-prompt-taxonomy.jpg",
    alt: "Naturalist field-guide plate displaying six ink-etched geometric prisms, botanical seed studies, and branching semantic flow diagrams on warm ivory paper",
    caption: "Plate II: Semantic decomposition of multi-turn buyer constraints and ad groups.",
    width: 1152,
    height: 864,
  },
  heroAtrium: {
    id: "plate-private-enclave",
    src: "/images/plate-private-enclave.jpg",
    alt: "Copperplate scientific engraving of an armillary sphere framed by geometric drafting vault arcs and precision calipers on warm ivory paper",
    caption: "Plate III: Server-side OpenAI Conversions API (CAPI) and holdout measurement geometry.",
    width: 1152,
    height: 864,
  },
  heroStrategyRoom: {
    id: "plate-retrieval-corridor",
    src: "/images/plate-retrieval-corridor.jpg",
    alt: "Classical scientific archive library engraving with symmetrical drafting geometry and optical lenses converging on a central lectern folio on warm oat parchment",
    caption: "Plate IV: Bridging Sponsored Units on Free/Go tiers with organic GEO citations.",
    width: 1344,
    height: 756,
  },
  parallaxCorridor: {
    id: "plate-retrieval-corridor-wide",
    src: "/images/plate-retrieval-corridor.jpg",
    alt: "Classical scientific archive library engraving with symmetrical drafting geometry and optical lenses converging on a central lectern folio on warm oat parchment",
    caption: "From Sponsored Units below Free/Go answers to organic citations on Enterprise seats.",
    width: 1344,
    height: 756,
  },
  workSaasTower: {
    id: "plate-work-saas",
    src: "/images/plate-prompt-taxonomy.jpg",
    alt: "Scientific field-guide plate illustrating semantic Context Hint prisms and buyer decision branches for B2B software ads",
    caption: "B2B SaaS Context Hint clusters and HubSpot CAPI offline conversion sync.",
    width: 1152,
    height: 864,
  },
  workCommerceStill: {
    id: "plate-work-commerce",
    src: "/images/plate-hero-manilla.jpg",
    alt: "Scientific monograph plate of branching botanical discovery paths converging on a single terracotta bloom",
    caption: "Concentrated top-25 SKU ChatGPT Shopping product feeds and seasonal CPC scaling.",
    width: 1344,
    height: 756,
  },
  workEnterpriseBoardroom: {
    id: "plate-work-enclave",
    src: "/images/plate-private-enclave.jpg",
    alt: "Copperplate engraving of an enclosed armillary vault and precision measuring calipers representing server-side CAPI attribution",
    caption: "Server-side OpenAI Pixel, CAPI, and compliant paid + organic FinTech architecture.",
    width: 1152,
    height: 864,
  },
  partnerPortrait: {
    id: "partner-portrait",
    src: "/images/partner-portrait.jpg",
    alt: "Editorial studio portrait of Managing Partner Claire Callahan beside a sunlit window",
    caption: "Claire Callahan, Managing Partner: reviews every initial ChatGPT Ads audit personally.",
    width: 864,
    height: 1152,
  },
  ctaTower: {
    id: "plate-cta-enclave",
    src: "/images/plate-private-enclave.jpg",
    alt: "Copperplate scientific armillary vault diagram on warm ivory parchment",
    caption: "Verified holdout incrementality and server-side CAPI instrumentation.",
    width: 1152,
    height: 864,
  },
  ctaHallway: {
    id: "plate-cta-corridor",
    src: "/images/plate-retrieval-corridor.jpg",
    alt: "Observatory archive library engraving on warm oat paper",
    caption: "Austin and New York paid AI media buyers and attribution engineers.",
    width: 1344,
    height: 756,
  },
  blogDesk: {
    id: "plate-blog-monograph",
    src: "/images/plate-hero-manilla.jpg",
    alt: "Botanical-neural field study monograph plate on warm manilla paper",
    caption: "Empirical 2026 OpenAI Ads Manager benchmarks and field studies published weekly.",
    width: 1344,
    height: 756,
  },
} as const satisfies Record<string, MediaAsset>;

export type MediaAssetKey = keyof typeof mediaAssets;
