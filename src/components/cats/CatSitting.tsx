// Kawaii sitting cat — thick outline, chubby proportions, blinking
const OL = "#7a2040"; // outline colour
const OW = 3;         // outline strokeWidth

export default function CatSitting({ size = 120, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size * 1.14}
      viewBox="0 0 112 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ animation: "floatCat 3.8s ease-in-out infinite", display: "block" }}
    >
      {/* shadow */}
      <ellipse cx="56" cy="124" rx="26" ry="4.5" fill="rgba(200,50,100,0.11)" />

      {/* tail — all three layers animate together */}
      <path d="M82 98 Q106 88 104 68 Q102 52 88 62"
        stroke={OL} strokeWidth={OW + 6} strokeLinecap="round" fill="none"
        style={{ animation: "tailCurl 2.2s ease-in-out infinite" }} />
      <path d="M82 98 Q106 88 104 68 Q102 52 88 62"
        stroke="#ffc8da" strokeWidth="8" strokeLinecap="round" fill="none"
        style={{ animation: "tailCurl 2.2s ease-in-out infinite" }} />
      {/* tail tip */}
      <circle cx="88" cy="62" r="5.5" fill="#ff80b3" stroke={OL} strokeWidth="2" paintOrder="stroke fill"
        style={{ animation: "tailCurl 2.2s ease-in-out infinite" }} />

      {/* body */}
      <ellipse cx="56" cy="90" rx="30" ry="27"
        fill="#ffc8da" stroke={OL} strokeWidth={OW} paintOrder="stroke fill"
        style={{ animation: "breathe 2.8s ease-in-out infinite", transformOrigin: "56px 106px" }} />

      {/* belly */}
      <ellipse cx="56" cy="96" rx="16" ry="13" fill="#fff4f8" stroke="rgba(200,80,130,0.20)" strokeWidth="1.5" paintOrder="stroke fill" />

      {/* head */}
      <circle cx="56" cy="48" r="27" fill="#ffc8da" stroke={OL} strokeWidth={OW} paintOrder="stroke fill" />

      {/* left ear */}
      <polygon points="28,31 19,7 43,20" fill="#ffc8da" stroke={OL} strokeWidth="2.5" strokeLinejoin="round" paintOrder="stroke fill"
        style={{ animation: "earTwitch 4.5s ease-in-out infinite", transformOrigin: "32px 20px" }} />
      <polygon points="30,28 22,11 41,20" fill="#ff9ab5" />

      {/* right ear */}
      <polygon points="84,31 93,7 69,20" fill="#ffc8da" stroke={OL} strokeWidth="2.5" strokeLinejoin="round" paintOrder="stroke fill"
        style={{ animation: "earTwitch 4.5s ease-in-out infinite 0.6s", transformOrigin: "81px 20px" }} />
      <polygon points="82,28 90,11 71,20" fill="#ff9ab5" />

      {/* eyes — blink via scaleY */}
      <g style={{ animation: "blink 4s ease-in-out infinite", transformOrigin: "44px 47px" }}>
        <circle cx="44" cy="47" r="6" fill="#1a0810" stroke={OL} strokeWidth="1.5" paintOrder="stroke fill" />
        <circle cx="46" cy="45" r="2.2" fill="white" />
        <circle cx="44" cy="50" r="1.2" fill="rgba(255,255,255,0.35)" />
      </g>
      <g style={{ animation: "blink 4s ease-in-out infinite 0.2s", transformOrigin: "68px 47px" }}>
        <circle cx="68" cy="47" r="6" fill="#1a0810" stroke={OL} strokeWidth="1.5" paintOrder="stroke fill" />
        <circle cx="70" cy="45" r="2.2" fill="white" />
        <circle cx="68" cy="50" r="1.2" fill="rgba(255,255,255,0.35)" />
      </g>

      {/* nose */}
      <ellipse cx="56" cy="58" rx="3.5" ry="2.4" fill="#ff4d95" stroke={OL} strokeWidth="1.2" paintOrder="stroke fill" />

      {/* mouth */}
      <path d="M52 61 Q56 65.5 60 61"
        stroke={OL} strokeWidth="1.8" fill="none" strokeLinecap="round" />

      {/* cheeks */}
      <ellipse cx="37" cy="58" rx="8" ry="5" fill="rgba(255,160,185,0.65)" />
      <ellipse cx="75" cy="58" rx="8" ry="5" fill="rgba(255,160,185,0.65)" />

      {/* whiskers */}
      <line x1="14" y1="56" x2="38" y2="58" stroke={OL} strokeWidth="1.1" opacity="0.38" />
      <line x1="14" y1="61" x2="38" y2="61" stroke={OL} strokeWidth="1.1" opacity="0.38" />
      <line x1="74" y1="58" x2="98" y2="56" stroke={OL} strokeWidth="1.1" opacity="0.38" />
      <line x1="74" y1="61" x2="98" y2="61" stroke={OL} strokeWidth="1.1" opacity="0.38" />

      {/* paws */}
      <ellipse cx="38" cy="112" rx="12.5" ry="7.5" fill="#ffc8da" stroke={OL} strokeWidth="2.2" paintOrder="stroke fill" />
      <path d="M33 112 Q38 108 43 112" stroke={OL} strokeWidth="1.2" fill="none" opacity="0.4" />
      <ellipse cx="74" cy="112" rx="12.5" ry="7.5" fill="#ffc8da" stroke={OL} strokeWidth="2.2" paintOrder="stroke fill" />
      <path d="M69 112 Q74 108 79 112" stroke={OL} strokeWidth="1.2" fill="none" opacity="0.4" />
    </svg>
  );
}
