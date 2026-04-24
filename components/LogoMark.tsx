export default function LogoMark({ size = 80 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className="logomark"
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="47" fill="none" stroke="#E30613" strokeWidth="1.5" />
      <circle
        cx="50"
        cy="50"
        r="42"
        fill="none"
        stroke="rgba(227,6,19,0.3)"
        strokeWidth="0.5"
      />
      <text
        x="50"
        y="46"
        textAnchor="middle"
        fill="#F8F8F8"
        style={{
          fontFamily: "'Clash Display', sans-serif",
          fontWeight: 700,
          fontSize: "13px",
          letterSpacing: "0.08em",
        }}
      >
        ENHANCED
      </text>
      <line x1="22" y1="52" x2="78" y2="52" stroke="#E30613" strokeWidth="0.6" />
      <text
        x="50"
        y="63"
        textAnchor="middle"
        fill="#9A9A9F"
        style={{
          fontFamily: "'Clash Display', sans-serif",
          fontWeight: 600,
          fontSize: "7px",
          letterSpacing: "0.15em",
        }}
      >
        EXTERIOR CLEANING
      </text>
      <text
        x="50"
        y="75"
        textAnchor="middle"
        fill="rgba(154,154,159,0.6)"
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "5px",
          letterSpacing: "0.2em",
        }}
      >
        HERTFORDSHIRE
      </text>
    </svg>
  );
}
