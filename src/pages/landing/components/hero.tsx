import { m } from 'motion/react';
import { CalendarHeart, ChevronDown, Flag, UsersRound } from 'lucide-react';
import { SITE } from '@/config/site';
import { SightLockup } from '@/components/brand/SightLockup';
import { ActionButton } from '@/components/ui/ActionButton';
import { EASE_OUT } from '@/components/motion/easing';
import { useActivities } from '@/data/useActivities';
import { OFFICERS } from '@/data/officers';

export function Gradients() {
  return (
    <div
      aria-hidden="true"
      className="flex absolute -top-96 start-1/2 transform -translate-x-1/2 w-full pointer-events-none"
    >
      <div className="bg-gradient-to-r from-sight-200/50 to-sight-50 blur-3xl w-[25rem] h-[44rem] rotate-[-60deg] transform -translate-x-[10rem] dark:from-sight-900/40 dark:to-sight-950/40" />
      <div className="bg-gradient-to-tl from-ieee-50 via-ieee-100 to-ieee-50 blur-3xl w-[90rem] h-[50rem] origin-top-left -rotate-12 -translate-x-[15rem] dark:from-ieee-950/70 dark:via-ieee-900/50 dark:to-ieee-950/70" />
    </div>
  );
}

/** Concentric, slowly turning rings behind the lockup: a nod to "sight". */
const SightRings = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[min(150vw,74rem)] -translate-x-1/2 -translate-y-1/2"
  >
    <svg viewBox="0 0 600 600" className="size-full">
      <defs>
        <linearGradient id="ring-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00629B" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#C25100" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <g className="origin-center animate-[spin_80s_linear_infinite]">
        <circle
          cx="300"
          cy="300"
          r="290"
          fill="none"
          stroke="url(#ring-a)"
          strokeWidth="1"
          strokeDasharray="2 10"
          opacity="0.6"
        />
      </g>
      <g className="origin-center animate-[spin_60s_linear_infinite_reverse]">
        <circle
          cx="300"
          cy="300"
          r="235"
          fill="none"
          stroke="url(#ring-a)"
          strokeWidth="1.5"
          strokeDasharray="120 40 4 40"
          opacity="0.45"
        />
      </g>
      <g className="origin-center animate-[spin_45s_linear_infinite]">
        <circle
          cx="300"
          cy="300"
          r="180"
          fill="none"
          stroke="url(#ring-a)"
          strokeWidth="1"
          opacity="0.25"
        />
        <circle cx="300" cy="120" r="5" fill="#C25100" />
        <circle cx="480" cy="300" r="3.5" fill="#00629B" />
      </g>
    </svg>
  </div>
);

const fadeIn = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE_OUT },
});

export const Hero = () => {
  const { past } = useActivities();
  const facts = [
    { icon: Flag, value: SITE.founded, label: 'Founded at INSAT' },
    { icon: CalendarHeart, value: `${past.length}`, label: 'Activities run' },
    { icon: UsersRound, value: OFFICERS.length, label: 'Officers leading' },
  ];

  return (
    <section className="relative isolate flex min-h-[calc(100svh-6rem)] flex-col items-center justify-center overflow-hidden px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <SightRings />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 h-[40rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgb(251_248_244/0.9),transparent)] dark:bg-[radial-gradient(closest-side,rgb(6_19_31/0.85),transparent)]"
      />

      <m.span {...fadeIn(0)} className="eyebrow mb-8 !px-4 !py-1.5 !text-sm">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-sight-500 opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-sight-600 dark:bg-sight-400" />
        </span>
        {SITE.tagline} · Technology that serves people
      </m.span>

      <h1 className="sr-only">IEEE SIGHT INSAT: Special Interest Group on Humanitarian Technology</h1>
      <SightLockup size="hero" animated />

      <m.p
        {...fadeIn(1)}
        className="mx-auto mt-10 max-w-3xl text-center text-lg leading-relaxed text-gray-700 md:text-2xl md:leading-relaxed dark:text-gray-300"
      >
        Students at INSAT turning engineering into real-world impact: working with local
        communities on health, energy, education and the environment, sustainably and hands-on.
      </m.p>

      <m.div {...fadeIn(1.15)} className="mt-10 flex flex-wrap justify-center gap-4">
        <ActionButton to="/join-us" size="lg">
          Join the movement
        </ActionButton>
        <ActionButton to="/activities" variant="secondary" size="lg" arrow={false}>
          Explore our journey
        </ActionButton>
      </m.div>

      <m.ul
        className="mt-14 grid w-full max-w-4xl grid-cols-1 gap-3 sm:grid-cols-3"
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 1.3 } } }}
      >
        {facts.map(({ icon: Icon, value, label }) => (
          <m.li
            key={label}
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
            }}
            className="card flex items-center gap-4 !bg-white/70 px-5 py-4 backdrop-blur dark:!bg-ink-800/60"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-sight-600 text-white shadow-lg shadow-sight-600/30">
              <Icon className="size-6" />
            </span>
            <div className="text-left">
              <p className="font-display text-3xl font-extrabold leading-none text-gray-900 dark:text-white">
                {value}
              </p>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{label}</p>
            </div>
          </m.li>
        ))}
      </m.ul>

      <m.a
        href="#mission"
        onClick={e => {
          e.preventDefault();
          document.getElementById('mission')?.scrollIntoView({ behavior: 'smooth' });
        }}
        aria-label="Scroll to our mission"
        className="mt-14 hidden flex-col items-center gap-1 text-xs font-semibold uppercase tracking-[0.25em] text-gray-500 transition-colors hover:text-sight-600 md:flex dark:hover:text-sight-400"
        {...fadeIn(1.7)}
      >
        Discover
        <m.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="size-5" />
        </m.span>
      </m.a>
    </section>
  );
};
export default Hero;
