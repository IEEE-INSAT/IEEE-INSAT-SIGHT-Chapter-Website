import { useRef } from 'react';
import { m, MotionValue, useScroll, useTransform } from 'motion/react';
import { HeartHandshake, Lightbulb, Users } from 'lucide-react';
import sightLogo from '@/assets/sight.png';
import { Reveal, SpotlightCard, Stagger, StaggerItem } from '@/components/motion';
import { Section } from '@/components/ui/SectionHeading';

const STATEMENT =
  'We believe technology is only as good as the lives it improves. So we listen first, build with the people who will use what we make, and leave behind solutions that last long after the workshop ends.';
const HIGHLIGHT = new Set(['lives', 'improves.', 'listen', 'build', 'last']);

const Word = ({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) => {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <m.span
      style={{ opacity }}
      className={HIGHLIGHT.has(word) ? 'text-sight-600 dark:text-sight-400' : undefined}
    >
      {word}{' '}
    </m.span>
  );
};

/** Paragraph whose words light up one by one as it scrolls through the viewport. */
const ScrollLitText = ({ text }: { text: string }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const words = text.split(' ');
  return (
    <p
      ref={ref}
      className="font-display text-3xl font-bold leading-[1.2] tracking-tight text-gray-900 md:text-5xl lg:text-[3.4rem] dark:text-white"
    >
      {words.map((word, i) => (
        <Word
          key={`${word}-${i}`}
          word={word}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
        />
      ))}
    </p>
  );
};

const principles = [
  {
    icon: Users,
    title: 'Listen first',
    text: 'Every project starts from a need voiced by a real community, not from a gadget looking for a problem.',
  },
  {
    icon: Lightbulb,
    title: 'Build what lasts',
    text: 'Simple, affordable and maintainable solutions that people can own, repair and keep running.',
  },
  {
    icon: HeartHandshake,
    title: 'Partner for impact',
    text: 'We work alongside NGOs, schools, local actors and fellow IEEE units to multiply what we can do.',
  },
];

export default function Mission() {
  return (
    <Section id="mission">
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-8">
          <Reveal>
            <span className="eyebrow">Our mission</span>
          </Reveal>
          <div className="mt-8">
            <ScrollLitText text={STATEMENT} />
          </div>
        </div>

        <Reveal className="lg:col-span-4 lg:pt-16" delay={0.1}>
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-[radial-gradient(closest-side,rgb(27_143_214/0.22),transparent)]"
            />
            <div className="rounded-[2rem] bg-white p-8 shadow-2xl shadow-ieee-950/10 ring-1 ring-black/5">
              <img
                src={sightLogo}
                alt="Official IEEE SIGHT INSAT Student Branch logo"
                className="h-40 w-full object-cover object-center"
              />
            </div>
            <p className="mt-5 text-center text-sm text-gray-600 dark:text-gray-400">
              Part of IEEE SIGHT, a global network of IEEE volunteers partnering with communities
              to use technology for sustainable development.
            </p>
          </div>
        </Reveal>
      </div>

      <Stagger className="mt-20 grid gap-6 md:grid-cols-3">
        {principles.map(({ icon: Icon, title, text }, i) => (
          <StaggerItem key={title}>
            <SpotlightCard className="card group h-full p-8 transition-transform duration-300 hover:-translate-y-1.5 lg:p-10">
              <div className="flex items-center justify-between">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-ieee-600 text-white shadow-lg shadow-ieee-600/25 transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-sight-600 group-hover:shadow-sight-600/30">
                  <Icon className="size-7" />
                </span>
                <span className="font-display text-6xl font-extrabold text-gray-100 transition-colors duration-300 group-hover:text-sight-100 dark:text-white/5 dark:group-hover:text-sight-400/20">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-8 text-2xl font-bold text-gray-900 dark:text-white">{title}</h3>
              <p className="mt-3 text-lg leading-relaxed text-gray-600 dark:text-gray-400">{text}</p>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
