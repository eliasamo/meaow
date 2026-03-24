// Kawaii peeking cat — round head + paws gripping the edge, bobbing
const OL = "#7a2040";

export default function CatPeeking({ size = 100, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size * 0.72}
      viewBox="0 0 120 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ animation: "bob 2.6s ease-in-out infinite", display: "block" }}
    >
      {/* ears — drawn first (behind head) */}
      <polygon points="26,37 16,10 42,25" fill="#ffc8da" stroke={OL} strokeWidth="2.5" strokeLinejoin="round" paintOrder="stroke fill"
        style={{ animation: "earTwitch 3.8s ease-in-out infinite", transformOrigin: "29px 24px" }} />
      <polygon points="28,34 20,14 40,24" fill="#ff9ab5" />

      <polygon points="94,37 104,10 78,25" fill="#ffc8da" stroke={OL} strokeWidth="2.5" strokeLinejoin="round" paintOrder="stroke fill"
        style={{ animation: "earTwitch 3.8s ease-in-out infinite 0.7s", transformOrigin: "92px 24px" }} />
      <polygon points="92,34 100,14 80,24" fill="#ff9ab5" />

      {/* head — big round, slightly cut at bottom */}
      <circle cx="60" cy="56" r="29" fill="#ffc8da" stroke={OL} strokeWidth="3" paintOrder="stroke fill" />

      {/* eyes */}
      <g style={{ animation: "blink 3.5s ease-in-out infinite", transformOrigin: "48px 54px" }}>
        <circle cx="48" cy="54" r="6" fill="#1a0810" stroke={OL} strokeWidth="1.5" paintOrder="stroke fill" />
        <circle cx="50" cy="52" r="2.2" fill="white" />
        <circle cx="48" cy="57" r="1.2" fill="rgba(255,255,255,0.35)" />
      </g>
      <g style={{ animation: "blink 3.5s ease-in-out infinite 0.3s", transformOrigin: "72px 54px" }}>
        <circle cx="72" cy="54" r="6" fill="#1a0810" stroke={OL} strokeWidth="1.5" paintOrder="stroke fill" />
        <circle cx="74" cy="52" r="2.2" fill="white" />
        <circle cx="72" cy="57" r="1.2" fill="rgba(255,255,255,0.35)" />
      </g>

      {/* nose */}
      <ellipse cx="60" cy="64" rx="3.5" ry="2.3" fill="#ff4d95" stroke={OL} strokeWidth="1.2" paintOrder="stroke fill" />

      {/* small smile */}
      <path d="M56 67 Q60 71 64 67" stroke={OL} strokeWidth="1.7" fill="none" strokeLinecap="round" />

      {/* cheeks */}
      <ellipse cx="41" cy="63" rx="8" ry="5" fill="rgba(255,160,185,0.65)" />
      <ellipse cx="79" cy="63" rx="8" ry="5" fill="rgba(255,160,185,0.65)" />

      {/* whiskers */}
      <line x1="16" y1="62" x2="40" y2="64" stroke={OL} strokeWidth="1" opacity="0.35" />
      <line x1="80" y1="64" x2="104" y2="62" stroke={OL} strokeWidth="1" opacity="0.35" />

      {/* paws gripping edge */}
      <ellipse cx="34" cy="82" rx="14" ry="7.5" fill="#ffc8da" stroke={OL} strokeWidth="2.2" paintOrder="stroke fill" />
      <path d="M28 82 Q34 78 40 82" stroke={OL} strokeWidth="1.2" fill="none" opacity="0.4" />

      <ellipse cx="86" cy="82" rx="14" ry="7.5" fill="#ffc8da" stroke={OL} strokeWidth="2.2" paintOrder="stroke fill" />
      <path d="M80 82 Q86 78 92 82" stroke={OL} strokeWidth="1.2" fill="none" opacity="0.4" />
    </svg>
  );
}
