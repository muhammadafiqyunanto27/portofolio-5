import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { studioInfo } from '../data/studio';
import { Reveal } from './MotionPrimitives';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(studioInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 border-t hairline"
      aria-labelledby="contact-heading"
    >
      <div className="site-container">
        <Reveal>
          <div className="relative rounded-[28px] overflow-hidden glass-frosted glass-interactive p-7 sm:p-11 lg:p-14">
            <div className="max-w-[640px] space-y-6">
              <p className="text-sm text-[#789B96] font-medium">Contact</p>
              <h2 id="contact-heading" className="heading-section text-[#E9ECEA]">
                Planning a new digital platform or product redesign?
              </h2>
              <p className="text-[var(--text-body-lg)] text-[#B9C0BE] leading-relaxed">
                I take on a limited number of independent engagements each quarter. Share a brief note about your timeline and goals, and I will respond within two business days.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href={`mailto:${studioInfo.email}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[999px] bg-[#E9ECEA] text-[#171A1C] text-sm font-medium hover:bg-[#C9D99B] transition-colors duration-200"
                >
                  <span>{studioInfo.email}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[999px] glass-smoked glass-interactive text-sm text-[#E9ECEA]"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#C9D99B]" aria-hidden="true" />
                      <span>Address copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#B9C0BE]" aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
