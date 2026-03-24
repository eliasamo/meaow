// Kawaii playing cat — batting a yarn ball, excited face
const OL = "#7a2040";

export default function CatPlaying({ size = 130, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size * 1.08}
      viewBox="0 0 126 136"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ display: "block" }}
    >
      {/* shadow */}
      <ellipse cx="68" cy="132" rx="30" ry="4.5" fill="rgba(200,50,100,0.10)" />

      {/* tail — all three layers animate together */}
      <path d="M100 102 Q122 88 118 64 Q114 46 100 58"
        stroke={OL} strokeWidth="12" strokeLinecap="round" fill="none"
        style={{ animation: "tailWag 0.75s ease-in-out infinite" }} />
      <path d="M100 102 Q122 88 118 64 Q114 46 100 58"
        stroke="#ffc8da" strokeWidth="8.5" strokeLinecap="round" fill="none"
        style={{ animation: "tailWag 0.75s ease-in-out infinite" }} />
      <circle cx="100" cy="58" r="5" fill="#ff80b3" stroke={OL} strokeWidth="2" paintOrder="stroke fill"
        style={{ animation: "tailWag 0.75s ease-in-out infinite" }} />

      {/* body */}
      <ellipse cx="66" cy="93" rx="30" ry="28"
        fill="#ffc8da" stroke={OL} strokeWidth="3" paintOrder="stroke fill" />

      {/* belly */}
      <ellipse cx="66" cy="99" rx="15" ry="12" fill="#fff4f8" stroke="rgba(200,80,130,0.20)" strokeWidth="1.5" paintOrder="stroke fill" />

      {/* head */}
      <circle cx="64" cy="49" r="27" fill="#ffc8da" stroke={OL} strokeWidth="3" paintOrder="stroke fill" />

      {/* left ear */}
      <polygon points="36,31 27,7 50,20" fill="#ffc8da" stroke={OL} strokeWidth="2.5" strokeLinejoin="round" paintOrder="stroke fill" />
      <polygon points="38,28 30,11 48,20" fill="#ff9ab5" />

      {/* right ear */}
      <polygon points="92,31 101,7 78,20" fill="#ffc8da" stroke={OL} strokeWidth="2.5" strokeLinejoin="round" paintOrder="stroke fill" />
      <polygon points="90,28 98,11 80,20" fill="#ff9ab5" />

      {/* eyes — wide excited circles */}
      <g style={{ animation: "blink 2.8s ease-in-out infinite", transformOrigin: "51px 48px" }}>
        <circle cx="51" cy="48" r="6.5" fill="#1a0810" stroke={OL} strokeWidth="1.5" paintOrder="stroke fill" />
        <circle cx="53" cy="46" r="2.3" fill="white" />
      </g>
      <g style={{ animation: "blink 2.8s ease-in-out infinite 0.25s", transformOrigin: "77px 48px" }}>
        <circle cx="77" cy="48" r="6.5" fill="#1a0810" stroke={OL} strokeWidth="1.5" paintOrder="stroke fill" />
        <circle cx="79" cy="46" r="2.3" fill="white" />
      </g>

      {/* nose */}
      <ellipse cx="64" cy="59" rx="3.2" ry="2.2" fill="#ff4d95" stroke={OL} strokeWidth="1.2" paintOrder="stroke fill" />

      {/* happy open-mouth smile */}
      <path d="M59 62 Q64 68 69 62" stroke={OL} strokeWidth="1.8" fill="none" strokeLinecap="round" />

      {/* cheeks */}
      <ellipse cx="44" cy="59" rx="8" ry="5" fill="rgba(255,160,185,0.65)" />
      <ellipse cx="84" cy="59" rx="8" ry="5" fill="rgba(255,160,185,0.65)" />

      {/* whiskers */}
      <line x1="20" y1="57" x2="42" y2="59" stroke={OL} strokeWidth="1.1" opacity="0.35" />
      <line x1="20" y1="62" x2="42" y2="62" stroke={OL} strokeWidth="1.1" opacity="0.35" />
      <line x1="86" y1="59" x2="108" y2="57" stroke={OL} strokeWidth="1.1" opacity="0.35" />
      <line x1="86" y1="62" x2="108" y2="62" stroke={OL} strokeWidth="1.1" opacity="0.35" />

      {/* left paw raised — batting */}
      <g style={{ animation: "pawTap 0.85s ease-in-out infinite" }}>
        <ellipse cx="38" cy="114" rx="13" ry="8" fill="#ffc8da" stroke={OL} strokeWidth="2.2" paintOrder="stroke fill" />
        <path d="M33 114 Q38 110 43 114" stroke={OL} strokeWidth="1.2" fill="none" opacity="0.4" />
      </g>

      {/* right paw */}
      <ellipse cx="94" cy="120" rx="13" ry="7.5" fill="#ffc8da" stroke={OL} strokeWidth="2.2" paintOrder="stroke fill" />
      <path d="M89 120 Q94 116 99 120" stroke={OL} strokeWidth="1.2" fill="none" opacity="0.4" />

      {/* yarn ball rolling */}
      <g style={{ animation: "yarnRoll 1.5s ease-in-out infinite alternate" }}>
        <circle cx="28" cy="124" r="10" fill="#ff80b3" stroke={OL} strokeWidth="2" paintOrder="stroke fill" />
        <path d="M20,118 Q27,124 20,130" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" fill="none" />
        <path d="M28,114 Q28,124 28,134" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" fill="none" />
        <path d="M36,118 Q29,124 36,130" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" fill="none" />
      </g>

      {/* sparkles */}
      <text x="6"  y="96" fontSize="11" fill="rgba(255,77,149,0.7)" style={{ animation: "sparkle 2s ease-in-out infinite" }}>✦</text>
      <text x="110" y="82" fontSize="9" fill="rgba(255,77,149,0.6)" style={{ animation: "sparkle 2s ease-in-out infinite 0.8s" }}>✦</text>
    </svg>
  );
}
