'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { HERO_SLIDES } from '@/data/portfolio';

type Role = 'center' | 'left' | 'right' | 'back';

export const GRAIN_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.08'/%3E%3C/svg%3E")`;

const TRANSITION_CURVE = '650ms cubic-bezier(0.4, 0, 0.2, 1)';

function getRole(index: number, activeIndex: number): Role {
  if (index === activeIndex) return 'center';
  if (index === (activeIndex + 3) % 4) return 'left';
  if (index === (activeIndex + 1) % 4) return 'right';
  return 'back';
}

function getRoleStyle(role: Role, isMobile: boolean): React.CSSProperties {
  const base: React.CSSProperties = {
    position: 'absolute',
    aspectRatio: '0.6 / 1',
    willChange: 'transform, filter, opacity',
    transition: [
      `transform ${TRANSITION_CURVE}`,
      `filter ${TRANSITION_CURVE}`,
      `opacity ${TRANSITION_CURVE}`,
      `left ${TRANSITION_CURVE}`,
      `height ${TRANSITION_CURVE}`,
      `bottom ${TRANSITION_CURVE}`,
    ].join(', '),
  };

  switch (role) {
    case 'center':
      return {
        ...base,
        transform: `translateX(-50%) scale(${isMobile ? 1.25 : 1.68})`,
        filter: 'blur(0px)',
        opacity: 1,
        zIndex: 20,
        left: '50%',
        height: isMobile ? '60%' : '92%',
        bottom: isMobile ? '22%' : 0,
      };
    case 'left':
      return {
        ...base,
        transform: 'translateX(-50%) scale(1)',
        filter: 'blur(2px)',
        opacity: 0.85,
        zIndex: 10,
        left: isMobile ? '20%' : '30%',
        height: isMobile ? '16%' : '28%',
        bottom: isMobile ? '32%' : '12%',
        cursor: 'pointer',
      };
    case 'right':
      return {
        ...base,
        transform: 'translateX(-50%) scale(1)',
        filter: 'blur(2px)',
        opacity: 0.85,
        zIndex: 10,
        left: isMobile ? '80%' : '70%',
        height: isMobile ? '16%' : '28%',
        bottom: isMobile ? '32%' : '12%',
        cursor: 'pointer',
      };
    case 'back':
      return {
        ...base,
        transform: 'translateX(-50%) scale(1)',
        filter: 'blur(4px)',
        opacity: 1,
        zIndex: 5,
        left: '50%',
        height: isMobile ? '13%' : '22%',
        bottom: isMobile ? '32%' : '12%',
      };
  }
}

interface HeroCarouselProps {
  activeIndex: number;
  onChangeIndex: (nextIndex: number) => void;
}

