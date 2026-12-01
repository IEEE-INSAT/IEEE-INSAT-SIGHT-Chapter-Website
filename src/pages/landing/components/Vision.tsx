import { Accessibility, Droplets, GraduationCap, HeartPulse, LifeBuoy, Zap } from 'lucide-react';
import { SITE } from '@/config/site';
import { SpotlightCard, Stagger, StaggerItem } from '@/components/motion';
import { ActionButton } from '@/components/ui/ActionButton';
import { Section, SectionHeading } from '@/components/ui/SectionHeading';

const focusAreas = [
  {
    icon: HeartPulse,
    title: 'Health & Wellbeing',
    text: 'Low-cost devices, monitoring tools and awareness campaigns that improve access to care for people who need it most.',
  },
  {
    icon: Zap,
    title: 'Clean Energy',
    text: 'Solar kits, off-grid power and energy-saving projects for schools, associations and rural homes.',
  },
  {
    icon: GraduationCap,
    title: 'Education',
    text: 'STEM workshops, coding clubs and digital literacy sessions that open doors for young learners.',
  },
  {
    icon: Droplets,
    title: 'Water & Environment',
    text: 'Sensors, data and campaigns for cleaner water, smarter irrigation and less waste.',
  },
  {
    icon: LifeBuoy,
    title: 'Disaster Response',
    text: 'Preparedness, early-warning and communication technology for when emergencies strike.',
  },
  {
    icon: Accessibility,
    title: 'Accessibility',
    text: 'Assistive technology and inclusive design that make everyday life easier for everyone.',
  },
];

export default function Vision() {
  return (
    <Section id="what-we-do">
      <SectionHeading
        eyebrow="What we do"
        title={
          <>
            Six ways we put engineering <span className="text-gradient">to work</span>
          </>
        }
        description="IEEE SIGHT groups around the world focus where technology can change daily life. These are the areas our members are building toward at INSAT."
      />

      <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {focusAreas.map(({ icon: Icon, title, text }, i) => (
          <StaggerItem key={title}>
            <SpotlightCard className="card group relative h-full overflow-hidden p-8 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-sight-600/20 hover:shadow-2xl hover:shadow-sight-600/10 lg:p-10 dark:hover:border-sight-400/20">
              <span
                aria-hidden="true"
                className="absolute -right-4 -top-6 font-display text-[7rem] font-extrabold leading-none text-gray-100/80 transition-colors duration-500 group-hover:text-sight-100 dark:text-white/[0.03] dark:group-hover:text-sight-400/10"
              >
                0{i + 1}
              </span>
              <span className="relative inline-flex size-16 items-center justify-center rounded-2xl bg-sight-50 text-sight-600 ring-1 ring-sight-600/10 transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-sight-600 group-hover:text-white group-hover:shadow-xl group-hover:shadow-sight-600/30 dark:bg-sight-400/10 dark:text-sight-400 dark:ring-sight-400/20">
                <Icon className="size-8" />
              </span>
              <h3 className="relative mt-8 text-2xl font-bold text-gray-900 dark:text-white">
                {title}
              </h3>
              <p className="relative mt-3 text-lg leading-relaxed text-gray-600 dark:text-gray-400">
                {text}
              </p>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>

      <div className="mt-14 flex justify-center">
        <ActionButton href={SITE.links.sightGlobal} variant="secondary" size="lg">
          Discover IEEE SIGHT worldwide
        </ActionButton>
      </div>
    </Section>
  );
}
