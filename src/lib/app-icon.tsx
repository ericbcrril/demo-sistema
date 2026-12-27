import { ImageResponse } from "next/og";

export function createAppIcon(size: number) {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        borderRadius: size * 0.2,
        background: "#4338ca",
        color: "white",
        fontSize: size * 0.56,
        fontWeight: 700,
      }}
    >
      B
    </div>,
    { width: size, height: size },
  );
}
