import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { studioInfo } from '../data/studio';
import { usePageReady } from './MotionPrimitives';

interface NavbarProps {
  currentPath: string;
}

const navLinks = [
  { id: 'work', label: 'Work', href: '/#work' },
  { id: 'about', label: 'About', href: '/#about' },
  { id: 'expertise', label: 'Expertise', href: '/#expertise' },
  { id: 'approach', label: 'Approach', href: '/#approach' },
];

export function Navbar({ currentPath }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const prefersReduced = useReducedMotion();
  const pageReady = usePageReady();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (currentPath !== '/') return;
    const sectionIds = navLinks.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: [0.1, 0.35] },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [currentPath]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isProjectPage = currentPath.startsWith('/projects/');

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-40 pointer-events-none pt-4 sm:pt-5"
      initial={prefersReduced ? false : { opacity: 0, y: -14 }}
      animate={pageReady ? { opacity: 1, y: 0 } : prefersReduced ? { opacity: 1 } : { opacity: 0, y: -14 }}
      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="site-container flex justify-center">
        <nav
          aria-label="Primary"
          className={`pointer-events-auto w-full max-w-[780px] flex items-center justify-between gap-4 px-4 sm:px-5 py-2.5 rounded-[999px] transition-all duration-300 ${
            scrolled ? 'glass-smoked' : 'glass-frosted'
          }`}
        >
          <a
            href="/"
            className="font-display text-[1.02rem] font-semibold tracking-[-0.03em] text-[#E9ECEA] pl-1.5 flex items-center gap-1.5"
          >
            <span>{studioInfo.wordmark}</span>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive =
                (isProjectPage && link.id === 'work') ||
                (currentPath === '/' && activeSection === link.id);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`relative px-3.5 py-1.5 text-[0.875rem] rounded-[999px] transition-colors duration-200 inline-block ${
                      isActive
                        ? 'text-[#E9ECEA]'
                        : 'text-[#B9C0BE] hover:text-[#E9ECEA] hover:bg-[#E9ECEA]/[0.05]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-[999px] bg-[#E9ECEA]/10 border border-[#E9ECEA]/14 -z-10"
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden md:flex items-center">
            <motion.a
              href="/#contact"
              whileHover={prefersReduced ? undefined : { scale: 1.02 }}
              whileTap={prefersReduced ? undefined : { scale: 0.97 }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[0.85rem] font-medium text-[#E9ECEA] bg-[#E9ECEA]/[0.08] hover:bg-[#E9ECEA]/[0.14] border border-[#E9ECEA]/15 rounded-[999px] transition-colors duration-200"
            >
              <span>Contact</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C9D99B]" aria-hidden="true" />
            </motion.a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-[999px] text-[#E9ECEA] bg-[#E9ECEA]/[0.07] border border-[#E9ECEA]/12"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </nav>
      </div>

      {/* Distinct Mobile Floating Glass Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden pointer-events-auto site-container mt-2.5"
          >
            <div className="glass-smoked rounded-[22px] p-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3.5 py-3 text-[1rem] font-display text-[#E9ECEA] rounded-[12px] hover:bg-[#E9ECEA]/[0.07] transition-colors flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#789B96]" aria-hidden="true" />
                </a>
              ))}
              <div className="my-1.5 border-t border-[#E9ECEA]/10" />
              <a
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="px-3.5 py-3 text-[0.95rem] font-medium text-[#171A1C] bg-[#E9ECEA] rounded-[14px] flex items-center justify-between"
              >
                <span>Start a conversation</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
