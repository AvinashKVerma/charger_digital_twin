import React from "react";

const ComponentIcon = ({
  width = 13,
  height = 39,
  rectColor = "#212840",
  circleColor = "#555E7B",
  className,
  ...props
}) => (
  <svg
    width={width}
    height={height}
    className={className}
    viewBox="0 0 13 39"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect width="12.5724" height="38.5553" rx="1.75111" fill={rectColor} />
    <circle cx="6.1879" cy="8.75645" r="2.5557" fill={circleColor} />
    <circle cx="6.1879" cy="29.8998" r="2.5557" fill={circleColor} />
  </svg>
);

export default ComponentIcon;
