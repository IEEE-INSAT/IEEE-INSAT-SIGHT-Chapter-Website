import cs from '@/assets/cs.png';
import ras from '@/assets/ras.png';
import embs from '@/assets/embs.png';
import wie from '@/assets/wie.png';
import pes from '@/assets/pes.png';
import pels from '@/assets/pels.png';
import ias from '@/assets/ias.png';
import { m } from 'motion/react';
import { Building2, Globe2, Landmark, MessagesSquare } from 'lucide-react';
import { SITE } from '@/config/site';
import { Stagger, StaggerItem } from '@/components/motion';
import { EASE_OUT } from '@/components/motion/easing';
import { ActionButton } from '@/components/ui/ActionButton';
import { Section, SectionHeading } from '@/components/ui/SectionHeading';

const siblings = [
  { src: cs, name: 'Computer Society' },
  { src: ras, name: 'Robotics & Automation Society' },
  { src: embs, name: 'Engineering in Medicine & Biology Society' },
  { src: wie, name: 'Women in Engineering' },
  { src: pes, name: 'Power & Energy Society' },
  { src: pels, name: 'Power Electronics Society' },
  { src: ias, name: 'Industry Applications Society' },
];

/** Organisations named in our activity records. */
const collaborators = [
  {
    icon: Landmark,
    name: 'IEEE INSAT Student Branch',
    role: 'Our home branch; we take part in its Summer and Winter Schools'
  },
  {
    icon: Globe2,
    name: 'IEEE MENA SYP Congress',
    role: 'Partners on a humanitarian technology workshop for the region',
  },
  {
    icon: MessagesSquare,
    name: 'TIMUN INSAT',
    role: 'Co-hosts of our debate on the Sustainable Development Goals',
  },
  {
    icon: Building2,
    name: 'IEEE IAS INSAT',
    role: 'Welcomed our members on the Jebel Ressas study trip',
  },
];

export default function Chapters() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Our network"
        title="Stronger together"
        description="SIGHT INSAT lives inside a busy IEEE family. We team up with sibling chapters for technical depth and with partners across Tunisia and the region for reach."
      />

      <Stagger className="grid gap-5 md:grid-cols-2">
        {collaborators.map(({ icon: Icon, name, role }) => (
          <StaggerItem key={name}>
            <div className="card group flex h-full items-center gap-6 p-7 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-ieee-600/30 dark:hover:border-ieee-400/30">
              <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-ieee-600 to-ieee-800 text-white shadow-lg shadow-ieee-600/25 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
                <Icon className="size-8" />
              </span>
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{name}</h3>
                <p className="mt-1 text-gray-600 dark:text-gray-400">{role}</p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      <div className="mt-20">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
          Sibling chapters at INSAT
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {siblings.map(({ src, name }, i) => (
            <m.li
              key={name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: EASE_OUT }}
              className="flex h-28 items-center justify-center rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-white/5 dark:ring-white/10 dark:hover:bg-white/10"
              title={`IEEE ${name}`}
            >
              <img
                className="max-h-14 object-contain grayscale opacity-70 transition duration-300 hover:grayscale-0 hover:opacity-100 dark:brightness-0 dark:invert dark:hover:brightness-100 dark:hover:invert-0"
                src={src}
                alt={`IEEE ${name} INSAT logo`}
              />
            </m.li>
          ))}
        </ul>
        <div className="mt-10 flex justify-center">
          <ActionButton href={SITE.links.studentBranch} variant="ghost" magnetic={false}>
            Visit the IEEE INSAT Student Branch
          </ActionButton>
        </div>
      </div>
    </Section>
  );
}
