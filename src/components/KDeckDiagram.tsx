"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import profile from "@/data/profileData.json";
import KDeckStack, { levels } from "./KDeckStack";
import { useArabic } from "@/hooks/useArabic";

const project = profile.projects.find(item => item.name === "KDeck");
const layers = [
  {
    name: "Android app",
    arName: "تطبيق أندرويد",
    arDetail: "بلمسة على أحد الاختصارات، يرسل تطبيق React Native أمرًا من هاتفك إلى الحاسوب.",
    tools: "React Native",
    detail: "A tap on a shortcut tile sends a command from the React Native app to your PC.",
  },
  {
    name: "Gateway",
    arName: "البوابة",
    arDetail: "تستقبل بوابة NestJS الأمر من الهاتف المقترن عبر اتصال WebSocket مشفّر.",
    tools: "NestJS",
    detail: "NestJS receives the command over an encrypted WebSocket from the paired phone.",
  },
  {
    name: "Windows agent",
    arName: "برنامج ويندوز",
    arDetail: "يطلب برنامج Electron من ويندوز فتح تطبيق أو تنفيذ اختصار أو إيقاف الموسيقى مؤقتًا.",
    tools: "Electron",
    detail: "The Electron agent asks Windows to open an app, run a shortcut or pause a song.",
  },
];

export default function KDeckDiagram() {
  const ar = useArabic();
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const [pinned, setPinned] = useState<number | null>(null);
  const active = hovered ?? focused ?? pinned;
  const reduced = useReducedMotion();
  const x = useMotionValue(40);
  const y = useMotionValue(40);
  const dx = useSpring(x, { stiffness: 260, damping: 30 });
  const dy = useSpring(y, { stiffness: 260, damping: 30 });
  const light = useMotionTemplate`radial-gradient(circle at ${dx}% ${dy}%, #55ffd02e, transparent 34%)`;

  return (
    <figure className="kdeck-diagram" aria-label={ar ? "بنية نظام KDeck" : "KDeck architecture"} onKeyDown={event => {
      if (event.key === "Escape") {
        setPinned(null);
        setHovered(null);
        setFocused(null);
      }
    }}>
      <div className="diagram" onPointerMove={event => {
        if (reduced || event.pointerType === "touch") return;
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left) * 100 / rect.width);
        y.set((event.clientY - rect.top) * 100 / rect.height);
      }} onPointerLeave={() => { x.set(40); y.set(40); setHovered(null); }}>
        <motion.div className="cursor-light" aria-hidden="true" style={{ background: light }} />
        <KDeckStack active={active} />
        {layers.map((layer, i) => (
          <button key={layer.name} type="button"
            className="layer-target"
            data-active={active === i}
            aria-pressed={pinned === i}
            aria-controls="layer-detail"
            style={{ top: `${(levels[i] - 90) / 480 * 100}%`, zIndex: 3 - i }}
            onPointerEnter={event => { if (event.pointerType !== "touch") setHovered(i); }}
            onPointerLeave={() => setHovered(null)}
            onFocus={event => {
              if (event.target.matches(":focus-visible")) {
                setHovered(null);
                setFocused(i);
              }
            }}
            onBlur={() => setFocused(null)}
            onClick={() => setPinned(current => current === i ? null : i)}
          >
            <span className="layer-surface" />
            <span className="layer-label">
              {ar ? layer.arName : layer.name}
              <span dir="ltr">{layer.tools}</span>
            </span>
          </button>
        ))}
      </div>
      <figcaption>
        <a href={project?.live} target="_blank" rel="noopener noreferrer">
          KDeck <FiArrowUpRight aria-hidden="true" />
        </a>
        <div id="layer-detail" aria-live="polite" aria-atomic="true">
          <motion.p key={active ?? "idle"} initial={{ opacity: .6, y: 4 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .18 }}>
            {active === null ? (
              ar ? <>اختر طبقة لترى كيف يتحكم هاتف أندرويد بحاسوب يعمل بنظام ويندوز.</>
                : <><span className="hover-hint">Hover over</span><span className="tap-hint">Tap</span> a layer to see how an Android phone controls a Windows PC.</>
            ) : ar ? layers[active].arDetail : layers[active].detail}
          </motion.p>
        </div>
      </figcaption>
    </figure>
  );
}
