import { useRef, useState } from 'react';
import { AnimatePresence, m, useScroll, useSpring } from 'motion/react';
import { CalendarDays, ImageOff } from 'lucide-react';
import { formatDateRange } from '@/data/useActivities';
import { TimelineActivity } from '@/data/types';
import { EASE_OUT } from '@/components/motion/easing';
import { ActionButton } from '@/components/ui/ActionButton';
import { cn } from '@/utils/cn';
import { CategoryBadge } from './CategoryBadge';

const CoverImage = ({ src, alt }: { src?: string; alt: string }) => {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div className="relative flex aspect-[16/9] items-center justify-center overflow-hidden bg-gradient-to-br from-ieee-600 via-ieee-700 to-sight-700">
        <div className="absolute inset-0 bg-brand-grid opacity-40" />
        <span className="relative flex flex-col items-center gap-1 text-white/80">
          <ImageOff className="size-6" aria-hidden="true" />
          <span className="font-display text-sm font-bold tracking-wide">IEEE SIGHT INSAT</span>
        </span>
      </div>
    );
  }
  return (
    <div className="relative aspect-[16/9] overflow-hidden bg-gray-100 dark:bg-white/5">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </div>
  );
};

const TimelineCard = ({ activity }: { activity: TimelineActivity }) => {
  const [expanded, setExpanded] = useState(false);
  const long = activity.description.length > 220;

  return (
    <article className="card group overflow-hidden transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-sight-600/20 hover:shadow-2xl hover:shadow-sight-600/10 dark:hover:border-sight-400/20">
      <CoverImage src={activity.image} alt={activity.title} />
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <time
            dateTime={activity.start}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sight-700 dark:text-sight-400"
          >
            <CalendarDays className="size-4" aria-hidden="true" />
            {formatDateRange(activity.start, activity.end)}
          </time>
          <CategoryBadge category={activity.category} />
        </div>
        <h3 className="mt-3 text-lg font-bold leading-snug text-gray-900 dark:text-white">
          {activity.title}
        </h3>
        <p
          className={cn(
            'mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400',
            !expanded && 'line-clamp-4',
          )}
        >
          {activity.description}
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          {long ? (
            <button
              type="button"
              onClick={() => setExpanded(v => !v)}
              aria-expanded={expanded}
              className="link-underline cursor-pointer text-sm font-semibold text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
            >
              {expanded ? 'Show less' : 'Read more'}
            </button>
          ) : (
            <span />
          )}
          {activity.link && (
            <ActionButton href={activity.link} variant="ghost" magnetic={false}>
              Event report
            </ActionButton>
          )}
        </div>
      </div>
    </article>
  );
};

/** Vertical, year-grouped timeline whose centre line fills as you scroll. */
export const Timeline = ({ activities }: { activities: TimelineActivity[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 65%', 'end 65%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  let lastYear = '';

  return (
    <div ref={ref} className="relative">
      {/* Track + animated fill */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 top-0 left-4 w-0.5 -translate-x-1/2 rounded-full bg-black/5 lg:left-1/2 dark:bg-white/10"
      />
      <m.div
        aria-hidden="true"
        style={{ scaleY: fill }}
        className="absolute bottom-0 top-0 left-4 w-0.5 -translate-x-1/2 origin-top rounded-full bg-gradient-to-b from-sight-500 via-sight-600 to-ieee-600 lg:left-1/2"
      />

      <ol className="relative space-y-10 lg:space-y-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {activities.map((activity, index) => {
            const year = activity.start.slice(0, 4);
            const showYear = year !== lastYear;
            lastYear = year;
            const right = index % 2 === 1;

            return (
              <m.li
                key={activity.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                className="relative"
              >
                {showYear && (
                  <m.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative z-10 mb-8 flex pl-12 lg:justify-center lg:pl-0"
                  >
                    <span className="rounded-full bg-ieee-600 px-4 py-1.5 font-display text-sm font-extrabold tracking-wide text-white shadow-lg shadow-ieee-600/25 dark:bg-ieee-500">
                      {year}
                    </span>
                  </m.div>
                )}

                <div className="relative lg:grid lg:grid-cols-2 lg:gap-16">
                  {/* Dot */}
                  <m.span
                    aria-hidden="true"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: '0px 0px -30% 0px' }}
                    transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                    className="absolute left-4 top-8 z-10 flex size-5 -translate-x-1/2 items-center justify-center rounded-full bg-white ring-4 ring-sight-600/20 shadow-md lg:left-1/2 dark:bg-ink dark:ring-sight-400/25"
                  >
                    <span className="size-2.5 rounded-full bg-sight-600 dark:bg-sight-400" />
                  </m.span>

                  <m.div
                    initial={{ opacity: 0, x: right ? 40 : -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '0px 0px -12% 0px' }}
                    transition={{ duration: 0.6, ease: EASE_OUT }}
                    className={cn(
                      'pl-12 lg:pl-0 lg:pb-10',
                      right ? 'lg:col-start-2' : 'lg:col-start-1',
                    )}
                  >
                    <TimelineCard activity={activity} />
                  </m.div>
                </div>
              </m.li>
            );
          })}
        </AnimatePresence>
      </ol>
    </div>
  );
};
