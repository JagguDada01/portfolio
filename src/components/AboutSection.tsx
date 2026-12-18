'use client';

import { Award, GraduationCap, Users } from 'lucide-react';
import { SKILL_GROUPS } from '@/data/portfolio';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative w-full py-20 sm:py-28 px-4 sm:px-10 bg-[#181818] border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Bio + Milestones */}
          <div className="lg:col-span-6">
            <p
              className="text-xs font-semibold uppercase text-white/60 mb-3"
              style={{ letterSpacing: '0.18em' }}
            >
              ABOUT & CREDENTIALS
            </p>
            <h2
              className="text-white uppercase leading-none mb-6"
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: 'clamp(42px, 7vw, 80px)',
                letterSpacing: '-0.02em',
              }}
            >
              BUILDER &amp; PROBLEM SOLVER
            </h2>

            <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-10 max-w-lg">
              First-year B.Tech Computer Science (AI/ML) student focused on
              software development, practical AI tools, and algorithmic problem
              solving with C++, Python, JavaScript, React, Electron, and FastAPI.
            </p>

            {/* Clean Milestone Cards */}
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#F4845F] flex items-center justify-center shrink-0 text-white">
                  <GraduationCap size={20} strokeWidth={2.25} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase text-white/60 tracking-wider mb-1">
                    2025 – 2029 · Education
                  </p>
                  <h3 className="text-base font-bold text-white">
                    B.Tech in Computer Science (AI/ML)
                  </h3>
                  <p className="text-sm text-white/70">
                    Hi-Tech Institute of Engineering &amp; Technology (HIET), Ghaziabad
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#6BBF7A] flex items-center justify-center shrink-0 text-white">
                  <Award size={20} strokeWidth={2.25} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase text-white/60 tracking-wider mb-1">
                    Competitive Programming
                  </p>
                  <h3 className="text-base font-bold text-white">
                    ICPC Asia West Online Round 2026
                  </h3>
                  <p className="text-sm text-white/70">
                    Amritapuri Region — Algorithmic problem solving &amp; DSA
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#E882B4] flex items-center justify-center shrink-0 text-white">
                  <Users size={20} strokeWidth={2.25} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase text-white/60 tracking-wider mb-1">
                    Leadership
                  </p>
                  <h3 className="text-base font-bold text-white">
                    Domain Head — Kaizen Intelligence
                  </h3>
                  <p className="text-sm text-white/70">
                    Kaizen Tech Society · Collaborative development &amp; tech initiatives
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Tech Stack */}
          <div className="lg:col-span-6">
            <p
              className="text-xs font-semibold uppercase text-white/60 mb-3"
              style={{ letterSpacing: '0.18em' }}
            >
              TECH STACK
            </p>
            <h2
              className="text-white uppercase leading-none mb-8"
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: 'clamp(36px, 5vw, 56px)',
                letterSpacing: '-0.02em',
              }}
            >
              TOOLS &amp; SKILLS
            </h2>

            <div className="space-y-6">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.category}
                  className="p-6 rounded-2xl bg-white/[0.04] border border-white/10"
                >
                  <div className="flex items-center gap-2.5 mb-4">
                    <span
                      className="w-3 h-3 rounded-full inline-block"
                      style={{ backgroundColor: group.accent }}
                    />
                    <h3
                      className="text-xs font-semibold uppercase text-white"
                      style={{ letterSpacing: '0.15em' }}
                    >
                      {group.category}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs sm:text-sm font-medium text-white px-4 py-2 rounded-full border border-white/15 bg-white/[0.04]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
