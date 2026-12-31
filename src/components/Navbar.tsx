"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll } from "motion/react";
import { FiArrowUpRight, FiGlobe, FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useArabic } from "@/hooks/useArabic";

const links = [
  ["hero", "Home", "الرئيسية"], ["projects", "Projects", "مشاريعي"], ["about", "About", "عنّي"],
  ["rawaq", "Rwaq", "رواق"], ["skills", "Skills", "مهاراتي"], ["experience", "Experience", "خبراتي"],
];

function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
  } catch {
    // The current page still works when browser storage is unavailable.
  }
}

export default function Navbar() {
  const ar = useArabic();
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();
  const close = () => setOpen(false);

  function navLinks(mobile = false) {
    return links.map(([id, label, arabicLabel]) => (
      <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
        {ar ? arabicLabel : label}
        {!mobile && id === active && (
          <motion.span layoutId="active-link" className="nav-mark"
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }} />
        )}
      </a>
    ));
  }

  return (
    <nav className="site-nav" aria-label={ar ? "التنقل الرئيسي" : "Main"} onClick={e => {
      if (e.target instanceof Element && e.target.closest("a")) close();
    }} onKeyDown={e => {
      if (e.key === "Escape" && open) { close(); toggle.current?.focus(); }
    }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) close(); }}>
      <div className="shell nav-row">
        <a href="#hero" className="brand" aria-label={ar ? "خالد عصام، الرئيسية" : "Khaled Esam home"}>
          <svg viewBox="0 0 38 36" width="36" height="34" aria-hidden="true" fill="currentColor">
            <path d="M4 2H12V15L25 2H36L4 34Z" />
            <path d="M15 25L21 19L36 34H25Z" fill="var(--accent)" />
          </svg>
          {ar ? "خالد" : "Khaled"}<span>.</span>
        </a>
        <div className="nav-links">{navLinks()}</div>
        <div className="nav-actions">
          <button type="button" className="theme-toggle" onClick={toggleTheme}>
            <span className="hidden dark:block">
              <FiSun aria-hidden="true" /><span className="sr-only">{ar ? "تفعيل الوضع الفاتح" : "Switch to light mode"}</span>
            </span>
            <span className="dark:hidden">
              <FiMoon aria-hidden="true" /><span className="sr-only">{ar ? "تفعيل الوضع الداكن" : "Switch to dark mode"}</span>
            </span>
          </button>
          <a className="language-link" href={ar ? "/" : "/ar"} lang={ar ? "en" : "ar"}
            hrefLang={ar ? "en" : "ar"} onClick={event => {
              if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
              event.preventDefault();
              const { search, hash } = window.location;
              window.history.replaceState(null, "", event.currentTarget.pathname + search + hash);
            }}>
            <FiGlobe aria-hidden="true" />{ar ? "English" : "العربية"}
          </a>
          <a className="button nav-contact" href="#contact">
            {ar ? "لنتحدث" : "Let’s talk"} <FiArrowUpRight />
          </a>
        </div>
        <button type="button" ref={toggle} className="nav-toggle" onClick={() => setOpen(!open)}
          aria-label={ar ? (open ? "إغلاق القائمة" : "فتح القائمة") : (open ? "Close menu" : "Open menu")} aria-expanded={open} aria-controls="mobile-links">
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-links" className="mobile-links" key="menu"
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
            {navLinks(true)}
            <a className="menu-contact" href="#contact">{ar ? "تواصل معي" : "Contact"}</a>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
    </nav>
  );
}
