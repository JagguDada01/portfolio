'use client';

import { ArrowUpRight, Code2 } from 'lucide-react';
import { PROJECTS } from '@/data/portfolio';
import { GRAIN_SVG } from './HeroCarousel';

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative w-full py-20 sm:py-28 px-4 sm:px-10 bg-[#121212]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 sm:mb-16">
          <div>
            <p
              className="text-xs font-semibold uppercase text-white/60 mb-3"
              style={{ letterSpacing: '0.18em' }}
            >
              SELECTED WORK
            </p>
            <h2
              className="text-white uppercase leading-none"
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: 'clamp(44px, 8vw, 96px)',
                letterSpacing: '-0.02em',
              }}
            >
              FEATURED PROJECTS
            </h2>
          </div>

          <a
            href="https://github.com/JagguDada01"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase text-white/80 hover:text-white transition-colors"
            style={{ letterSpacing: '0.18em' }}
          >
            <span>ALL REPOS ON GITHUB</span>
            <ArrowUpRight size={16} strokeWidth={2.25} />
          </a>
        </div>

        {/* Clean Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project, index) => {
            const isFullWidth = index === 4;
            return (
              <article
                key={project.id}
                className={`relative overflow-hidden rounded-3xl p-7 sm:p-10 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${
                  isFullWidth ? 'md:col-span-2' : ''
                }`}
                style={{
                  backgroundColor: project.bg,
                  minHeight: isFullWidth ? '280px' : '340px',
                }}
              >
                {/* Grain overlay */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    opacity: 0.35,
                    backgroundImage: GRAIN_SVG,
                    backgroundSize: '200px 200px',
                    backgroundRepeat: 'repeat',
                  }}
                />

                {/* Giant subtle project index ghost */}
                <div
                  className="absolute right-6 -bottom-4 pointer-events-none select-none uppercase"
                  style={{
                    fontFamily: "'Anton', sans-serif",
                    fontSize: 'clamp(110px, 16vw, 180px)',
                    lineHeight: 0.9,
                    color: '#FFFFFF',
                    opacity: 0.14,
                  }}
                >
                  {project.id}
                </div>

                {/* Top Content */}
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div>
                      <span
                        className="inline-block text-xs font-semibold uppercase text-white/85 mb-2"
                        style={{ letterSpacing: '0.16em' }}
                      >
                        {project.subtitle}
                      </span>
                      <h3
                        className="text-white uppercase leading-none"
                        style={{
                          fontFamily: "'Anton', sans-serif",
                          fontSize: 'clamp(32px, 4.5vw, 52px)',
                          letterSpacing: '-0.01em',
                        }}
                      >
                        {project.name}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.name} live demo`}
                          className="w-11 h-11 rounded-full flex items-center justify-center border-2 border-white text-white hover:scale-[1.08] hover:bg-white/[0.15]"
                          style={{ transition: 'transform 150ms, background-color 150ms' }}
                        >
                          <ArrowUpRight size={20} strokeWidth={2.25} />
                        </a>
                      )}
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.name} GitHub repository`}
                        className="w-11 h-11 rounded-full flex items-center justify-center border-2 border-white text-white hover:scale-[1.08] hover:bg-white/[0.15]"
                        style={{ transition: 'transform 150ms, background-color 150ms' }}
                      >
                        <Code2 size={19} strokeWidth={2.25} />
                      </a>
                    </div>
                  </div>

                  <p
                    className="text-sm sm:text-base text-white/90 max-w-xl mb-8"
                    style={{ lineHeight: 1.6 }}
                  >
                    {project.description}
                  </p>
                </div>

                {/* Bottom Stack Pills */}
                <div className="relative z-10 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-semibold uppercase text-white px-3.5 py-1.5 rounded-full"
                      style={{
                        backgroundColor: project.panel,
                        letterSpacing: '0.08em',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
