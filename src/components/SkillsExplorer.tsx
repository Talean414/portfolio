"use client";

import { useState } from "react";
import Link from "next/link";
import { SKILLS } from "@/data/portfolio";

const TAB_KEYS = Object.keys(SKILLS);

export function SkillsExplorer() {
  const [activeTab, setActiveTab] = useState(TAB_KEYS[0]);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Skill categories">
        {TAB_KEYS.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition cursor-pointer ${
              activeTab === tab
                ? "bg-lime-400 text-zinc-950"
                : "bg-white/5 border border-white/10 text-zinc-300 hover:bg-white/10"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {SKILLS[activeTab].map((skill) => {
          const tierStyle =
            skill.tier === "Primary"
              ? "bg-lime-400/15 text-lime-400 border-lime-400/30"
              : skill.tier === "Core"
              ? "bg-sky-400/10 text-sky-300 border-sky-400/25"
              : "bg-white/5 text-zinc-300 border-white/10";

          return (
            <div
              key={skill.name}
              className="bg-zinc-900 border border-white/10 rounded-2xl p-5 hover:border-lime-400/35 transition flex flex-col"
            >
              <div className="flex items-start justify-between gap-3 mb-2.5">
                <h3 className="font-bold text-base text-white">{skill.name}</h3>
                <span
                  className={`text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full border shrink-0 ${tierStyle}`}
                >
                  {skill.tier}
                </span>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed flex-1">{skill.detail}</p>
              <div className="mt-4 pt-3 border-t border-white/5 flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] text-zinc-500 mr-1">Verified in:</span>
                {skill.usedIn.map((u) => (
                  <Link
                    key={u.slug}
                    href={`/projects/${u.slug}`}
                    className="text-[11px] font-mono bg-white/5 hover:bg-lime-400/15 hover:text-lime-400 border border-white/10 hover:border-lime-400/30 rounded-full px-2.5 py-0.5 text-zinc-300 transition"
                  >
                    {u.label}
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
