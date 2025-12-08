/**
 * @typedef {"success" | "danger" | "warning"| "inactive"} VariantType
 */

/**
 * @param {Object} props
 * @param {boolean} [props.active]
 * @param {VariantType} [props.variant]
 * @param {number} [props.width] - Width of the icon container (default 52)
 * @param {number} [props.height] - Height of the icon container (default 48)
 * @param {string} [props.className] - Additional class names
 * @param {Object} [props.style] - Inline styles
 */
export default function LanIcon({
  active = false,
  variant = "inactive",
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
    inactive: {
      bg: "#0B0E18",
      color: "#3E4D6A",
      border: "0.5px solid #3E4D6A",
    },
  };

  // fallback variant object (used when variant is missing or invalid)
  const fallback = {
    bg: "#0B0E18",
    color: "#3E4D6A",
    border: "0.5px solid #3E4D6A",
  };

  const current = variants[variant] || fallback;

  const containerStyle = active
    ? { background: current.bg, border: current.border }
    : fallback;

  const textColor = active ? current.color : fallback.color;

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
        <path
          d="M51.25 41.6923C51.25 44.7612 48.7621 47.249 45.6932 47.249H5.80677C2.73785 47.249 0.25 44.7612 0.25 41.6923V5.80677C0.25 2.73785 2.73785 0.25 5.80677 0.25H45.6932C48.7622 0.25 51.25 2.73785 51.25 5.80677V41.6923Z"
          fill={active ? current.bg : fallback.bg}
        />
        <path
          d="M14.699 42.7188V34.3187H15.899V41.7707H19.739V42.7188H14.699ZM20.6158 42.7188L23.7118 34.3187H25.0198L28.0918 42.7188H26.8198L24.3478 35.7587L21.8758 42.7188H20.6158ZM22.0198 40.6427L22.3438 39.6827H26.3038L26.6278 40.6427H22.0198ZM29.3123 42.7188V34.3187H30.5123L34.7963 40.7627V34.3187H35.9963V42.7188H34.7963L30.5123 36.2747V42.7188H29.3123Z"
          fill={textColor}
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M35.7608 12.9925L35.7101 12.9922H14.9985V23.9604H18.9097V27.2164H23.2398V28.7715H27.5195V27.2164L27.5322 27.2161L27.5581 27.2164H31.8449V23.9604H35.7608V12.9925ZM20.3978 15.6876L20.3981 15.6796L20.3978 15.6678H19.1904V18.3155H20.3978V15.6876ZM21.9077 18.3155V15.6678H23.1154V18.3155H21.9077ZM26.1346 15.6678H24.625V18.3155H26.1346V15.6678ZM27.6442 15.6678H28.8519V18.3155H27.6442V15.6678ZM31.5692 15.6678H30.3615V18.3155H31.5692V15.6678Z"
          fill={textColor}
        />
        <path
          d="M13.1989 6.26959L38.4255 31.4947"
          stroke={textColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
