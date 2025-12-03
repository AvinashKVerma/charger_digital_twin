import React from "react";

export default function PlusIcon({
  width = 40,
  height = 40,
  circleFill = "#87C445",
  plusFill = "#060A10",
  rotate = 0,
  className = "",
  style = {},
  ...props
}) {
  const strokeWidth = 2; // thickness of the plus
  const center = height / 2;
  const plusLength = width * 0.5; // length of the plus arms

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{
        transform: `rotate(${rotate}deg)`,
        transformOrigin: "center",
        ...style,
      }}
      {...props}
    >
      {/* Circle */}
      <circle cx={center} cy={center} r={center} fill={circleFill} />

      {/* Plus vertical */}
      <rect
        x={center - strokeWidth / 2}
        y={center - plusLength / 2}
        width={strokeWidth}
        height={plusLength}
        fill={plusFill}
      />
      {/* Plus horizontal */}
      <rect
        x={center - plusLength / 2}
        y={center - strokeWidth / 2}
        width={plusLength}
        height={strokeWidth}
        fill={plusFill}
      />
    </svg>
  );
}
