import { useState } from 'react';
import { Link } from 'react-router-dom';
import { m } from 'motion/react';
import { formatDateRange, useActivities } from '@/data/useActivities';
import { ActionButton } from '@/components/ui/ActionButton';
import { Section, SectionHeading } from '@/components/ui/SectionHeading';
import { EASE_OUT } from '@/components/motion/easing';
import { TimelineActivity } from '@/data/types';
import { cn } from '@/utils/cn';

/** Bento layout: the first tile is large, the rest fill around it. */
const SPANS = [
  'md:col-span-2 md:row-span-2',
  '',
  '',
  'md:row-span-2',
  '',
  'md:col-span-2',
  '',
  '',
];

const Tile = ({ activity, index }: { activity: TimelineActivity; index: number }) => {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <m.li
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.08, ease: EASE_OUT }}
      className={cn('group relative min-h-56 overflow-hidden rounded-3xl bg-gray-200 dark:bg-white/5', SPANS[index])}
    >
      <Link to="/activities" className="block size-full focus:outline-none focus-visible:ring-4 focus-visible:ring-sight-400">
        <img
          src={activity.image}
          alt={activity.title}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 size-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="absolute inset-x-0 bottom-0 translate-y-2 p-5 transition-transform duration-500 group-hover:translate-y-0 md:p-6">
          <p className="text-sm font-semibold text-sight-300">
            {formatDateRange(activity.start, activity.end)}
          </p>
          <p className={cn('mt-1 font-display font-bold leading-snug text-white', index === 0 ? 'text-2xl md:text-3xl' : 'text-lg line-clamp-2')}>
            {activity.title}
          </p>
        </div>
      </Link>
    </m.li>
  );
};

export default function Gallery() {
  const { all } = useActivities();
  const withImages = all.filter(a => a.image).slice(0, 8);
  if (withImages.length < 3) return null;

  return (
    <Section>
      <SectionHeading
        align="left"
        eyebrow="Moments"
        title={
          <>
            Snapshots from <span className="text-gradient">the field</span>
          </>
        }
        description="Trips, debates, brainstorms and workshops: a glimpse of the people and projects behind SIGHT INSAT."
        action={
          <ActionButton to="/activities" variant="secondary" size="lg">
            See every activity
          </ActionButton>
        }
      />
      <ul className="grid auto-rows-[15rem] grid-flow-dense grid-cols-1 gap-4 md:grid-cols-4">
        {withImages.map((activity, index) => (
          <Tile key={activity.id} activity={activity} index={index} />
        ))}
      </ul>
    </Section>
  );
}
