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
    caption: "Plate I: Botanical-neural taxonomy of commercial prompt fan-outs.",
    width: 1344,
    height: 756,
  },
  heroStudioTable: {
    id: "plate-prompt-taxonomy",
    src: "/images/plate-prompt-taxonomy.jpg",
    alt: "Naturalist field-guide plate displaying six ink-etched geometric prisms, botanical seed studies, and branching semantic flow diagrams on warm ivory paper",
    caption: "Plate II: Semantic decomposition of multi-turn buyer queries.",
    width: 1152,
    height: 864,
  },
  heroAtrium: {
    id: "plate-private-enclave",
    src: "/images/plate-private-enclave.jpg",
    alt: "Copperplate scientific engraving of an armillary sphere framed by geometric drafting vault arcs and precision calipers on warm ivory paper",
    caption: "Plate III: Bounded zero-data-retention enclave architecture.",
    width: 1152,
    height: 864,
  },
  heroStrategyRoom: {
    id: "plate-retrieval-corridor",
    src: "/images/plate-retrieval-corridor.jpg",
    alt: "Classical scientific archive library engraving with symmetrical drafting geometry and optical lenses converging on a central lectern folio on warm oat parchment",
    caption: "Plate IV: Converging web indexes and entity graphs onto one cited source.",
    width: 1344,
    height: 756,
  },
  parallaxCorridor: {
    id: "plate-retrieval-corridor-wide",
    src: "/images/plate-retrieval-corridor.jpg",
    alt: "Classical scientific archive library engraving with symmetrical drafting geometry and optical lenses converging on a central lectern folio on warm oat parchment",
    caption: "From open-web OAI-SearchBot crawlability to private enterprise retrieval.",
    width: 1344,
    height: 756,
  },
  workSaasTower: {
    id: "plate-work-saas",
    src: "/images/plate-prompt-taxonomy.jpg",
    alt: "Scientific field-guide plate illustrating semantic taxonomy prisms and citation branches for B2B software discovery",
    caption: "B2B SaaS generative search citation and prompt taxonomy.",
    width: 1152,
    height: 864,
  },
  workCommerceStill: {
    id: "plate-work-commerce",
    src: "/images/plate-hero-manilla.jpg",
    alt: "Scientific monograph plate of branching botanical discovery paths converging on a single terracotta bloom",
    caption: "Conversational ChatGPT Ads and structured product-feed matching.",
    width: 1344,
    height: 756,
  },
  workEnterpriseBoardroom: {
    id: "plate-work-enclave",
    src: "/images/plate-private-enclave.jpg",
    alt: "Copperplate engraving of an enclosed armillary vault and precision measuring calipers representing private RAG governance",
    caption: "Zero-data-retention RAG architecture for regulated legal and financial teams.",
    width: 1152,
    height: 864,
  },
  partnerPortrait: {
    id: "partner-portrait",
    src: "/images/partner-portrait.jpg",
    alt: "Editorial studio portrait of Managing Partner Claire Callahan beside a sunlit window",
    caption: "Claire Callahan, Managing Partner: reviews every initial audit personally.",
    width: 864,
    height: 1152,
  },
  ctaTower: {
    id: "plate-cta-enclave",
    src: "/images/plate-private-enclave.jpg",
    alt: "Copperplate scientific armillary vault diagram on warm ivory parchment",
    caption: "Measured retrieval and telemetry infrastructure.",
    width: 1152,
    height: 864,
  },
  ctaHallway: {
    id: "plate-cta-corridor",
    src: "/images/plate-retrieval-corridor.jpg",
    alt: "Observatory archive library engraving on warm oat paper",
    caption: "Austin and New York search architects and OpenAI engineers.",
    width: 1344,
    height: 756,
  },
  blogDesk: {
    id: "plate-blog-monograph",
    src: "/images/plate-hero-manilla.jpg",
    alt: "Botanical-neural field study monograph plate on warm manilla paper",
    caption: "Empirical GEO and OpenAI engineering field studies published weekly.",
    width: 1344,
    height: 756,
  },
} as const satisfies Record<string, MediaAsset>;

export type MediaAssetKey = keyof typeof mediaAssets;
