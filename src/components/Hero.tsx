import Image from "next/image";

export function Hero() {
  return (
    <section className="relative z-10 flex min-h-[calc(100svh-120px)] items-center px-6 lg:px-10">
      <div className="mx-auto w-full max-w-[1600px]">
        <div className="relative py-16 lg:py-24">
          {/* Giant background squid mark — soft watermark behind the headline */}
          <div
            className="pointer-events-none absolute inset-x-0 top-1/2 z-0 flex -translate-y-1/2 justify-center animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="relative h-[60vh] w-[90vw] max-w-[1100px] opacity-[0.08]">
              <Image
                src="/logos/Lattice Subsea Logo.png"
                alt=""
                fill
                priority
                className="object-contain"
                sizes="(max-width: 1100px) 90vw, 1100px"
              />
            </div>
          </div>

          {/* Foreground content */}
          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Eyebrow */}
            <p
              className="mb-10 font-mono text-[10px] uppercase tracking-[0.4em] text-ink-200 animate-fade-up"
              style={{ animationDelay: "0.1s" }}
            >
              <span className="mr-3 inline-block h-px w-8 align-middle bg-ink-300" />
              Undersea Robotics
              <span className="ml-3 inline-block h-px w-8 align-middle bg-ink-300" />
            </p>

            {/* The headline — plain Arial, one line. */}
            <h1
              className="font-medium text-white animate-fade-up text-[clamp(2.75rem,9.5vw,9rem)] leading-[1.0] tracking-tightest"
              style={{ animationDelay: "0.2s", fontFamily: "Arial, sans-serif" }}
            >
              The future of subsea robotics.
            </h1>

            {/* CTA */}
            <div
              className="mt-16 flex flex-col items-center gap-6 animate-fade-up sm:flex-row sm:gap-10"
              style={{ animationDelay: "0.4s" }}
            >
              <a
                href="mailto:founders@latticesubsea.com"
                className="group relative inline-flex items-center gap-4 border border-ink-50 px-8 py-4 text-[11px] font-medium uppercase tracking-[0.3em] text-ink-50 transition-colors hover:bg-white hover:text-black"
              >
                <span>Contact the team</span>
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
              <a
                href="mailto:founders@latticesubsea.com"
                className="font-mono text-[11px] uppercase tracking-[0.3em] text-ink-200 transition-colors hover:text-white"
              >
                founders@latticesubsea.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
