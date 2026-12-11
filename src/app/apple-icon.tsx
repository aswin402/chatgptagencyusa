import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#F5E3C7",
          color: "#141413",
          fontSize: 78,
          fontWeight: 700,
          borderRadius: 36,
          borderBottom: "22px solid #D97757",
        }}
      >
        CA
      </div>
    ),
    { ...size }
  );
}
