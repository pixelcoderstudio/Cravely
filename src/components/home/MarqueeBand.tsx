const WORDS = [
  'Good Food',
  'Great Mood',
  'Made Fresh',
  'Bold Flavors',
  'Cravely',
  'Smashed Daily',
  'Wood-Fired',
  'Slow-Simmered',
];

export function MarqueeBand() {
  return (
    <div className="overflow-hidden border-y border-charcoal/8 bg-butter py-3.5" aria-hidden="true">
      <div className="flex w-max animate-marquee items-center">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {WORDS.map((word) => (
              <span key={`${copy}-${word}`} className="flex items-center">
                <span className="px-6 font-display text-sm font-extrabold tracking-[0.18em] text-charcoal uppercase sm:text-base">
                  {word}
                </span>
                <span className="h-2 w-2 rounded-full bg-cravely" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
