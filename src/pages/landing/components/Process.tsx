import { m } from 'motion/react';
import { Ear, Hammer, PencilRuler, Repeat2, Search } from 'lucide-react';
import { Section, SectionHeading } from '@/components/ui/SectionHeading';
import { EASE_OUT } from '@/components/motion/easing';

const steps = [
  {
    icon: Search,
    title: 'Identify',
    text: 'Spot a local challenge through partners, field visits and our members’ own communities.',
  },
  {
    icon: Ear,
    title: 'Listen',
    text: 'Meet the people affected, understand their constraints and agree on what success looks like.',
  },
  {
    icon: PencilRuler,
    title: 'Design',
    text: 'Prototype affordable, maintainable solutions with mentors from IEEE and our sibling chapters.',
  },
  {
    icon: Hammer,
    title: 'Build & pilot',
    text: 'Deploy with the community, train local users and measure the impact on the ground.',
  },
  {
    icon: Repeat2,
    title: 'Hand over',
    text: 'Document, transfer ownership and keep supporting so the project outlives our mandate.',
  },
];

export default function Process() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-ieee-950 via-ieee-900 to-ink text-white">
      <div aria-hidden="true" className="absolute inset-0 bg-brand-grid opacity-60" />
      <div
        aria-hidden="true"
        className="absolute -right-40 -top-40 size-[40rem] bg-[radial-gradient(closest-side,rgb(194_81_0/0.35),transparent)]"
      />
      <Section className="relative">
        <SectionHeading
          eyebrow="How we work"
          title={<span className="text-white">From a problem to a lasting solution</span>}
          description={
            <span className="text-ieee-100/80">
              Every SIGHT project follows the same community-first path, so what we build actually
              gets used.
            </span>
          }
        />

        <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
          {/* Connector line on desktop */}
          <m.div
            aria-hidden="true"
            className="absolute left-0 right-0 top-10 hidden h-0.5 origin-left bg-gradient-to-r from-sight-400 via-sight-500 to-ieee-400 lg:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '0px 0px -20% 0px' }}
            transition={{ duration: 1.4, ease: EASE_OUT }}
          />
          {steps.map(({ icon: Icon, title, text }, i) => (
            <m.li
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -20% 0px' }}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15, ease: EASE_OUT }}
              className="group relative"
            >
              <span className="relative z-10 flex size-20 items-center justify-center rounded-3xl border border-white/15 bg-ink-800 shadow-xl shadow-black/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-sight-400 group-hover:bg-sight-600">
                <Icon className="size-9 text-sight-300 transition-colors group-hover:text-white" />
                <span className="absolute -right-2 -top-2 flex size-7 items-center justify-center rounded-full bg-sight-500 font-display text-sm font-extrabold text-white ring-4 ring-ieee-950">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-6 text-2xl font-bold">{title}</h3>
              <p className="mt-2 text-base leading-relaxed text-ieee-100/75">{text}</p>
            </m.li>
          ))}
        </ol>
      </Section>
    </div>
  );
}
