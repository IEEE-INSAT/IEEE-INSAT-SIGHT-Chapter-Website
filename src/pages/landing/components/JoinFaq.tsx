import { BadgeCheck, Globe2, HandCoins, Megaphone, Rocket, Wrench } from 'lucide-react';
import { SITE } from '@/config/site';
import { Reveal, SpotlightCard, Stagger, StaggerItem } from '@/components/motion';
import { Section, SectionHeading } from '@/components/ui/SectionHeading';

const benefits = [
  {
    icon: Wrench,
    title: 'Hands-on projects',
    text: 'Move from classroom theory to building things that real people use.',
  },
  {
    icon: Globe2,
    title: 'A global network',
    text: 'Connect with SIGHT volunteers, IEEE members and partners across Tunisia, the MENA region and beyond.',
  },
  {
    icon: HandCoins,
    title: 'Project support',
    text: 'IEEE SIGHT runs funding calls and programs that help groups turn good ideas into deployed projects.',
  },
  {
    icon: Rocket,
    title: 'Leadership',
    text: 'Lead a project, a team or an event, and grow skills recruiters actually ask about.',
  },
  {
    icon: Megaphone,
    title: 'Visibility',
    text: 'Present your work at IEEE congresses, workshops and community events.',
  },
  {
    icon: BadgeCheck,
    title: 'Purpose',
    text: 'Spend your engineering energy on problems that matter to the people around you.',
  },
];

const faqs = [
  {
    q: 'Who can join SIGHT INSAT?',
    a: 'Any INSAT student who wants to use technology for social good. Most of our events are open to everyone, members and non-members alike.',
  },
  {
    q: 'Do I need to be an IEEE member?',
    a: 'You can attend our open events without being a member. To become an official SIGHT member you need an IEEE membership; joining IEEE SIGHT is then free from your IEEE account.',
  },
  {
    q: 'Do I need technical experience?',
    a: 'No. Humanitarian projects need engineers, but also people for community outreach, design, media, logistics and fundraising. We train newcomers along the way.',
  },
  {
    q: 'How much time does it take?',
    a: 'As much as you can give. Some members join a single event, others lead a project for the whole year. Meetings are planned around the academic calendar.',
  },
  {
    q: 'We are an association with a problem to solve. Can we work with you?',
    a: `Yes, that is exactly how good SIGHT projects start. Reach out through the contact form below or at ${SITE.email}.`,
  },
];

export default function JoinFaq() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Why join"
        title={
          <>
            More than a club: <span className="text-gradient">a launchpad</span>
          </>
        }
        description="What you get when you give your time to SIGHT INSAT."
      />

      <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map(({ icon: Icon, title, text }) => (
          <StaggerItem key={title}>
            <SpotlightCard className="card group flex h-full gap-5 p-7 transition-transform duration-300 hover:-translate-y-1">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-ieee-600/10 text-ieee-700 transition-all duration-300 group-hover:scale-110 group-hover:bg-sight-600 group-hover:text-white dark:bg-ieee-400/10 dark:text-ieee-300">
                <Icon className="size-6" />
              </span>
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h3>
                <p className="mt-2 text-gray-600 dark:text-gray-400">{text}</p>
              </div>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>

      <div className="mt-28 grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <span className="eyebrow">FAQ</span>
          <h2 className="mt-5 text-4xl font-extrabold leading-tight text-gray-900 md:text-5xl dark:text-white">
            Questions, answered
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Still curious? Drop by the Student Branch office or send us a message.
          </p>
        </Reveal>
        <Stagger className="space-y-4 lg:col-span-8" stagger={0.06}>
          {faqs.map(({ q, a }) => (
            <StaggerItem key={q}>
              <details className="card group p-0 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-2xl px-6 py-5 text-left text-lg font-semibold text-gray-900 transition-colors hover:text-sight-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sight-400 md:px-8 md:py-6 md:text-xl dark:text-white dark:hover:text-sight-400">
                  {q}
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sight-50 text-sight-600 transition-transform duration-300 group-open:rotate-45 group-open:bg-sight-600 group-open:text-white dark:bg-sight-400/10 dark:text-sight-400">
                    <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <p className="px-6 pb-6 text-lg leading-relaxed text-gray-600 md:px-8 dark:text-gray-400">
                  {a}
                </p>
              </details>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
