import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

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
          borderRadius: "38px",
          background: "#09090d",
          border: "4px solid #8b5cf6",
          color: "#ffffff",
          fontSize: 82,
          fontWeight: 800,
          letterSpacing: "-8px",
        }}
      >
        HD<span style={{ color: "#a78bfa" }}>.</span>
      </div>
    ),
    size
  );
}