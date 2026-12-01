import { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { BookOpen, CalendarDays, Info, Sparkles, UserPlus, Users } from 'lucide-react';
import { Reveal, Stagger, StaggerItem } from '@/components/motion';

type NavLinkRenderProps = {
  isActive: boolean;
  isPending: boolean;
  isTransitioning: boolean;
};

interface ItemProps {
  to: string;
  title: string;
  subtitle: string;
  icon?: ReactNode;
  className?: string | ((props: NavLinkRenderProps) => string | undefined);
}

export function Item({ className, icon, ...props }: ItemProps) {
  const DEFAULT_CLASSNAME =
    'card spotlight-card group flex h-full flex-col transition duration-300 hover:-translate-y-1 hover:border-sight-600/30 hover:shadow-lg hover:shadow-sight-600/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sight-400 dark:hover:border-sight-400/30';

  const mergedClassName =
    typeof className === 'function'
      ? (fnProps: NavLinkRenderProps) => `${DEFAULT_CLASSNAME} ${className(fnProps)}`
      : `${DEFAULT_CLASSNAME} ${className || ''}`;

  return (
    <NavLink
      className={mergedClassName}
      to={props.to}
      onPointerMove={e => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--spot-x', `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty('--spot-y', `${e.clientY - r.top}px`);
      }}
    >
      <div className="p-5">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-x-4">
            {icon && (
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-ieee-600/10 text-ieee-700 transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-sight-600 group-hover:text-white dark:bg-ieee-400/10 dark:text-ieee-300">
                {icon}
              </span>
            )}
            <div>
              <h3 className="font-semibold text-gray-900 group-hover:text-sight-600 transition-colors dark:text-gray-100 dark:group-hover:text-sight-400">
                {props.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{props.subtitle}</p>
            </div>
          </div>
          <div className="ps-3 text-gray-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-sight-600 dark:group-hover:text-sight-400">
            <svg
              className="flex-shrink-0 w-5 h-5"
              xmlns="http://www.w3.org/2000/svg"
              width={24}
              height={24}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </div>
        </div>
      </div>
    </NavLink>
  );
}

const items = [
  {
    title: 'Who We Are',
    subtitle: 'What SIGHT is and where we fit in IEEE',
    to: '/who-are-we',
    icon: <Info className="size-5" />,
  },
  {
    title: 'Our Team',
    subtitle: 'Meet the volunteers leading SIGHT INSAT',
    to: '/team',
    icon: <Users className="size-5" />,
  },
  {
    title: 'Activities',
    subtitle: 'Workshops, schools and field projects',
    to: '/activities',
    icon: <Sparkles className="size-5" />,
  },
  {
    title: 'Events',
    subtitle: 'Our flagship events and what they achieved',
    to: '/events',
    icon: <CalendarDays className="size-5" />,
  },
  {
    title: 'Documentation',
    subtitle: 'Guides and documents for our members',
    to: '/docs',
    icon: <BookOpen className="size-5" />,
  },
  {
    title: 'Join SIGHT',
    subtitle: 'Become a volunteer and start making an impact',
    to: '/join-us',
    icon: <UserPlus className="size-5" />,
  },
];

export default function Masonry() {
  return (
    <section className="max-w-[75rem] px-4 py-12 sm:px-6 lg:px-8 lg:py-16 mx-auto">
      <Reveal className="mb-10 text-center">
        <span className="eyebrow">Explore</span>
        <h2 className="mt-4 text-2xl font-bold md:text-3xl text-gray-900 dark:text-white">
          Find your way around
        </h2>
      </Reveal>
      <Stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map(item => (
          <StaggerItem key={item.to}>
            <Item {...item} />
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
