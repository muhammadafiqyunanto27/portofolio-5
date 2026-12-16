import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { expertiseItems } from '../data/studio';
import { Reveal } from './MotionPrimitives';

export function ExpertiseSection() {
  const [activeId, setActiveId] = useState(expertiseItems[0].id);
  const prefersReduced = useReducedMotion();

  const activeItem =
    expertiseItems.find((item) => item.id === activeId) ?? expertiseItems[0];

  return (
    <section
      id="expertise"
      className="py-20 sm:py-28 border-t hairline"
      aria-labelledby="expertise-heading"
    >
      <div className="site-container">
        <Reveal className="space-y-2.5 mb-12 sm:mb-14">
          <p className="text-sm text-[#789B96] font-medium">Expertise</p>
          <h2 id="expertise-heading" className="heading-section text-[#E9ECEA] max-w-[22ch]">
            Focused capabilities across design and engineering.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Interactive List */}
          <div className="lg:col-span-6 divide-y divide-[#E9ECEA]/10 border-y border-[#E9ECEA]/10">
            {expertiseItems.map((item) => {
              const isSelected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  aria-pressed={isSelected}
                  className={`w-full text-left py-5 px-3 sm:px-4 flex items-center justify-between gap-4 transition-colors duration-200 rounded-[12px] ${
                    isSelected
                      ? 'bg-[#E9ECEA]/[0.05] text-[#E9ECEA]'
                      : 'text-[#B9C0BE] hover:text-[#E9ECEA] hover:bg-[#E9ECEA]/[0.025]'
                  }`}
                >
                  <div className="space-y-1">
                    <span className="font-display text-lg font-medium block">
                      {item.title}
                    </span>
                    <span className="text-sm text-[#8F9896] block">{item.summary}</span>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isSelected ? 'text-[#C9D99B] translate-x-0.5' : 'text-[#8F9896]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Detail Glass Panel */}
          <div className="lg:col-span-6">
            <div className="glass-frosted rounded-[24px] p-6 sm:p-8 min-h-[260px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-6"
                >
                  <div className="space-y-3">
                    <h3 className="heading-sub text-[#E9ECEA]">{activeItem.title}</h3>
                    <p className="text-[#B9C0BE] leading-relaxed">{activeItem.details}</p>
                  </div>

                  <div className="pt-5 border-t border-[#E9ECEA]/12 space-y-2.5">
                    <p className="text-xs font-mono-tech text-[#8F9896]">Core Focus</p>
                    <ul className="space-y-2">
                      {activeItem.focusAreas.map((area) => (
                        <li
                          key={area}
                          className="text-sm text-[#E9ECEA] flex items-center gap-2.5"
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#789B96] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
