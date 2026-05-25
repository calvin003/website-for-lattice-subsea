/**
 * Background — pure black with a barely-there vertical hairline grid and a
 * soft top vignette to draw the eye upward. Restrained, Anduril-style.
 */
export function LatticeBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-black" />

      {/* Hairline vertical grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px)",
          backgroundSize: "calc(100vw / 12) 100%",
        }}
      />

      {/* Soft radial spotlight from top */}
      <div className="absolute inset-x-0 top-0 h-[80vh] bg-[radial-gradient(60%_50%_at_50%_0%,rgba(255,255,255,0.06)_0%,transparent_70%)]" />

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-[40vh] bg-gradient-to-t from-black to-transparent" />
    </div>
  );
}
