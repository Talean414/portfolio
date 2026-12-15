"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";

export function HeroTypewriter() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typed, setTyped] = useState(PROFILE.roles[0]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      return;
    }

    const roleText = PROFILE.roles[roleIndex];
    let i = 0;
    let nextTimer: number | undefined;

    const interval = window.setInterval(() => {
      i += 1;
      setTyped(roleText.slice(0, i));
      if (i >= roleText.length) {
        window.clearInterval(interval);
        nextTimer = window.setTimeout(() => {
          setTyped("");
          setRoleIndex((r) => (r + 1) % PROFILE.roles.length);
        }, 2400);
      }
    }, 52);

    return () => {
      window.clearInterval(interval);
      if (nextTimer) window.clearTimeout(nextTimer);
    };
  }, [roleIndex]);

  return (
    <span className="text-lime-400 font-mono text-base lg:text-lg">
      {typed}
      <span className="animate-blink" aria-hidden="true">
        |
      </span>
    </span>
  );
}
