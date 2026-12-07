export function HeroGraphic({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 400"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* Bottom layer */}
      <polygon
        points="240,200 400,280 240,360 80,280"
        fill="#14233F"
        stroke="#334155"
        strokeWidth="1.5"
      />
      {/* Middle layer */}
      <polygon
        points="240,120 400,200 240,280 80,200"
        fill="#1A2F57"
        stroke="#06B6D4"
        strokeWidth="1.5"
      />
      {/* Top layer */}
      <polygon
        points="240,40 400,120 240,200 80,120"
        fill="#2563EB"
        stroke="#60A5FA"
        strokeWidth="1.5"
      />
      {/* Connector lines */}
      <line
        x1="240"
        y1="120"
        x2="240"
        y2="320"
        stroke="#06B6D4"
        strokeWidth="1.5"
        strokeDasharray="4 6"
        opacity="0.7"
      />
      <line
        x1="160"
        y1="160"
        x2="160"
        y2="320"
        stroke="#334155"
        strokeWidth="1.5"
        strokeDasharray="4 6"
      />
      <line
        x1="320"
        y1="160"
        x2="320"
        y2="320"
        stroke="#334155"
        strokeWidth="1.5"
        strokeDasharray="4 6"
      />
      {/* Nodes */}
      <circle cx="240" cy="120" r="5" fill="#06B6D4" />
      <circle cx="400" cy="120" r="4" fill="#F1F5F9" />
      <circle cx="80" cy="200" r="4" fill="#06B6D4" />
      <circle cx="400" cy="280" r="4" fill="#F1F5F9" />
    </svg>
  );
}
