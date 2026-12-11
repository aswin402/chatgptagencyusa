import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#E6E6E4",
          color: "#161616",
          padding: 0,
        }}
      >
        {/* Top Masthead Bar matching the live site's 60-30-10 identity */}
        <div style={{ display: "flex", width: "100%", height: 76 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "0 36px",
              background: "#161616",
              color: "#E6E6E4",
              fontSize: 22,
              fontWeight: 600,
            }}
          >
            {siteConfig.shortName}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "0 36px",
              width: 340,
              background: "#8C141C",
              color: "#F2F2F2",
              fontSize: 20,
              fontWeight: 500,
            }}
          >
            chatgptagencyusa.com
          </div>
        </div>

        {/* Center 42%-Axis Editorial Display */}
        <div
          style={{
            display: "flex",
            padding: "48px 56px",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flex: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: 380,
              gap: 16,
            }}
          >
            <div style={{ fontSize: 24, lineHeight: 1.35, color: "#3D3D3B" }}>
              US ChatGPT SEO (GEO), Conversational Ads &amp; Zero-Data-Retention OpenAI Engineering.
            </div>
            <div style={{ fontSize: 20, color: "#8C141C", fontWeight: 600 }}>
              Austin, TX &middot; New York, NY
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: 650,
              fontSize: 96,
              lineHeight: 0.94,
              fontWeight: 600,
              letterSpacing: "-0.04em",
              color: "#161616",
            }}
          >
            <span>Be the brand</span>
            <span>ChatGPT cites.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            width: "100%",
            height: 22,
            background: "#161616",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
