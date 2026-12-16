import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { studioInfo } from '../data/studio';

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  return (
    <section
      ref={containerRef}
      className="pt-28 sm:pt-36 pb-16 sm:pb-24"
      aria-labelledby="hero-heading"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left Editorial Column */}
          <motion.div
            className="lg:col-span-6 space-y-6"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-sm text-[#789B96] font-medium tracking-[-0.01em]">
              {studioInfo.role} · {studioInfo.location}
            </p>

            <h1 id="hero-heading" className="heading-hero text-[#E9ECEA] max-w-[16ch]">
              {studioInfo.heroHeading}
            </h1>

            <p className="text-[var(--text-body-lg)] text-[#B9C0BE] max-w-[48ch] leading-relaxed">
              {studioInfo.heroDescription}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[999px] bg-[#E9ECEA] text-[#171A1C] text-sm font-medium hover:bg-[#C9D99B] transition-colors duration-200"
              >
                <span>View selected work</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[999px] glass-frosted glass-interactive text-[#E9ECEA] text-sm font-medium"
              >
                <span>Inquire for 2026</span>
                <ArrowUpRight className="w-4 h-4 text-[#C9D99B]" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Photographic + Glass Composition */}
          <motion.div
            className="lg:col-span-6"
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative rounded-[28px] overflow-hidden border border-[#E9ECEA]/12 bg-[#24292B] aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/4]">
              <motion.img
                src="/images/hero-architecture.webp"
                alt="Contemporary dark glass and concrete architectural facade reflecting muted northern light"
                className="w-full h-full object-cover object-center scale-[1.04]"
                style={prefersReduced ? undefined : { y: imageY }}
                width={1200}
                height={960}
                loading="eager"
                decoding="async"
              />

              {/* Subtle bottom scrim for legibility */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#171A1C]/75 via-[#171A1C]/15 to-transparent pointer-events-none"
                aria-hidden="true"
              />

              {/* Functional Glass Surface interacting directly with the photograph */}
              <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5 glass-smoked rounded-[20px] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-xs font-mono-tech text-[#C9D99B]">Featured Engagement</p>
                  <p className="font-display text-sm sm:text-base text-[#E9ECEA] font-medium">
                    Vesterbro Acoustics — Spatial Platform
                  </p>
                </div>
                <a
                  href="/projects/vesterbro-acoustics"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#E9ECEA] hover:text-[#C9D99B] transition-colors shrink-0"
                >
                  <span>Case study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
