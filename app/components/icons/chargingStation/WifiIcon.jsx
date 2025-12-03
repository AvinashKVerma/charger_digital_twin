import React from "react";

/**
 * @typedef {"success" | "danger" | "warning"} VariantType
 */

/**
 * @param {Object} props
 * @param {boolean} [props.active]
 * @param {VariantType} [props.variant]
 * @param {number} [props.width]
 * @param {number} [props.height]
 * @param {string} [props.className]
 * @param {Object} [props.style]
 */
export default function SuccessIcon({
  active = false,
  variant = "",
  width = 52,
  height = 48,
  className = "",
  style: userStyle = {},
  ...props
}) {
  const variants = {
    success: {
      bg: "radial-gradient(879.41% 98.61% at 49.12% 1.33%, rgba(62, 255, 77, 0) 0%, #1ABB22 100%)",
      border: "0.5px solid #18871E",
      color: "#60DD68",
    },
    danger: {
      bg: "radial-gradient(865.93% 97.1% at 49.18% 2.85%, rgba(231, 71, 57, 0) 0%, #E74739 100%)",
      border: "0.5px solid #E74739",
      color: "#EE7E74",
    },
    warning: {
      bg: "radial-gradient(865.93% 97.1% at 49.18% 2.85%, rgba(255, 201, 50, 0) 0%, #FFC933 100%)",
      border: "0.5px solid #FFC933",
      color: "#FFD96E",
    },
  };

  const fallback = {
    bg: "#0B0E18",
    color: "#3E4D6A",
    border: "0.5px solid #3E4D6A",
  };

  const current = variants[variant] || fallback;

  const containerStyle = active
    ? { background: current.bg, border: current.border }
    : fallback;

  const color = active ? current.color : fallback.color;

  return (
    <div
      className={className}
      style={{
        width,
        height,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 6,
        ...containerStyle,
        ...userStyle,
      }}
      {...props}
    >
      <svg
        width={width}
        height={height}
        viewBox="0 0 52 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background */}
        <rect
          width="52"
          height="48"
          rx="6"
          fill={active ? current.bg : fallback.bg}
        />

        {/* Border */}

        {/* Bottom Text */}
        <path
          d="M15.903 42.0273L13.635 33.6273H14.919L16.623 40.6233L18.579 33.6273H19.911L21.807 40.6473L23.535 33.6273H24.819L22.491 42.0273H21.099L19.215 35.3433L17.283 42.0273H15.903ZM26.0233 42.0273V33.6273H27.2233V42.0273H26.0233ZM28.9998 42.0273V33.6273H34.2318V34.6113H30.1998V37.3353H33.5718V38.2953H30.1998V42.0273H28.9998ZM35.5272 42.0273V33.6273H36.7272V42.0273H35.5272Z"
          fill={color}
        />

        {/* Bars */}
        <path
          d="M35.6738 9.95513C35.6738 9.21189 35.0975 8.60938 34.3866 8.60938C33.6756 8.60938 33.0993 9.21189 33.0993 9.95513V28.3471H35.6738V9.95513Z"
          fill={color}
        />
        <path
          d="M30.0957 12.4834C30.8067 12.4834 31.383 13.086 31.383 13.8292V28.347H28.8085V13.8292C28.8085 13.086 29.3848 12.4834 30.0957 12.4834Z"
          fill={color}
        />
        <path
          d="M27.0922 17.7035C27.0922 16.9603 26.5159 16.3577 25.8049 16.3577C25.094 16.3577 24.5177 16.9603 24.5177 17.7035V28.3472H27.0922V17.7035Z"
          fill={color}
        />
        <path
          d="M21.5141 19.4569C22.225 19.4569 22.8013 20.0594 22.8013 20.8026V28.347H20.2269V20.8026C20.2269 20.0594 20.8032 19.4569 21.5141 19.4569Z"
          fill={color}
        />
        <path
          d="M17.2233 22.5562C17.9342 22.5562 18.5105 23.1587 18.5105 23.902V28.347H15.936V23.902C15.936 23.1587 16.5124 22.5562 17.2233 22.5562Z"
          fill={color}
        />
      </svg>
    </div>
  );
}
