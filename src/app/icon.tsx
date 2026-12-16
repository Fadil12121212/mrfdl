import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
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
          backgroundColor: "#111113",
          color: "#FAFAFA",
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "0.06em",
          borderRadius: 7,
          fontFamily: "monospace",
        }}
      >
        MAF
      </div>
    ),
    { ...size }
  );
}
