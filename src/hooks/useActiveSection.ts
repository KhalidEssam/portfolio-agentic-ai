"use client";

import { useState, useEffect } from "react";

export function useActiveSection() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("main > section[id]");
    const update = () => {
      let current = "hero";
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= 122) current = section.id;
      });
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(atEnd ? "contact" : current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return active;
}
