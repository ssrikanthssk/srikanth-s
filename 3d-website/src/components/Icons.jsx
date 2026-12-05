export const SVG = ({ size = 20, sw = 2, fill = "none", children }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

export const Arrow = ({ size = 16, sw = 2.4 }) => (
  <SVG size={size} sw={sw}>
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </SVG>
);

export const ATOM = (
  <>
    <circle cx="0" cy="0" r="2.05" fill="#38BDF8" />
    <g stroke="#38BDF8" strokeWidth="1.1" fill="none">
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </g>
  </>
);
