import { PropsWithChildren } from 'react';

const words = [
  'Humanitarian Technology',
  'Sustainable Development',
  'Community Impact',
  'Tech For Good',
  'Clean Energy',
  'Accessible Health',
  'STEM Education',
];

/** Text band in brand colours. */
export const Marquee = () => {
  return (
    <section className="py-10 lg:py-14" aria-label="Our values">
      <style>{MarqueeCSS}</style>
      <div className="-rotate-1 bg-gradient-to-r from-ieee-700 via-ieee-600 to-ieee-700 py-4 shadow-xl shadow-ieee-900/10">
        <MarqueeBlock>
          {words.map(word => (
            <span
              key={word}
              className="flex items-center gap-8 whitespace-nowrap font-display text-2xl md:text-3xl font-extrabold uppercase tracking-tight text-white"
            >
              {word}
              <span className="size-2.5 rounded-full bg-sight-400" />
            </span>
          ))}
        </MarqueeBlock>
      </div>
    </section>
  );
};

const MarqueeBlock = (props: PropsWithChildren<{ reverse?: boolean }>) => (
  <div className="group/marquee flex overflow-hidden select-none gap-8 [--duration:45s]">
    {[0, 1].map(copy => (
      <div
        key={copy}
        aria-hidden={copy === 1}
        className={`marquee__group shrink-0 flex items-center justify-around gap-8 min-w-full animate-[scroll_var(--duration)_linear_infinite] group-hover/marquee:[animation-play-state:paused] ${
          props.reverse ? '[animation-direction:reverse]' : ''
        }`}
      >
        {props.children}
      </div>
    ))}
  </div>
);

const MarqueeCSS = `
  @media (prefers-reduced-motion: reduce) {
    .marquee__group {
      animation-play-state: paused;
    }
  }

  @keyframes scroll {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(calc(-100% - 2rem));
    }
  }
`;
