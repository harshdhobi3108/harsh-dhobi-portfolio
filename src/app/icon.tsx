import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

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
          borderRadius: "16px",
          background: "#09090d",
          border: "2px solid #8b5cf6",
          color: "#ffffff",
          fontSize: 29,
          fontWeight: 800,
          letterSpacing: "-3px",
        }}
      >
        HD<span style={{ color: "#a78bfa" }}>.</span>
      </div>
    ),
    size
  );
}