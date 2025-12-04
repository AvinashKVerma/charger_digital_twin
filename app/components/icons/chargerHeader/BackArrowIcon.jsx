import React from "react";

const BackArrowIcon = ({
  width = 27,
  height = 27,
  color = "#F0F0F0",
  rotate = 0,
  className = "",
  ...props
}) => (
  <svg
    width={width}
    height={height}
    className={className}
    style={{ transform: `rotate(${rotate}deg)` }}
    viewBox="0 0 27 27"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <mask
      id="mask0_1_511"
      style={{ maskType: "alpha" }}
      maskUnits="userSpaceOnUse"
      x="0"
      y="0"
      width="27"
      height="27"
    >
      <rect width="26.0693" height="26.0693" fill="#D9D9D9" />
    </mask>
    <g mask="url(#mask0_1_511)">
      <path
        d="M9.77611 19.5522L3.25877 13.0349L9.77611 6.51755L11.2968 8.03826L7.38642 11.9487H22.8108V14.1211H7.38642L11.2968 18.0315L9.77611 19.5522Z"
        fill={color}
      />
    </g>
  </svg>
);

export default BackArrowIcon;
