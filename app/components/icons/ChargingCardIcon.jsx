import React from "react";

const ChargingCardIcon = ({
  width = 44,
  height = 49,
  strokeColor = "#1B1F27",
  className = "",
  ...props
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 44 49"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <rect
        x="0.5"
        y="0.5"
        width="43"
        height="48"
        rx="4.5"
        stroke="url(#paint0_linear_1_795)"
      />
      <path
        d="M31.5996 34.1815H11.8035C8.59809 34.1815 5.99963 36.5075 5.99963 39.3769C5.99963 42.2462 8.59809 44.5723 11.8035 44.5723H31.5996C34.8049 44.5723 37.4034 42.2462 37.4034 39.3769C37.4034 36.5075 34.8049 34.1815 31.5996 34.1815Z"
        fill="#F9FAFA"
        stroke={strokeColor}
        strokeWidth="1.05189"
      />
      <path
        d="M14.5959 9.00043C13.8603 9.00043 13.1812 9.30224 12.653 9.81154C11.0119 11.4904 7.84294 15.4327 8.18247 20.8087C8.5786 27.3731 14.0677 33.8808 21.5187 34.0129C29.2148 34.1449 34.8548 27.4108 35.3076 20.771C35.666 15.5082 32.6667 11.5658 31.0822 9.84927C30.5729 9.30224 29.8561 8.98157 29.1016 8.98157H14.5959V9.00043Z"
        fill="#F9FAFA"
        stroke={strokeColor}
        strokeWidth="1.05189"
      />

      {/* Wheels */}
      <circle cx="32" cy="39.54" r="2.54" fill={strokeColor} />
      <circle cx="11.22" cy="39.54" r="2.54" fill={strokeColor} />

      {/* Face circles */}
      <circle cx="18.20" cy="15.90" r="1.23" fill={strokeColor} />
      <circle cx="25.91" cy="15.90" r="1.23" fill={strokeColor} />

      <circle cx="18.20" cy="27.09" r="1.23" fill={strokeColor} />
      <circle cx="25.86" cy="27.09" r="1.23" fill={strokeColor} />

      <circle cx="14.22" cy="21.11" r="1.23" fill={strokeColor} />
      <circle cx="22.03" cy="21.11" r="1.23" fill={strokeColor} />
      <circle cx="29.29" cy="21.11" r="1.23" fill={strokeColor} />

      <defs>
        <linearGradient
          id="paint0_linear_1_795"
          x1="22"
          y1="0"
          x2="22"
          y2="49"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#F9FAFA" />
          <stop offset="1" stopColor="#939494" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default ChargingCardIcon;
