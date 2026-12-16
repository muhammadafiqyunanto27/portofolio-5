import { approachStages } from '../data/studio';
import { Reveal } from './MotionPrimitives';

export function ApproachSection() {
  return (
    <section
      id="approach"
      className="py-20 sm:py-28 border-t hairline"
      aria-labelledby="approach-heading"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Visual Storytelling Column */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="space-y-2.5">
              <p className="text-sm text-[#789B96] font-medium">Approach</p>
              <h2 id="approach-heading" className="heading-section text-[#E9ECEA]">
                How surfaces, motion, and code come together.
              </h2>
            </div>

            <div className="rounded-[24px] overflow-hidden border border-[#E9ECEA]/12 bg-[#24292B] aspect-[4/3]">
              <img
                src="/images/approach-light.webp"
                alt="Architectural light casting soft geometry across a calm neutral interior"
                className="w-full h-full object-cover object-center"
                loading="lazy"
                decoding="async"
              />
            </div>
          </Reveal>

          {/* Right Editorial Principles (Not a generic timeline) */}
          <div className="lg:col-span-7 space-y-10 lg:pt-10">
            {approachStages.map((stage, idx) => (
              <Reveal
                key={stage.id}
                delay={idx * 0.06}
                className="pb-8 border-b hairline last:border-b-0 last:pb-0"
              >
                <div className="space-y-3">
                  <h3 className="heading-sub text-[#E9ECEA]">{stage.title}</h3>
                  <p className="text-[#B9C0BE] leading-relaxed max-w-[56ch]">{stage.summary}</p>
                  <p className="text-sm font-mono-tech text-[#C9D99B] pt-1">{stage.principle}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
