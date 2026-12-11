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
    role: "Managing Partner & Principal GEO Architect",
    city: "Austin, TX",
    credentials: "12 years in enterprise technical search and information retrieval; former Principal Search Architect for two public B2B software companies.",
    bio: "Claire leads client discovery, prompt fan-out research methodology, and citation measurement. She reads every initial audit before a client call is booked.",
    specialties: ["Generative Engine Optimization", "Entity Graphs", "Prompt Fan-Out Analysis"],
    portrait: "partnerPortrait",
    linkedinUrl: "https://www.linkedin.com",
  },
  {
    id: "david-okonkwo",
    name: "David Okonkwo",
    role: "Head of OpenAI Systems & RAG Engineering",
    city: "New York, NY",
    credentials: "M.S. Computer Science; former Staff ML Systems Engineer building production retrieval pipelines for financial compliance and healthcare data.",
    bio: "David architects custom GPT integrations, hybrid vector-plus-BM25 retrieval pipelines, zero-data-retention controls, and evaluation harnesses that verify hallucination bounds before launch.",
    specialties: ["OpenAI API & Responses API", "Enterprise RAG", "Zero Data Retention"],
    portrait: "heroAtrium",
    linkedinUrl: "https://www.linkedin.com",
  },
  {
    id: "hannah-lindstrom",
    name: "Hannah Lindstrom",
    role: "Director of Conversational Acquisition & ChatGPT Ads",
    city: "New York, NY",
    credentials: "10 years managing $80M+ in US paid search and direct-response acquisition across SaaS and consumer brands.",
    bio: "Hannah builds conversational ad creative, mid-funnel landing architectures, and incrementality tests that separate genuine AI-assisted pipeline from recycled brand search.",
    specialties: ["ChatGPT Ads", "Incrementality Testing", "Conversion Architecture"],
    portrait: "heroStrategyRoom",
    linkedinUrl: "https://www.linkedin.com",
  },
  {
    id: "marcus-delgado",
    name: "Marcus Delgado",
    role: "Lead Search Infrastructure & Schema Engineer",
    city: "Austin, TX",
    credentials: "Former Lead Platform Engineer specializing in Next.js rendering pipelines, log-level bot telemetry, and structured knowledge graphs.",
    bio: "Marcus audits server logs for OAI-SearchBot and PerplexityBot crawl patterns, writes automated JSON-LD `@graph` pipelines, and builds our internal citation monitoring stack.",
    specialties: ["Bot Telemetry", "Schema.org JSON-LD", "llms.txt Architecture"],
    portrait: "heroFacade",
    linkedinUrl: "https://www.linkedin.com",
  },
];

export function getTeamMemberById(id: string): TeamMember {
  return teamMembers.find((member) => member.id === id) ?? teamMembers[0];
}
