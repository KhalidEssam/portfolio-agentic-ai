import { memo } from "react";
import {
  FiCamera, FiCode, FiFolder, FiMonitor, FiMusic, FiPlay,
  FiTerminal, FiVolume2, FiZap,
} from "react-icons/fi";
import { motion } from "motion/react";

const keys = [FiFolder, FiMusic, FiVolume2, FiTerminal, FiZap, FiPlay, FiCode, FiCamera, FiMonitor];
const projection = "matrix(.88 .46 -.88 .46 0 -99.36)";
const face = "M-178 -8 L-15 -93 Q0 -101 15 -93 L178 -8 Q192 0 178 8 L15 93 Q0 101 -15 93 L-178 8 Q-192 0 -178 -8Z";
const edge = "M-185 0 L-185 16 Q-185 21 -178 24 L-15 109 Q0 117 15 109 L178 24 Q185 21 185 16 V0 L0 89 Z";
const layerColors = ["#66ffbc", "#50edd3", "#ac97ff"];
const corners = [0, 90, 180, 270];

function Materials() {
  return (
    <defs>
      <linearGradient id="rim">
        <stop stopColor="#142028" />
        <stop offset=".035" stopColor="#53616a" />
        <stop offset=".12" stopColor="#203038" />
        <stop offset=".46" stopColor="#0c161e" />
        <stop offset=".5" stopColor="#3c4c54" />
        <stop offset=".54" stopColor="#18262e" />
        <stop offset=".96" stopColor="#0d111c" />
        <stop offset="1" stopColor="#53626f" />
      </linearGradient>
      <linearGradient id="shell" x2=".25" y2="1">
        <stop stopColor="#55666d" />
        <stop offset=".44" stopColor="#202e36" />
        <stop offset="1" stopColor="#141f28" />
      </linearGradient>
      <linearGradient id="key" x2=".85" y2=".8">
        <stop stopColor="#53636d" />
        <stop offset=".6" stopColor="#26343f" />
        <stop offset="1" stopColor="#1d2631" />
      </linearGradient>
      <linearGradient id="hotKey" x2=".85" y2=".95">
        <stop stopColor="#ceffe8" />
        <stop offset=".52" stopColor="#5ffbbb" />
        <stop offset="1" stopColor="#20db91" />
      </linearGradient>
      <radialGradient id="traceGlow">
        <stop stopColor="currentColor" stopOpacity=".5" />
        <stop offset="1" stopColor="currentColor" stopOpacity="0" />
      </radialGradient>
      <filter id="bloom" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="4" />
      </filter>
    </defs>
  );
}

const Keypad = memo(function Keypad() {
  return (
    <g transform={projection}>
      <rect width="200" height="200" x="8" y="8" rx="17" fill="#080f16" stroke="#859197" />
      {keys.map((Icon, i) => {
        const hot = Icon === FiZap;
        return (
          <g key={`${i % 3}-${Math.floor(i / 3)}`} transform={`translate(${42 + i % 3 * 66} ${42 + Math.floor(i / 3) * 66})`}>
            {hot && <rect x="-35" y="-35" width="70" height="70" fill="#4dffb9" opacity=".7" filter="url(#bloom)" />}
            <rect x="-30" y="-30" width="60" height="60" rx="10" fill={hot ? "#12966a" : "#182028"} />
            <rect x="-34" y="-34" width="60" height="60" rx="10" fill={hot ? "url(#hotKey)" : "url(#key)"}
              stroke={hot ? "#eefff5" : "#75828b"} strokeWidth="1.2" />
            <Icon x="-18" y="-18" size={28} color={hot ? "#08241f" : "#e4f0f0"} strokeWidth={1.8} />
          </g>
        );
      })}
    </g>
  );
});

