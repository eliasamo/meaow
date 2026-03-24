// Kawaii cat holding a little sign — front-facing with outstretched paws
const OL = "#7a2040";

export default function CatHoldingTicket({
  size = 130,
  className = "",
  label = "?",
}: {
  size?: number;
  className?: string;
  label?: string;
}) {
  return (
    <svg
      width={size}
      height={size * 1.15}
      viewBox="0 0 130 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ animation: "bob 3.2s ease-in-out infinite", display: "block" }}
    >
      {/* shadow */}
      <ellipse cx="65" cy="146" rx="28" ry="4.5" fill="rgba(200,50,100,0.10)" />

      {/* tail — all three layers animate together */}
      <path d="M96 112 Q118 100 114 78 Q110 60 96 70"
        stroke={OL} strokeWidth="12" strokeLinecap="round" fill="none"
        style={{ animation: "tailWag 1.6s ease-in-out infinite" }} />
      <path d="M96 112 Q118 100 114 78 Q110 60 96 70"
        stroke="#ffc8da" strokeWidth="8.5" strokeLinecap="round" fill="none"
        style={{ animation: "tailWag 1.6s ease-in-out infinite" }} />
      <circle cx="96" cy="70" r="5" fill="#ff80b3" stroke={OL} strokeWidth="2" paintOrder="stroke fill"
        style={{ animation: "tailWag 1.6s ease-in-out infinite" }} />

      {/* body */}
      <ellipse cx="65" cy="100" rx="30" ry="27"
        fill="#ffc8da" stroke={OL} strokeWidth="3" paintOrder="stroke fill" />

      {/* belly */}
      <ellipse cx="65" cy="106" rx="16" ry="13" fill="#fff4f8" stroke="rgba(200,80,130,0.20)" strokeWidth="1.5" paintOrder="stroke fill" />

      {/* head */}
      <circle cx="65" cy="54" r="27" fill="#ffc8da" stroke={OL} strokeWidth="3" paintOrder="stroke fill" />

      {/* left ear */}
      <polygon points="36,36 27,10 50,22" fill="#ffc8da" stroke={OL} strokeWidth="2.5" strokeLinejoin="round" paintOrder="stroke fill"
        style={{ animation: "earTwitch 5s ease-in-out infinite", transformOrigin: "38px 22px" }} />
      <polygon points="38,33 30,14 48,22" fill="#ff9ab5" />

      {/* right ear */}
      <polygon points="94,36 103,10 80,22" fill="#ffc8da" stroke={OL} strokeWidth="2.5" strokeLinejoin="round" paintOrder="stroke fill"
        style={{ animation: "earTwitch 5s ease-in-out infinite 0.7s", transformOrigin: "92px 22px" }} />
      <polygon points="92,33 100,14 82,22" fill="#ff9ab5" />

      {/* eyes */}
      <g style={{ animation: "blink 4s ease-in-out infinite", transformOrigin: "52px 53px" }}>
        <circle cx="52" cy="53" r="6" fill="#1a0810" stroke={OL} strokeWidth="1.5" paintOrder="stroke fill" />
        <circle cx="54" cy="51" r="2.2" fill="white" />
      </g>
      <g style={{ animation: "blink 4s ease-in-out infinite 0.3s", transformOrigin: "78px 53px" }}>
        <circle cx="78" cy="53" r="6" fill="#1a0810" stroke={OL} strokeWidth="1.5" paintOrder="stroke fill" />
        <circle cx="80" cy="51" r="2.2" fill="white" />
      </g>

      {/* nose */}
      <ellipse cx="65" cy="64" rx="3.3" ry="2.2" fill="#ff4d95" stroke={OL} strokeWidth="1.2" paintOrder="stroke fill" />

      {/* mouth */}
      <path d="M61 67 Q65 71.5 69 67" stroke={OL} strokeWidth="1.8" fill="none" strokeLinecap="round" />

      {/* cheeks */}
      <ellipse cx="45" cy="64" rx="8" ry="5" fill="rgba(255,160,185,0.65)" />
      <ellipse cx="85" cy="64" rx="8" ry="5" fill="rgba(255,160,185,0.65)" />

      {/* whiskers */}
      <line x1="20" y1="62" x2="44" y2="64" stroke={OL} strokeWidth="1.1" opacity="0.35" />
      <line x1="20" y1="67" x2="44" y2="67" stroke={OL} strokeWidth="1.1" opacity="0.35" />
      <line x1="86" y1="64" x2="110" y2="62" stroke={OL} strokeWidth="1.1" opacity="0.35" />
      <line x1="86" y1="67" x2="110" y2="67" stroke={OL} strokeWidth="1.1" opacity="0.35" />

      {/* outstretched arms holding sign */}
      {/* left arm */}
      <path d="M40 108 Q24 118 16 126" stroke={OL} strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M40 108 Q24 118 16 126" stroke="#ffc8da" strokeWidth="7" strokeLinecap="round" fill="none" />
      {/* right arm */}
      <path d="M90 108 Q106 118 114 126" stroke={OL} strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M90 108 Q106 118 114 126" stroke="#ffc8da" strokeWidth="7" strokeLinecap="round" fill="none" />

      {/* left paw */}
      <circle cx="16" cy="126" r="8" fill="#ffc8da" stroke={OL} strokeWidth="2.2" paintOrder="stroke fill" />
      <path d="M11 123 Q13 119 16 122" stroke={OL} strokeWidth="1" fill="none" opacity="0.4" />
      <path d="M16 120 Q19 118 21 122" stroke={OL} strokeWidth="1" fill="none" opacity="0.4" />

      {/* right paw */}
      <circle cx="114" cy="126" r="8" fill="#ffc8da" stroke={OL} strokeWidth="2.2" paintOrder="stroke fill" />
      <path d="M109 123 Q111 119 114 122" stroke={OL} strokeWidth="1" fill="none" opacity="0.4" />
      <path d="M114 120 Q117 118 119 122" stroke={OL} strokeWidth="1" fill="none" opacity="0.4" />

      {/* ticket / sign — held between paws */}
      <g style={{ animation: "ticketSwing 2s ease-in-out infinite", transformOrigin: "65px 133px" }}>
        <rect x="30" y="128" width="70" height="24" rx="8"
          fill="white" stroke={OL} strokeWidth="2" paintOrder="stroke fill" />
        <rect x="30" y="128" width="70" height="24" rx="8" fill="rgba(255,220,235,0.65)" />
        <text x="65" y="145" textAnchor="middle" fontSize="13" fill="#e6006b" fontWeight="800">{label}</text>
      </g>
    </svg>
  );
}
