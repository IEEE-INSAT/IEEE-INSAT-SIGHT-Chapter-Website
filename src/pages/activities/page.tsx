import { useMemo, useState } from 'react';
import { isRouteErrorResponse, useRouteError } from 'react-router-dom';
import { m } from 'motion/react';
import { CalendarClock, Sparkles } from 'lucide-react';
import { formatDateRange, useActivities } from '@/data/useActivities';
import { Reveal, SplitWords } from '@/components/motion';
import { EASE_OUT } from '@/components/motion/easing';
import { ActionButton } from '@/components/ui/ActionButton';
import { NodataIcon } from '@/components/NoData';
import { cn } from '@/utils/cn';
import { Timeline } from './components/Timeline';
import { CategoryBadge } from './components/CategoryBadge';
import { categoryStyle } from './components/categoryStyles';
import { TimelineActivity } from '@/data/types';

const daysUntil = (iso: string) =>
  Math.max(0, Math.ceil((new Date(`${iso}T00:00:00`).getTime() - Date.now()) / 86_400_000));

const UpNext = ({ activity }: { activity: TimelineActivity }) => {
  const days = daysUntil(activity.start);
  return (
    <Reveal className="mb-16">
      <div className="card relative overflow-hidden p-6 sm:p-8 border-sight-600/20 dark:border-sight-400/20">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(238_106_18/0.18),transparent)]"
        />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="eyebrow">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-sight-500 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-sight-600" />
              </span>
              Up next
            </span>
            <h2 className="mt-3 text-2xl font-bold text-gray-900 dark:text-white">
              {activity.title}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <CalendarClock className="size-4 text-sight-600 dark:text-sight-400" />
              {formatDateRange(activity.start, activity.end)}
              <CategoryBadge category={activity.category} />
            </div>
            <p className="mt-3 max-w-2xl line-clamp-3 text-gray-600 dark:text-gray-400">
              {activity.description}
            </p>
          </div>
          <div className="shrink-0 text-center sm:text-right">
            <p className="font-display text-5xl font-extrabold text-sight-600 dark:text-sight-400">
              {days}
            </p>
            <p className="text-sm text-gray-500">{days === 1 ? 'day to go' : 'days to go'}</p>
          </div>
        </div>
      </div>
    </Reveal>
  );
};

const ActivitiesPage = () => {
  const { past, upcoming } = useActivities();
  const [filter, setFilter] = useState('All');

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    past.forEach(a => counts.set(a.category, (counts.get(a.category) ?? 0) + 1));
    return [['All', past.length] as const, ...[...counts.entries()].sort((a, b) => b[1] - a[1])];
  }, [past]);

  const visible = filter === 'All' ? past : past.filter(a => a.category === filter);
  const firstYear = past.length ? past[past.length - 1].start.slice(0, 4) : '';

  return (
    <div className="max-w-[75rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
      {/* Header */}
      <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-20 mt-4 lg:mt-10">
        <m.span
          className="eyebrow"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
        >
          <Sparkles className="size-3.5" />
          {past.length} activities{firstYear && ` since ${firstYear}`}
        </m.span>
        <h1 className="mt-5 font-extrabold text-gray-900 dark:text-white text-4xl md:text-6xl">
          <SplitWords text="Our journey so far" delay={0.1} />
        </h1>
        <m.div
          aria-hidden="true"
          className="mx-auto mt-5 h-1 w-16 origin-left rounded-full bg-gradient-to-r from-ieee-600 to-sight-500"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.5, ease: EASE_OUT }}
        />
        <m.p
          className="mt-5 text-lg text-gray-600 dark:text-gray-400"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55, ease: EASE_OUT }}
        >
          Every meeting, trip, debate and workshop that shaped SIGHT INSAT, from the first study
          trip to our group petition.
        </m.p>
      </div>

      {upcoming.map(activity => (
        <UpNext key={activity.id} activity={activity} />
      ))}

      {/* Filters */}
      <div className="sticky top-4 z-30 mb-12 flex justify-center">
        <div
          role="toolbar"
          aria-label="Filter activities by category"
          className="flex max-w-full gap-1 overflow-x-auto rounded-full border border-black/5 bg-white/80 p-1.5 shadow-lg shadow-ieee-950/5 backdrop-blur-xl [scrollbar-width:none] dark:border-white/10 dark:bg-ink-800/80"
        >
          {categories.map(([category, count]) => {
            const active = filter === category;
            const Icon = category === 'All' ? Sparkles : categoryStyle(category).icon;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(category)}
                className={cn(
                  'relative flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sight-400',
                  active
                    ? 'text-white'
                    : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white',
                )}
              >
                {active && (
                  <m.span
                    layoutId="activity-filter-pill"
                    className="absolute inset-0 -z-0 rounded-full bg-sight-600 shadow-md shadow-sight-600/30"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon className="relative z-10 size-4" aria-hidden="true" />
                <span className="relative z-10">{category}</span>
                <span
                  className={cn(
                    'relative z-10 rounded-full px-1.5 text-xs tabular-nums',
                    active ? 'bg-white/20' : 'bg-black/5 dark:bg-white/10',
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {visible.length ? (
        <Timeline activities={visible} />
      ) : (
        <div className="flex flex-col items-center gap-3">
          <NodataIcon />
          <p className="font-medium text-slate-400">Nothing in this category yet.</p>
        </div>
      )}

      <Reveal className="mt-20 text-center">
        <p className="text-gray-600 dark:text-gray-400">Want to be part of the next chapter?</p>
        <div className="mt-4 flex justify-center">
          <ActionButton to="/join-us" size="lg">
            Join SIGHT
          </ActionButton>
        </div>
      </Reveal>
    </div>
  );
};

export { ActivitiesPage as Component };
export function ErrorBoundary() {
  const error = useRouteError();
  return isRouteErrorResponse(error) ? (
    <h1>
      {error.status} {error.statusText}
    </h1>
  ) : (
    <h1>{JSON.stringify(error)}</h1>
  );
}
