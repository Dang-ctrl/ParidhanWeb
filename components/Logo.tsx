import React from "react";

export default function Logo({
  size = 24,
  className = "",
  style = {},
  idPrefix = "logo",
}: {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
  idPrefix?: string;
}) {
  return (
    <div
      className={className}
      style={{
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        ...style,
      }}
    >
      <img
        src="/frames/Plogo.png"
        alt="Paridhan Logo"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          display: "block",
        }}
      />
    </div>
  );
}
