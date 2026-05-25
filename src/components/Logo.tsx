import Image from "next/image";

type LogoProps = {
  className?: string;
  showWordmark?: boolean;
};

/**
 * Logo — squid mark + wordmark.
 *
 * Hover micro-interaction:
 *   The squid darts forward (translate-x + slight scale-up) with a soft white
 *   drop-shadow glow — like a cephalopod jetting through ink — while the
 *   wordmark's letter-spacing eases wider, "making room" for it. All wrapped in
 *   `motion-safe:` so reduced-motion users see only the color change.
 *
 * Font: `font-sans` (Inter) — same family used by the headline so the two
 * elements read as one typographic system.
 */
export function Logo({ className = "", showWordmark = true }: LogoProps) {
  return (
    <div className={`group flex cursor-pointer items-center gap-3 ${className}`}>
      <Image
        src="/logos/Lattice Subsea Logo.png"
        alt="Lattice Subsea"
        width={234}
        height={122}
        priority
        className={[
          "h-7 w-auto",
          "transition-[transform,filter] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
          "motion-safe:group-hover:translate-x-1.5",
          "motion-safe:group-hover:scale-[1.08]",
          "group-hover:[filter:drop-shadow(0_0_14px_rgba(255,255,255,0.55))]",
        ].join(" ")}
      />
      {showWordmark && (
        <span
          className={[
            "font-sans text-[13px] font-medium uppercase text-ink-50 tracking-[0.32em]",
            "transition-[letter-spacing,color] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
            "motion-safe:group-hover:tracking-[0.4em]",
            "group-hover:text-white",
          ].join(" ")}
        >
          Lattice Subsea
        </span>
      )}
    </div>
  );
}