export default function HeroCarousel({ activeIndex, onChangeIndex }: HeroCarouselProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    HERO_SLIDES.forEach(({ src }) => {
      const img = new Image();
      img.src = src;
    });

    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const navigate = (direction: 'next' | 'prev') => {
    if (isAnimating) return;
    setIsAnimating(true);
    const nextIdx =
      direction === 'next' ? (activeIndex + 1) % 4 : (activeIndex + 3) % 4;
    onChangeIndex(nextIdx);
    timerRef.current = window.setTimeout(() => {
      setIsAnimating(false);
    }, 650);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') navigate('next');
      if (e.key === 'ArrowLeft') navigate('prev');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: activeSlide.bg,
        transition: `background-color ${TRANSITION_CURVE}`,
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div className="relative w-full overflow-hidden" style={{ height: '100vh' }}>
        {/* 1. Grain overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: 50,
            opacity: 0.4,
            backgroundImage: GRAIN_SVG,
            backgroundSize: '200px 200px',
            backgroundRepeat: 'repeat',
          }}
        />

        {/* 2. Giant ghost text */}
        <div
          className="absolute inset-x-0 flex items-center justify-center pointer-events-none select-none uppercase"
          style={{
            zIndex: 2,
            top: '18%',
            fontFamily: "'Anton', sans-serif",
            fontSize: 'clamp(78px, 23vw, 340px)',
            fontWeight: 900,
            color: '#FFFFFF',
            opacity: 1,
            lineHeight: 1,
            letterSpacing: '-0.02em',
            whiteSpace: 'nowrap',
          }}
        >
          {activeSlide.ghostText}
        </div>

        {/* 3. Top-left brand label & top-right clean nav */}
        <div
          className="absolute top-6 left-4 sm:left-8 text-xs font-semibold uppercase text-white select-none"
          style={{
            zIndex: 60,
            opacity: 0.9,
            letterSpacing: '0.18em',
          }}
        >
          JAGJEET.DEV
        </div>

        <nav
          aria-label="Primary navigation"
          className="absolute top-6 right-4 sm:right-8 flex items-center gap-5 sm:gap-7"
          style={{ zIndex: 60 }}
        >
          {[
            { label: 'Projects', href: '#projects' },
            { label: 'About', href: '#about' },
            { label: 'Contact', href: '#contact' },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase text-white opacity-80 hover:opacity-100 transition-opacity duration-150"
              style={{ letterSpacing: '0.18em' }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* 4. Carousel */}
        <div className="absolute inset-0" style={{ zIndex: 3 }}>
          {HERO_SLIDES.map((item, idx) => {
            const role = getRole(idx, activeIndex);
            const onFigurineClick =
              role === 'left'
                ? () => navigate('prev')
                : role === 'right'
                  ? () => navigate('next')
                  : undefined;

            return (
              <div
                key={item.src}
                onClick={onFigurineClick}
                style={getRoleStyle(role, isMobile)}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  draggable={false}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    objectPosition: 'bottom center',
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* 5. Bottom-left text + nav buttons */}
        <div
          className="absolute bottom-6 left-4 sm:bottom-20 sm:left-24"
          style={{ zIndex: 60, maxWidth: '330px' }}
        >
          <p
            className="font-bold uppercase tracking-widest mb-2 sm:mb-3 text-base sm:text-[22px] text-white"
            style={{ opacity: 0.95, letterSpacing: '0.02em' }}
          >
            {activeSlide.title}
          </p>
          <p
            className="hidden sm:block text-xs sm:text-sm text-white mb-4 sm:mb-5"
            style={{ opacity: 0.85, lineHeight: 1.6 }}
          >
            {activeSlide.description}
          </p>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => navigate('prev')}
              className="w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center bg-transparent border-2 border-white text-white cursor-pointer hover:scale-[1.08] hover:bg-white/[0.12]"
              style={{
                transition: 'transform 150ms, background-color 150ms',
              }}
            >
              <ArrowLeft size={26} strokeWidth={2.25} />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => navigate('next')}
              className="w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center bg-transparent border-2 border-white text-white cursor-pointer hover:scale-[1.08] hover:bg-white/[0.12]"
              style={{
                transition: 'transform 150ms, background-color 150ms',
              }}
            >
              <ArrowRight size={26} strokeWidth={2.25} />
            </button>

            <span
              className="ml-2 text-xs font-semibold text-white/80 tracking-[0.18em] uppercase"
            >
              0{activeIndex + 1} / 04
            </span>
          </div>
        </div>

        {/* 6. Bottom-right link */}
        <div
          className="absolute bottom-6 right-4 sm:bottom-20 sm:right-10"
          style={{ zIndex: 60 }}
        >
          <a
            href={activeSlide.ctaHref}
            className="flex items-center gap-2 sm:gap-3 text-white uppercase no-underline opacity-95 hover:opacity-100 transition-opacity duration-200"
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: 'clamp(20px, 4vw, 56px)',
              fontWeight: 400,
              letterSpacing: '-0.02em',
              lineHeight: 1,
            }}
          >
            <span>{activeSlide.ctaLabel}</span>
            <ArrowRight className="w-5 h-5 sm:w-8 sm:h-8" strokeWidth={2.25} />
          </a>
        </div>
      </div>
    </section>
  );
}
