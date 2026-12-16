import { studioInfo } from '../data/studio';
import { Reveal } from './MotionPrimitives';

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 border-t hairline" aria-labelledby="about-heading">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Photography */}
          <Reveal className="lg:col-span-5">
            <div className="rounded-[24px] overflow-hidden border border-[#E9ECEA]/12 bg-[#24292B] aspect-[4/5]">
              <img
                src="/images/about-studio.webp"
                alt="Quiet contemporary architectural workspace with natural light across concrete and timber"
                className="w-full h-full object-cover object-center"
                loading="lazy"
                decoding="async"
              />
            </div>
          </Reveal>

          {/* Editorial Biography */}
          <Reveal className="lg:col-span-7 space-y-6" delay={0.08}>
            <p className="text-sm text-[#789B96] font-medium">About</p>
            <h2 id="about-heading" className="heading-section text-[#E9ECEA] max-w-[20ch]">
              Bridging industrial restraint with contemporary software.
            </h2>
            <p className="text-[var(--text-body-lg)] text-[#E9ECEA]/90 leading-relaxed max-w-[54ch]">
              {studioInfo.aboutLead}
            </p>
            <p className="text-[#B9C0BE] leading-relaxed max-w-[54ch]">
              {studioInfo.aboutBody}
            </p>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t hairline">
              <div className="space-y-1">
                <p className="text-xs font-mono-tech text-[#8F9896]">Practice</p>
                <p className="text-sm text-[#E9ECEA]">Independent Studio, Est. Copenhagen</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-mono-tech text-[#8F9896]">Collaboration</p>
                <p className="text-sm text-[#E9ECEA]">Direct with founders, architects &amp; product teams</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