const Board = memo(function Board({ windows }: { windows: boolean }) {
  return (
    <g transform={projection}>
      <rect width="216" height="216" rx="18" fill="currentColor" opacity=".09" />
      <rect width="202" height="202" x="7" y="7" rx="16" stroke="currentColor" fill="none" opacity=".5" />
      {corners.map(angle => (
        <g key={angle} transform={`rotate(${angle} 108 108)`}>
          <path d="M78 76V63L52 37H20 M88 76V59L58 29H39 M98 76V53L79 34V16 M108 76V22 M118 76V42L138 22H168 M128 76V51L144 35H170 M138 76V59L152 45H184"
            fill="none" stroke="currentColor" strokeWidth="1.4" opacity=".72" />
          <path d="M81 76V61L53 33H32 M112 76V42L136 18H148 M133 76V55L150 39H182"
            fill="none" stroke="currentColor" strokeWidth=".8" opacity=".4" />
          <g fill="currentColor">
            <circle cx="20" cy="37" r="3" /><circle cx="39" cy="29" r="2" />
            <circle cx="79" cy="16" r="2" /><circle cx="108" cy="22" r="3.2" />
            <circle cx="168" cy="22" r="2" /><circle cx="170" cy="35" r="2" />
            <circle cx="184" cy="45" r="2.5" />
          </g>
          <path d="M76 72H140" stroke="currentColor" strokeWidth="9" strokeDasharray="3 4" />
        </g>
      ))}
      <rect x="68" y="68" width="80" height="80" rx="11" fill="#0b121d" stroke="currentColor" />
      <rect x="65" y="65" width="78" height="78" rx="11" fill={windows ? "#332d58" : "#0f423d"} stroke="currentColor" strokeWidth="2" />
      {windows ? (
        <path fill="#e8e1ff" d="M84 84h18v18H84zM106 84h18v18h-18zM84 106h18v18H84zM106 106h18v18h-18z" />
      ) : (
        <path d="M82 94H126L116 84M126 114H82L92 124" stroke="#beffed" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      )}
    </g>
  );
});

function Plate({ index }: { index: number }) {
  return (
    <>
      <path d={edge} fill="url(#rim)" stroke="#52616f" strokeWidth=".8" />
      <path d="M-184 10L-15 98Q0 106 15 98L184 10" stroke="currentColor" strokeWidth="5"
        filter="url(#bloom)" fill="none" />
      <path d="M-184 10L-15 98Q0 106 15 98L184 10" stroke="currentColor" strokeWidth="1.7" fill="none" />
      <path d={face} fill={index === 0 ? "url(#shell)" : "#0d1520"} stroke="currentColor" strokeWidth="1.6" />
      {index === 0 ? <Keypad /> : <Board windows={index === 2} />}
      <path d="M-156 27l18 9m5 3 5 2.6m5 2.6 5 2.6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </>
  );
}

export const levels = [100, 230, 360];

export default function KDeckStack({ active }: { active: number | null }) {
  return (
    <svg viewBox="0 0 600 480" aria-hidden="true" className="stack-graphic">
      <Materials />
      <ellipse cx="212" cy="362" rx="224" ry="116" fill="url(#traceGlow)" color="#755eda" opacity=".4" />
      {[2, 1, 0].map(i => {
        const selected = active === i;
        const offset = active === null ? 0 : selected ? -5 : i < active ? -24 : 12;
        return (
          <g key={i} transform={`translate(212 ${levels[i]})`} color={layerColors[i]}>
            <path d="M152 0H192l21 -21h13" fill="none" stroke="currentColor" opacity={selected ? 1 : .52} />
            <circle cx="226" cy="-21" r="3" fill="currentColor" />
            <motion.g animate={{ y: offset, opacity: active === null || selected ? 1 : .56 }}
              transition={{ duration: .3, ease: [0.22, 1, 0.36, 1] }}>
              <g transform="scale(1 .87)">
                <Plate index={i} />
                {selected && <path d={face} stroke="currentColor" fill="none" strokeWidth="5" filter="url(#bloom)" />}
              </g>
            </motion.g>
          </g>
        );
      })}
      <g stroke="#92ffe2" strokeDasharray="3 6" opacity=".48">
        <path d="M35 122V352M389 122V352" />
      </g>
      {active !== null && (
        <motion.g key={active} initial={{ y: 122 }} animate={{ y: 352 }}
          transition={{ duration: .75, ease: "easeInOut" }} fill="#aaffdf">
          <circle cx="35" r="4" /><circle cx="389" r="4" />
        </motion.g>
      )}
    </svg>
  );
}
