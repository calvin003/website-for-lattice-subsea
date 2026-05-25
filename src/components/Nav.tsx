import { Logo } from "./Logo";

export function Nav() {
  return (
    <header className="relative z-30">
      <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-6 py-6 lg:px-10 lg:py-8">
        <Logo />

        <a
          href="mailto:founders@latticesubsea.com"
          className="group inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-ink-50 transition-colors hover:text-white"
        >
          Contact
          <svg
            width="22"
            height="8"
            viewBox="0 0 22 8"
            fill="none"
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            <path
              d="M0 4H21M21 4L17 1M21 4L17 7"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>
        </a>
      </div>
    </header>
  );
}
