import React from "react";

const DownArrowIcon = ({
  width = 41,
  height = 41,
  color = "#ADB7D2",
  className = "",
  ...props
}) => (
  <svg
    className={className}
    width={width}
    height={height}
    viewBox="0 0 41 41"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect
      x="0.0999756"
      y="0.100006"
      width="40"
      height="40"
      rx="4"
      fill="white"
      fillOpacity="0.04"
    />
    <rect
      x="0.0999756"
      y="0.100006"
      width="40"
      height="40"
      rx="4"
      stroke="url(#paint0_radial_46_88)"
      strokeWidth="0.2"
    />
    <mask
      id="mask0_46_88"
      style={{ maskType: "alpha" }}
      maskUnits="userSpaceOnUse"
      x="0"
      y="0"
      width="41"
      height="41"
    >
      <rect x="0.0999756" y="0.100006" width="40" height="40" fill={color} />
    </mask>
    <g mask="url(#mask0_46_88)">
      <path
        d="M20.255 31.8339L10.5043 22.0832L12.3216 20.2658L18.9615 26.9057V10.4418H21.5485V26.9057L28.1884 20.2658L30.0057 22.0832L20.255 31.8339Z"
        fill={color}
      />
    </g>
    <defs>
      <radialGradient
        id="paint0_radial_46_88"
        cx="0"
        cy="0"
        r="1"
        gradientTransform="matrix(39.0804 0.00101755 -39.7158 73.6992 0.541858 0.57874)"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0.0475679" stopColor="#060A10" stopOpacity="0" />
        <stop offset="0.484345" stopColor="#ADB7D2" />
        <stop offset="0.963029" stopColor="#060A10" stopOpacity="0" />
      </radialGradient>
    </defs>
  </svg>
);

export default DownArrowIcon;
