import { studioInfo } from '../data/studio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t hairline mt-24 sm:mt-32">
      <div className="site-container py-10 sm:py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <a
            href="/"
            className="font-display text-base font-semibold tracking-[-0.03em] text-[#E9ECEA]"
          >
            {studioInfo.wordmark}
          </a>
          <p className="text-sm text-[#8F9896]">
            {studioInfo.name} · {studioInfo.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#B9C0BE]">
          {studioInfo.socials.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#E9ECEA] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <span className="text-[#8F9896]">© {year}</span>
        </div>
      </div>
    </footer>
  );
}
