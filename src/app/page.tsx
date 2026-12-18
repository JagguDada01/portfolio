'use client';

import { useState } from 'react';
import HeroCarousel from '@/components/HeroCarousel';
import ProjectsSection from '@/components/ProjectsSection';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <main className="w-full min-h-screen">
      <HeroCarousel
        activeIndex={activeIndex}
        onChangeIndex={setActiveIndex}
      />
      <ProjectsSection />
      <AboutSection />
      <ContactSection activeIndex={activeIndex} />
    </main>
  );
}
