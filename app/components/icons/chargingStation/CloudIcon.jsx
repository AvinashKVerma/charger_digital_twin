import React from "react";

const CloudIcon = ({
  width = 19,
  height = 19,
  stroke = "#F0F0F0",
  strokeWidth = 1.5,
  rotate = 0,
  className = "",
  ...props
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 19 19"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: `rotate(${rotate}deg)` }}
      {...props}
    >
      <path
        d="M5.54163 14.25C3.48468 14.25 1.8172 12.655 1.8172 10.6875C1.8172 8.71994 3.48468 7.12496 5.54163 7.12496C5.85589 5.72492 6.97618 4.58213 8.4805 4.12706C9.98481 3.67198 11.6446 3.97376 12.8347 4.91872C14.0247 5.86368 14.5642 7.30826 14.25 8.70829H15.0416C16.5719 8.70829 17.8125 9.94884 17.8125 11.4791C17.8125 13.0094 16.5719 14.25 15.0416 14.25H14.25"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.2917 11.0833L8.70833 14.25H11.0833L9.49999 17.4166"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default CloudIcon;
