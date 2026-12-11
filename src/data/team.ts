import type { MediaAssetKey } from "./media";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  city: string;
  credentials: string;
  bio: string;
  specialties: string[];
  portrait: MediaAssetKey;
  linkedinUrl: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: "claire-callahan",
    name: "Claire Callahan",
    role: "Managing Partner & Principal Paid AI Strategist",
    city: "Austin, TX",
    credentials: "12 years in US search acquisition and retrieval architecture; former VP of Growth & Search Architecture for two public B2B software companies.",
    bio: "Claire leads discovery audits, Context Hint taxonomy design, and Paid + Organic GEO strategy. She reviews every new domain and media brief personally before an intro call is booked.",
    specialties: ["Context Hint Strategy", "Paid + Organic GEO", "Auction Economics"],
    portrait: "partnerPortrait",
    linkedinUrl: "https://www.linkedin.com",
  },
  {
    id: "hannah-lindstrom",
    name: "Hannah Lindstrom",
    role: "Partner & Head of OpenAI Ads Media Buying",
    city: "New York, NY",
    credentials: "10 years managing $85M+ in US paid search, shopping feeds, and direct-response performance budgets across D2C Shopify and SaaS brands.",
    bio: "Hannah directs OpenAI Ads Manager bidding (CPM, Target CPC, Target CPA), 50/100-character native creative testing, top-25 SKU shopping feeds, and seasonal retail promo scaling.",
    specialties: ["OpenAI Ads Manager", "ChatGPT Shopping Feeds", "Native Ad Creative"],
    portrait: "heroStrategyRoom",
    linkedinUrl: "https://www.linkedin.com",
  },
  {
    id: "marcus-delgado",
    name: "Marcus Delgado",
    role: "Lead Tracking, CAPI & Product Feed Engineer",
    city: "Austin, TX",
    credentials: "Former Lead Platform Engineer specializing in server-side conversion pipelines, Shopify supplemental feeds, and OAI-SearchBot telemetry.",
    bio: "Marcus builds deduplicated OpenAI Pixel and server-side Conversions API (CAPI) pipelines, CRM offline conversion loops for HubSpot and Salesforce, and automated SKU feed rewriters.",
    specialties: ["OpenAI Pixel & CAPI", "CRM Offline Conversions", "Supplemental Feeds"],
    portrait: "heroFacade",
    linkedinUrl: "https://www.linkedin.com",
  },
  {
    id: "david-okonkwo",
    name: "David Okonkwo",
    role: "Head of Conversion Architecture & Incrementality",
    city: "New York, NY",
    credentials: "M.S. Computer Science; former Staff Growth Systems Engineer designing causal geo-holdout experiments and sub-second Next.js landing infrastructure.",
    bio: "David builds sub-second thread-matched comparison landing pages and designs 45-day matched-market holdout experiments that prove true incremental ROAS to CFOs.",
    specialties: ["Geo-Holdout Lift", "Sub-Second Landing Pages", "Attribution Modeling"],
    portrait: "heroAtrium",
    linkedinUrl: "https://www.linkedin.com",
  },
];

export function getTeamMemberById(id: string): TeamMember {
  return teamMembers.find((member) => member.id === id) ?? teamMembers[0];
}
