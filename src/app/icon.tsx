import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#161616",
          color: "#F2F2F2",
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: "-0.04em",
          borderBottom: "6px solid #8C141C",
        }}
      >
        CA
      </div>
    ),
    { ...size }
  );
}
