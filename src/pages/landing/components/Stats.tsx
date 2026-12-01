import { CalendarCheck2, Flag, Sparkles, UsersRound } from 'lucide-react';
import { SITE } from '@/config/site';
import { useActivities } from '@/data/useActivities';
import { OFFICERS } from '@/data/officers';
import { CountUp, Reveal, Stagger, StaggerItem } from '@/components/motion';

/** Full-bleed brand band with big animated numbers. */
const Numbers = () => {
  const { past } = useActivities();
  const firstYear = past.length ? past[past.length - 1].start.slice(0, 4) : SITE.founded;
  const years = new Set(past.map(a => a.start.slice(0, 4))).size;
  const categories = new Set(past.map(a => a.category)).size;

  const stats = [
    { icon: Flag, value: Number(SITE.founded), label: 'Year founded', note: 'at INSAT, Tunis' },
    { icon: Sparkles, value: past.length, label: 'Activities', note: `since ${firstYear}` },
    {
      icon: CalendarCheck2,
      value: years,
      label: 'Active years',
      note: `across ${categories} kinds of activity`,
    },
    { icon: UsersRound, value: OFFICERS.length, label: 'Officers', note: 'leading SIGHT today' },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-sight-600 via-sight-700 to-ieee-800 py-20 text-white lg:py-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-brand-grid opacity-30" />
      <div
        aria-hidden="true"
        className="absolute -left-40 -top-40 -z-10 size-[36rem] bg-[radial-gradient(closest-side,rgb(255_255_255/0.18),transparent)]"
      />
      <div className="mx-auto max-w-[85rem] px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-14 max-w-2xl">
          <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
            By the numbers
          </span>
          <h2 className="mt-5 text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">
            A young group with big plans
          </h2>
        </Reveal>
        <Stagger className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/20">
          {stats.map(({ icon: Icon, value, label, note }) => (
            <StaggerItem key={label} className="lg:px-10 lg:first:pl-0">
              <Icon className="size-8 text-white/70" />
              <p className="mt-5 font-display text-7xl font-extrabold leading-none tracking-tight lg:text-8xl">
                <CountUp value={value} />
              </p>
              <p className="mt-4 text-xl font-semibold">{label}</p>
              <p className="mt-1 text-white/70">{note}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
};

export default Numbers;
