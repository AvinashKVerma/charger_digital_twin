// import React from "react";

// export default function ArrowIcon({
//   width = 20,
//   height = 20,
//   color = "#979797",
//   ...props
// }) {
//   return (
//     <svg
//       width={width}
//       height={height}
//       viewBox="0 0 20 20"
//       fill="none"
//       xmlns="http://www.w3.org/2000/svg"
//       {...props}
//     >
//       <mask
//         id="mask0_1_528"
//         style={{ maskType: "alpha" }}
//         maskUnits="userSpaceOnUse"
//         x="0"
//         y="0"
//         width="20"
//         height="20"
//       >
//         <rect width="20" height="20" fill="#D9D9D9" />
//       </mask>
//       <g mask="url(#mask0_1_528)">
//         <path
//           d="M10.7884 9.99662L6.95508 6.16328L7.8332 5.28516L12.5447 9.99662L7.8332 14.7081L6.95508 13.8299L10.7884 9.99662Z"
//           fill={color}
//         />
//       </g>
//     </svg>
//   );
// }

import React from "react";

export default function ArrowIcon({
  width = 20,
  height = 20,
  color = "#979797",
  rotate = 0, // ← NEW
  style = {},
  className = "",
  ...props
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ transform: `rotate(${rotate}deg)`, ...style }}
      {...props}
    >
      <mask
        id="mask0_1_528"
        style={{ maskType: "alpha" }}
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="20"
        height="20"
      >
        <rect width="20" height="20" fill="#D9D9D9" />
      </mask>
      <g mask="url(#mask0_1_528)">
        <path
          d="M10.7884 9.99662L6.95508 6.16328L7.8332 5.28516L12.5447 9.99662L7.8332 14.7081L6.95508 13.8299L10.7884 9.99662Z"
          fill={color}
        />
      </g>
    </svg>
  );
}
