"use client";

import { useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiPause, FiPlay } from "react-icons/fi";
import illustration from "@/data/khaled-assistant.png";
import styles from "./HeroConversation.module.css";

const exchanges = [
  { question: "Where should we start?", reply: "Start with", topic: "Rwaq Meet", href: "#rawaq" },
  { question: "A phone as a trackpad?", reply: "Yep, that’s", topic: "KDeck", href: "#kdeck" },
  { question: "What do I build with?", reply: "Here’s your", topic: "tech stack", href: "#skills" },
  { question: "Can you take questions?", reply: "Ask me about", topic: "Khaled", href: null },
];

const sizes = "(max-width: 760px) 85vw, (max-width: 1440px) 43vw, 600px";

function Characters({ exchange }: { exchange: number }) {
  return (
    <div className={styles.art}>
      <Image src={illustration} className={styles.developer} sizes={sizes}
        alt="Khaled coding alongside his waving AI assistant" loading="eager" fetchPriority="high" />
      <svg className={styles.blink} viewBox="0 0 1402 1122" aria-hidden="true">
        <path fill="#f7a65f" d="M451 238Q465 210 491 230L508 255 500 298 465 294Q449 270 451 238ZM530 260Q513 189 566 180Q610 176 613 257L553 283Z" />
        <path fill="none" stroke="#1a110e" strokeWidth="9" strokeLinecap="round"
          d="M459 261Q476 278 500 259M540 240Q570 257 603 228" />
      </svg>
      <div className={styles.assistant} aria-hidden="true">
        <Image src={illustration} alt="" className={styles.robot} sizes={sizes} loading="eager" />
        <svg key={exchange} className={styles.voice} viewBox="0 0 1402 1122" aria-hidden="true">
          <circle className={styles.ping} cx="1144" cy="57" r="43" fill="none" stroke="var(--accent)" strokeWidth="5" />
          <g className={styles.speaking}>
            <path fill="#171a13" d="M1019 236L1089 252Q1072 314 1036 296Q1015 286 1019 236Z" />
            <g transform="translate(1051 267) rotate(14)" stroke="#99efba" strokeWidth="6" strokeLinecap="round">
              {[-24, -12, 0, 12, 24].map((x, index) => (
                <path key={x} d={`M${x} -13v26`} className={styles.bar} style={{ animationDelay: `${index * -0.09}s` }} />
              ))}
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}

export default function HeroConversation() {
  const scene = useRef<HTMLElement>(null);
  const visible = useInView(scene, { amount: 0.35 });
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState<boolean | null>(null);
  const [reading, setReading] = useState(false);
  const [index, setIndex] = useState(0);
  const autoplay = playing ?? !(visible && reduced);
  const running = autoplay && visible;
  const { question, reply, topic, href } = exchanges[index];

  useEffect(() => {
    if (!running || reading) return;
    const timer = window.setTimeout(() => setIndex(i => (i + 1) % exchanges.length), 7500);
    return () => window.clearTimeout(timer);
  }, [running, reading, index]);

  function select(next: number) {
    setPlaying(false);
    setReading(false);
    setIndex((next + exchanges.length) % exchanges.length);
  }

  const bubbleEvents = {
    onMouseEnter: () => setReading(true),
    onMouseLeave: () => setReading(false),
    onFocus: () => setPlaying(false),
  };
  const response = (
    <span className={styles.bubble} key={topic}>
      {reply} <br /><strong>{topic}</strong> <FiArrowUpRight aria-hidden="true" />
    </span>
  );

  return (
    <figure className={`hero-illustration ${styles.scene}`} ref={scene}
      aria-label="Khaled and his AI assistant" data-running={running}>
      <Characters exchange={index} />
      <div className={styles.dialogue} aria-live={autoplay ? "off" : "polite"} aria-atomic="true">
        <button type="button" className={styles.question} {...bubbleEvents} onClick={() => select(index + 1)}
          aria-label={`Khaled asks, ${question} Next conversation`}>
          <span className={styles.bubble} key={question}>{question}</span>
        </button>
        {href ? (
          <a className={styles.reply} href={href} {...bubbleEvents} onClick={() => setPlaying(false)}>{response}</a>
        ) : (
          <button type="button" className={styles.reply} {...bubbleEvents} onClick={event => {
            setPlaying(false);
            event.currentTarget.dispatchEvent(new Event("open-portfolio-chat", { bubbles: true }));
          }}>{response}</button>
        )}
      </div>
      <figcaption className={styles.controls}>
        <button type="button" aria-label="Previous conversation" onClick={() => select(index - 1)}>
          <FiArrowLeft />
        </button>
        <div className={styles.dots}>
          {exchanges.map((item, i) => (
            <button type="button" key={item.topic} aria-label={`Conversation ${i + 1} of ${exchanges.length}, ${item.topic}`}
              aria-current={i === index ? "true" : undefined} onClick={() => select(i)} />
          ))}
        </div>
        <button type="button" aria-label="Next conversation" onClick={() => select(index + 1)}>
          <FiArrowRight />
        </button>
        <button type="button" aria-label={autoplay ? "Pause conversations" : "Play conversations"}
          onClick={() => setPlaying(!autoplay)}>
          {autoplay ? <FiPause /> : <FiPlay />}
        </button>
      </figcaption>
    </figure>
  );
}
