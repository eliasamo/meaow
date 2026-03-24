// Kawaii napping cat — clear side-view lying cat with closed eyes + ZZZs
const OL = "#7a2040";

export default function CatNapping({ size = 150, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size * 0.60}
      viewBox="0 0 150 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ animation: "nap 3.2s ease-in-out infinite", display: "block" }}
    >
      {/* tail — curling up behind body */}
      <path d="M118 62 Q142 50 140 30 Q138 14 124 20 Q112 24 120 36"
        stroke={OL} strokeWidth="11" strokeLinecap="round" fill="none" />
      <path d="M118 62 Q142 50 140 30 Q138 14 124 20 Q112 24 120 36"
        stroke="#ffc8da" strokeWidth="7.5" strokeLinecap="round" fill="none"
        style={{ animation: "tailCurl 4.5s ease-in-out infinite" }} />
      <circle cx="120" cy="36" r="5" fill="#ff80b3" stroke={OL} strokeWidth="2" paintOrder="stroke fill" />

      {/* body — big chubby horizontal oval */}
      <ellipse cx="85" cy="66" rx="52" ry="20"
        fill="#ffc8da" stroke={OL} strokeWidth="3" paintOrder="stroke fill"
        style={{ animation: "breathe 3.4s ease-in-out infinite", transformOrigin: "85px 76px" }} />

      {/* belly patch on body */}
      <ellipse cx="78" cy="69" rx="28" ry="11" fill="#fff4f8" stroke="rgba(200,80,130,0.20)" strokeWidth="1.5" paintOrder="stroke fill" />

      {/* back leg/paw peeking out */}
      <ellipse cx="128" cy="80" rx="13" ry="7" fill="#ffc8da" stroke={OL} strokeWidth="2.2" paintOrder="stroke fill" />
      <path d="M122 80 Q128 76 134 80" stroke={OL} strokeWidth="1.2" fill="none" opacity="0.4" />

      {/* head — round, resting on ground */}
      <circle cx="28" cy="55" r="25" fill="#ffc8da" stroke={OL} strokeWidth="3" paintOrder="stroke fill" />

      {/* ear — one visible ear on top */}
      <polygon points="10,40 4,16 28,28" fill="#ffc8da" stroke={OL} strokeWidth="2.5" strokeLinejoin="round" paintOrder="stroke fill" />
      <polygon points="12,37 7,19 26,28" fill="#ff9ab5" />

      {/* second ear (side) */}
      <polygon points="36,38 44,14 56,30" fill="#ffc8da" stroke={OL} strokeWidth="2" strokeLinejoin="round" paintOrder="stroke fill" />
      <polygon points="38,36 44,17 53,30" fill="#ff9ab5" />

      {/* closed eyes — crescents */}
      <path d="M17 52 Q22 47 27 52" stroke={OL} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M29 52 Q34 47 39 52" stroke={OL} strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* small nose */}
      <ellipse cx="28" cy="61" rx="3.2" ry="2" fill="#ff4d95" stroke={OL} strokeWidth="1.2" paintOrder="stroke fill" />

      {/* cheeks */}
      <ellipse cx="14" cy="61" rx="7" ry="4.5" fill="rgba(255,160,185,0.65)" />
      <ellipse cx="42" cy="61" rx="7" ry="4.5" fill="rgba(255,160,185,0.65)" />

      {/* front paws tucked out front */}
      <ellipse cx="52" cy="80" rx="14" ry="7.5" fill="#ffc8da" stroke={OL} strokeWidth="2.2" paintOrder="stroke fill" />
      <path d="M46 80 Q52 76 58 80" stroke={OL} strokeWidth="1.2" fill="none" opacity="0.4" />
      <ellipse cx="76" cy="82" rx="13" ry="7" fill="#ffc8da" stroke={OL} strokeWidth="2.2" paintOrder="stroke fill" />
      <path d="M70 82 Q76 78 82 82" stroke={OL} strokeWidth="1.2" fill="none" opacity="0.4" />

      {/* ZZZs */}
      <text x="48" y="30" fontSize="13" fontWeight="700" fill="rgba(255,77,149,0.75)"
        style={{ animation: "sparkle 2.4s ease-in-out infinite" }}>z</text>
      <text x="58" y="19" fontSize="11" fontWeight="700" fill="rgba(255,77,149,0.55)"
        style={{ animation: "sparkle 2.4s ease-in-out infinite 0.8s" }}>z</text>
      <text x="66" y="10" fontSize="9" fontWeight="700" fill="rgba(255,77,149,0.4)"
        style={{ animation: "sparkle 2.4s ease-in-out infinite 1.6s" }}>z</text>
    </svg>
  );
}
