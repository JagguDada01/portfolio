'use client';

import { useState } from 'react';
import { ArrowRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { HERO_SLIDES, SOCIAL_LINKS } from '@/data/portfolio';
import { GRAIN_SVG } from './HeroCarousel';

interface ContactSectionProps {
  activeIndex: number;
}

const EMAIL = 'jagjeetkumarmaurya121122@gmail.com';

export default function ContactSection({ activeIndex }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const bgColor = HERO_SLIDES[activeIndex].bg;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <footer
      id="contact"
      className="relative w-full py-20 sm:py-28 px-4 sm:px-10 overflow-hidden"
      style={{
        backgroundColor: bgColor,
        transition: 'background-color 650ms cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      {/* Grain overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 1,
          opacity: 0.4,
          backgroundImage: GRAIN_SVG,
          backgroundSize: '200px 200px',
          backgroundRepeat: 'repeat',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <p
          className="text-xs font-semibold uppercase text-white/90 mb-4"
          style={{ letterSpacing: '0.18em' }}
        >
          GET IN TOUCH
        </p>

        <h2
          className="text-white uppercase leading-none mb-8"
          style={{
            fontFamily: "'Anton', sans-serif",
            fontSize: 'clamp(52px, 11vw, 140px)',
            letterSpacing: '-0.02em',
          }}
        >
          LET&apos;S BUILD TOGETHER
        </h2>

        {/* Contact Action Row */}
        <div className="flex flex-wrap items-center gap-4 mb-12">
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center gap-3 px-6 py-4 rounded-full border-2 border-white text-white font-semibold text-sm sm:text-base hover:bg-white/[0.12] hover:scale-[1.03]"
            style={{ transition: 'transform 150ms, background-color 150ms' }}
          >
            <Mail size={20} strokeWidth={2.25} />
            <span>{EMAIL}</span>
            <ArrowRight size={20} strokeWidth={2.25} />
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-5 py-4 rounded-full border-2 border-white text-white font-semibold text-xs sm:text-sm uppercase cursor-pointer hover:bg-white/[0.12] hover:scale-[1.05]"
            style={{
              letterSpacing: '0.12em',
              transition: 'transform 150ms, background-color 150ms',
            }}
          >
            {copied ? <Check size={18} strokeWidth={2.25} /> : <Copy size={18} strokeWidth={2.25} />}
            <span>{copied ? 'COPIED' : 'COPY EMAIL'}</span>
          </button>
        </div>

        {/* Location & Phone */}
        <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-white/90 mb-14">
          <span className="inline-flex items-center gap-2">
            <MapPin size={16} strokeWidth={2.25} />
            Ghaziabad, India
          </span>
          <a
            href="tel:+917257044613"
            className="inline-flex items-center gap-2 hover:underline"
          >
            <Phone size={16} strokeWidth={2.25} />
            +91 7257044613
          </a>
        </div>

        {/* Bottom Socials & Copyright */}
        <div className="pt-8 border-t border-white/25 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-5 sm:gap-7">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold uppercase text-white/90 hover:text-white transition-opacity"
                style={{ letterSpacing: '0.16em' }}
              >
                {item.label} ↗
              </a>
            ))}
          </div>

          <p
            className="text-xs font-semibold uppercase text-white/80"
            style={{ letterSpacing: '0.16em' }}
          >
            © 2026 JAGJEET KUMAR
          </p>
        </div>
      </div>
    </footer>
  );
}
