import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';
import { ImageReveal, Reveal } from './MotionPrimitives';

export function SelectedWorks() {
  const [first, second, third, fourth] = projects;

  return (
    <section id="work" className="py-16 sm:py-24 border-t hairline" aria-labelledby="work-heading">
      <div className="site-container">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-14">
          <div className="space-y-2">
            <p className="text-sm text-[#789B96] font-medium">Selected Works</p>
            <h2 id="work-heading" className="heading-section text-[#E9ECEA] max-w-[22ch]">
              Recent digital platforms and interface systems.
            </h2>
          </div>
          <p className="text-sm text-[#B9C0BE] max-w-[38ch]">
            Each engagement pairs restrained visual direction with tactile interaction and clean frontend engineering.
          </p>
        </Reveal>

        <div className="space-y-8 sm:space-y-10">
          {/* 1. Full-width Feature Composition (height-constrained for balance) */}
          {first && (
            <ImageReveal>
              <a
                href={`/projects/${first.slug}`}
                className="group block relative rounded-[28px] overflow-hidden border border-[#E9ECEA]/12 bg-[#24292B]"
              >
                <div className="aspect-[16/10] sm:aspect-[21/9] max-h-[500px] overflow-hidden">
                  <img
                    src={first.coverImage}
                    alt={first.coverAlt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    style={{ objectPosition: first.coverPosition ?? 'center' }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#171A1C]/85 via-[#171A1C]/20 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6 glass-smoked rounded-[20px] p-4 sm:p-6 flex flex-col md:flex-row md:items-end justify-between gap-4 transition-colors duration-300 group-hover:border-[#E9ECEA]/25">
                  <div className="space-y-1.5 max-w-[54ch]">
                    <div className="flex items-center gap-3 text-xs font-mono-tech text-[#B9C0BE]">
                      <span>{first.year}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#789B96]">{first.category}</span>
                    </div>
                    <h3 className="heading-sub text-[#E9ECEA] group-hover:text-[#C9D99B] transition-colors">
                      {first.title}
                    </h3>
                    <p className="text-sm text-[#B9C0BE] line-clamp-2">{first.summary}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E9ECEA] group-hover:text-[#C9D99B] transition-colors shrink-0">
                    <span>Explore project</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </ImageReveal>
          )}

          {/* 2 & 3. Balanced Editorial Pair (7 / 5 split with aligned heights) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
            {second && (
              <ImageReveal className="lg:col-span-7" delay={0.05}>
                <a href={`/projects/${second.slug}`} className="group block space-y-4">
                  <div className="relative rounded-[24px] overflow-hidden border border-[#E9ECEA]/12 bg-[#24292B] aspect-[16/10] max-h-[390px]">
                    <img
                      src={second.coverImage}
                      alt={second.coverAlt}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      style={{ objectPosition: second.coverPosition ?? 'center' }}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="flex items-start justify-between gap-4 px-1">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5 text-xs font-mono-tech text-[#8F9896]">
                        <span>{second.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{second.category}</span>
                      </div>
                      <h3 className="heading-sub text-[#E9ECEA] group-hover:text-[#C9D99B] transition-colors">
                        {second.title}
                      </h3>
                      <p className="text-sm text-[#B9C0BE] max-w-[46ch]">{second.summary}</p>
                    </div>
                    <span className="mt-1 inline-flex items-center justify-center w-9 h-9 rounded-[999px] glass-inset text-[#E9ECEA] group-hover:border-[#E9ECEA]/25 shrink-0 transition-colors">
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </ImageReveal>
            )}

            {third && (
              <ImageReveal className="lg:col-span-5" delay={0.1}>
                <a href={`/projects/${third.slug}`} className="group block space-y-4">
                  <div className="relative rounded-[24px] overflow-hidden border border-[#E9ECEA]/12 bg-[#24292B] aspect-[16/10] lg:aspect-[11/10] max-h-[390px]">
                    <img
                      src={third.coverImage}
                      alt={third.coverAlt}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      style={{ objectPosition: third.coverPosition ?? 'center' }}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="flex items-start justify-between gap-4 px-1">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5 text-xs font-mono-tech text-[#8F9896]">
                        <span>{third.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{third.category}</span>
                      </div>
                      <h3 className="heading-sub text-[#E9ECEA] group-hover:text-[#C9D99B] transition-colors">
                        {third.title}
                      </h3>
                      <p className="text-sm text-[#B9C0BE]">{third.summary}</p>
                    </div>
                    <span className="mt-1 inline-flex items-center justify-center w-9 h-9 rounded-[999px] glass-inset text-[#E9ECEA] group-hover:border-[#E9ECEA]/25 shrink-0 transition-colors">
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              </ImageReveal>
            )}
          </div>

          {/* 4. Horizontal Editorial Split */}
          {fourth && (
            <Reveal delay={0.08}>
              <a
                href={`/projects/${fourth.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center glass-translucent glass-interactive rounded-[28px] p-4 sm:p-5"
              >
                <div className="lg:col-span-7 rounded-[20px] overflow-hidden aspect-[16/10] max-h-[380px] bg-[#171A1C]">
                  <img
                    src={fourth.coverImage}
                    alt={fourth.coverAlt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    style={{ objectPosition: fourth.coverPosition ?? 'center' }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="lg:col-span-5 p-2 sm:p-4 space-y-3.5">
                  <div className="flex items-center gap-2.5 text-xs font-mono-tech text-[#8F9896]">
                    <span>{fourth.year}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#789B96]">{fourth.category}</span>
                  </div>
                  <h3 className="heading-sub text-[#E9ECEA] group-hover:text-[#C9D99B] transition-colors">
                    {fourth.title}
                  </h3>
                  <p className="text-sm text-[#B9C0BE] leading-relaxed">{fourth.summary}</p>
                  <div className="pt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#E9ECEA]">
                    <span>Read case study</span>
                    <ArrowUpRight className="w-4 h-4 text-[#C9D99B] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </div>
                </div>
              </a>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
