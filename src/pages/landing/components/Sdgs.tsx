import { m } from 'motion/react';
import { ActionButton } from '@/components/ui/ActionButton';
import { Section, SectionHeading } from '@/components/ui/SectionHeading';
import { EASE_OUT } from '@/components/motion/easing';

/** UN Sustainable Development Goals most relevant to humanitarian technology (official SDG colours). */
const goals = [
  { n: 3, name: 'Good Health and Well-being', color: '#4C9F38' },
  { n: 4, name: 'Quality Education', color: '#C5192D' },
  { n: 6, name: 'Clean Water and Sanitation', color: '#26BDE2' },
  { n: 7, name: 'Affordable and Clean Energy', color: '#FCC30B', dark: true },
  { n: 9, name: 'Industry, Innovation and Infrastructure', color: '#FD6925' },
  { n: 10, name: 'Reduced Inequalities', color: '#DD1367' },
  { n: 11, name: 'Sustainable Cities and Communities', color: '#FD9D24' },
  { n: 13, name: 'Climate Action', color: '#3F7E44' },
  { n: 17, name: 'Partnerships for the Goals', color: '#19486A' },
];

export default function Sdgs() {
  return (
    <Section>
      <SectionHeading
        eyebrow="The bigger picture"
        title="Aligned with the UN Sustainable Development Goals"
        description="IEEE SIGHT frames its humanitarian work around the SDGs. One of our very first events was a debate on them. These are the goals our work speaks to most."
      />

      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {goals.map((goal, i) => (
          <m.li
            key={goal.n}
            initial={{ opacity: 0, y: 30, rotate: -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 0.55, delay: (i % 5) * 0.07, ease: EASE_OUT }}
            whileHover={{ y: -8, rotate: i % 2 ? 1.5 : -1.5 }}
            className={`group relative flex aspect-square flex-col justify-between overflow-hidden rounded-3xl p-5 shadow-lg ${
              i === 0 ? 'lg:col-span-1' : ''
            }`}
            style={{ backgroundColor: goal.color, color: goal.dark ? '#1f2937' : '#ffffff' }}
          >
            <span
              aria-hidden="true"
              className="absolute -bottom-6 -right-2 font-display text-[7.5rem] font-extrabold leading-none opacity-20 transition-transform duration-500 group-hover:scale-110"
            >
              {goal.n}
            </span>
            <span className="font-display text-sm font-bold uppercase tracking-widest opacity-90">
              Goal {goal.n}
            </span>
            <span className="relative font-display text-lg font-bold leading-tight md:text-xl">
              {goal.name}
            </span>
          </m.li>
        ))}
        <li className="flex aspect-square flex-col items-start justify-between rounded-3xl border-2 border-dashed border-gray-300 p-5 dark:border-white/15">
          <span className="font-display text-sm font-bold uppercase tracking-widest text-gray-500">
            17 goals in total
          </span>
          <ActionButton href="https://sdgs.un.org/goals" variant="ghost" magnetic={false}>
            See all SDGs
          </ActionButton>
        </li>
      </ul>
    </Section>
  );
}
