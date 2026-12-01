import { Link } from 'react-router-dom';
import { m } from 'motion/react';
import { formatDateRange, useActivities } from '@/data/useActivities';
import { EASE_OUT } from '@/components/motion/easing';
import { ActionButton } from '@/components/ui/ActionButton';
import { Section, SectionHeading } from '@/components/ui/SectionHeading';
import { CategoryBadge } from '@/pages/activities/components/CategoryBadge';

/** Horizontal mini-timeline of the most recent activities. */
export default function LatestActivities() {
  const { past } = useActivities();
  const latest = past.slice(0, 3);
  if (!latest.length) return null;

  return (
    <Section>
      <SectionHeading
        align="left"
        eyebrow="Latest activity"
        title="What we've been up to"
        description="The newest entries from our timeline. Every meeting, trip and workshop is on the activities page."
        action={
          <ActionButton to="/activities" variant="secondary" size="lg">
            Full timeline
          </ActionButton>
        }
      />

      <div className="relative">
        <m.div
          aria-hidden="true"
          className="absolute left-0 right-0 top-[9px] hidden h-1 origin-left rounded-full bg-gradient-to-r from-sight-500 via-ieee-500 to-ieee-600/10 md:block"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '0px 0px -15% 0px' }}
          transition={{ duration: 1.2, ease: EASE_OUT }}
        />
        <ol className="grid gap-8 md:grid-cols-3">
          {latest.map((activity, i) => (
            <m.li
              key={activity.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -15% 0px' }}
              transition={{ duration: 0.6, delay: 0.25 + i * 0.15, ease: EASE_OUT }}
              className="relative md:pt-12"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 hidden size-5 rounded-full border-4 border-sand bg-sight-600 shadow ring-4 ring-sight-600/20 md:block dark:border-ink dark:bg-sight-400"
              />
              <Link
                to="/activities"
                className="card group flex h-full flex-col overflow-hidden transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-sight-600/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-sight-400"
              >
                {activity.image && (
                  <div className="aspect-[16/9] overflow-hidden bg-gray-100 dark:bg-white/5">
                    <img
                      src={activity.image}
                      alt=""
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <time
                      dateTime={activity.start}
                      className="font-semibold text-sight-700 dark:text-sight-400"
                    >
                      {formatDateRange(activity.start, activity.end)}
                    </time>
                    <CategoryBadge category={activity.category} />
                  </div>
                  <h3 className="mt-4 text-xl font-bold leading-snug text-gray-900 transition-colors group-hover:text-sight-600 dark:text-white dark:group-hover:text-sight-400">
                    {activity.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-gray-600 dark:text-gray-400">
                    {activity.description}
                  </p>
                </div>
              </Link>
            </m.li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
