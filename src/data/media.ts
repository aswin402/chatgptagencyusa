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
    id: "ai-hero-lab",
    src: "/images/ai-hero-lab.jpg",
    alt: "Minimalist US AI engineering studio with matte-black display wall rendering geometric neural retrieval graphs and oxblood-crimson citation nodes",
    caption: "Neural retrieval architecture and prompt fan-out mapping.",
    width: 1344,
    height: 756,
  },
  heroStudioTable: {
    id: "ai-prompt-desk",
    src: "/images/ai-prompt-desk.jpg",
    alt: "Overhead travertine desk view of geometric AI flow schematics, custom matte-black GPU heat-spreader block, workstation edge, and oxblood technical binder",
    caption: "Prompt fan-out schematics and system evaluation notebooks.",
    width: 1152,
    height: 864,
  },
  heroAtrium: {
    id: "ai-server-rack",
    src: "/images/ai-server-rack.jpg",
    alt: "Close-up of enterprise matte-black anodized GPU compute server blades with machined cooling fins and a deep oxblood-crimson optical status fiber",
    caption: "Private GPU inference and zero-data-retention compute nodes.",
    width: 1152,
    height: 864,
  },
  heroStrategyRoom: {
    id: "ai-strategy-wall",
    src: "/images/ai-strategy-wall.jpg",
    alt: "US AI research room overlooking city skyline with dark stone table, matte workstations, and wall screen showing semantic vector clusters",
    caption: "Onshore GEO and OpenAI architecture reviews in Austin and New York.",
    width: 1344,
    height: 756,
  },
  parallaxCorridor: {
    id: "ai-parallax-hall",
    src: "/images/ai-parallax-hall.jpg",
    alt: "Symmetrical perspective of a private AI data center hall with towering matte-black compute monoliths, concrete daylight shafts, and crimson optical conduits",
    caption: "From open web crawlability to zero-data-retention private enterprise retrieval.",
    width: 1344,
    height: 756,
  },
  workSaasTower: {
    id: "ai-saas-workstation",
    src: "/images/ai-saas-workstation.jpg",
    alt: "Senior AI engineer workstation with dual dark monitors displaying vector embedding constellations and semantic retrieval curves",
    caption: "B2B SaaS generative search citation and embedding telemetry.",
    width: 1152,
    height: 864,
  },
  workCommerceStill: {
    id: "ai-commerce-prism",
    src: "/images/ai-commerce-prism.jpg",
    alt: "Optical glass prisms refracting precision light across matte ceramic vessels and dark aluminum blocks on stone plinth",
    caption: "Conversational ChatGPT Ads and structured product-feed intent matching.",
    width: 1152,
    height: 864,
  },
  workEnterpriseBoardroom: {
    id: "ai-enterprise-vault",
    src: "/images/ai-enterprise-vault.jpg",
    alt: "Executive AI security enclave with walnut and limestone table overlooking private matte-black enterprise server racks behind smoked glass",
    caption: "Zero-data-retention RAG deployment for regulated legal and financial teams.",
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
    id: "ai-fiber-optics",
    src: "/images/ai-fiber-optics.jpg",
    alt: "Macro architectural photograph of matte-black armored data conduits and translucent glass optical fibers carrying a subtle crimson light pulse",
    caption: "High-throughput retrieval and telemetry infrastructure.",
    width: 1152,
    height: 864,
  },
  ctaHallway: {
    id: "ai-engineers-collab",
    src: "/images/ai-engineers-collab.jpg",
    alt: "Two US AI engineers collaborating at a minimalist concrete and oak studio bench with calibrated vector-search displays",
    caption: "Austin and New York senior engineers shipping production PRs.",
    width: 1152,
    height: 864,
  },
  blogDesk: {
    id: "ai-silicon-wafer",
    src: "/images/ai-silicon-wafer.jpg",
    alt: "Macro editorial photograph of a silicon AI accelerator wafer, dark anodized aluminum heatsink fins, and drafting calipers on slate desk",
    caption: "Empirical GEO and OpenAI engineering field studies published weekly.",
    width: 1344,
    height: 756,
  },
} as const satisfies Record<string, MediaAsset>;

export type MediaAssetKey = keyof typeof mediaAssets;
