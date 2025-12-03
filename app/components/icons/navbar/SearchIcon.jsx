import React from "react";

export default function SearchIcon({
  width = 15,
  height = 15,
  color = "#F0F0F0",
  ...props
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 15 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M6.42593 12.3519C9.69873 12.3519 12.3519 9.69873 12.3519 6.42593C12.3519 3.15313 9.69873 0.5 6.42593 0.5C3.15313 0.5 0.5 3.15313 0.5 6.42593C0.5 9.69873 3.15313 12.3519 6.42593 12.3519Z"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.8332 13.8333L10.611 10.6111"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
