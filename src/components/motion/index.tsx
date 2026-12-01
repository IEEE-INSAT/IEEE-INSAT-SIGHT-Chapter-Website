import {
  animate,
  m,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  type Variants,
} from 'motion/react';
import {
  ComponentProps,
  PointerEvent,
  PropsWithChildren,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';
import { cn } from '@/utils/cn';

import { EASE_OUT } from './easing';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE_OUT } },
};

/** Fades + lifts its content in the first time it scrolls into view. */
export const Reveal = ({
  children,
  className,
  delay = 0,
  as = 'div',
}: PropsWithChildren<{ className?: string; delay?: number; as?: 'div' | 'section' | 'li' }>) => {
  const Component = m[as];
  return (
    <Component
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ delay }}
    >
      {children}
    </Component>
  );
};

/** Container that staggers its <StaggerItem> children in. */
export const Stagger = ({
  children,
  className,
  stagger = 0.07,
}: PropsWithChildren<{ className?: string; stagger?: number }>) => (
  <m.div
    className={className}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: '0px 0px -10% 0px' }}
    variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
  >
    {children}
  </m.div>
);

export const StaggerItem = ({ children, className }: PropsWithChildren<{ className?: string }>) => (
  <m.div className={className} variants={fadeUp}>
    {children}
  </m.div>
);

/** Splits a string into words that rise in one after another. */
export const SplitWords = ({
  text,
  className,
  wordClassName,
  delay = 0,
}: {
  text: string;
  className?: string;
  wordClassName?: (word: string, index: number) => string | undefined;
  delay?: number;
}) => (
  <m.span
    className={className}
    initial="hidden"
    animate="show"
    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: delay } } }}
    aria-label={text}
  >
    {text.split(' ').map((word, i) => (
      <span
        key={`${word}-${i}`}
        className="inline-block overflow-hidden pb-[0.12em] align-bottom"
        aria-hidden="true"
      >
        <m.span
          className={cn('inline-block', wordClassName?.(word, i))}
          variants={{
            hidden: { y: '110%', opacity: 0 },
            show: { y: '0%', opacity: 1, transition: { duration: 0.7, ease: EASE_OUT } },
          }}
        >
          {word}
          {' '}
        </m.span>
      </span>
    ))}
  </m.span>
);

/** Counts from 0 to `value` once visible. */
export const CountUp = ({ value, className }: { value: number; className?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) return setDisplay(value);
    const controls = animate(0, value, {
      duration: Math.min(1.6, 0.6 + value / 2500),
      ease: EASE_OUT,
      onUpdate: v => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, reduce]);

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {display}
    </span>
  );
};

const finePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;

/**
 * Card with a soft spotlight that follows the cursor. Writes CSS variables directly
 * (no React state) so it stays cheap.
 */
export const SpotlightCard = ({ children, className, ...rest }: ComponentProps<'div'>) => {
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - r.top}px`);
  };
  return (
    <div className={cn('spotlight-card', className)} onPointerMove={onMove} {...rest}>
      {children}
    </div>
  );
};

/** Gently pulls its child toward the cursor (desktop only, off for reduced motion). */
export const Magnetic = ({
  children,
  strength = 0.25,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) => {
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 15, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 15, mass: 0.4 });
  const enabled = !reduce && finePointer();

  return (
    <m.span
      className={cn('inline-flex', className)}
      style={enabled ? { x, y } : undefined}
      onPointerMove={e => {
        if (!enabled) return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </m.span>
  );
};

/** Thin brand-gradient bar showing page scroll progress. */
export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <m.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-ieee-600 via-sight-500 to-sight-600"
      style={{ scaleX }}
    />
  );
};

/** Floating "back to top" button with a progress ring; appears after scrolling. */
export const BackToTop = () => {
  const { scrollY, scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);
  useEffect(() => scrollY.on('change', v => setVisible(v > 700)), [scrollY]);
  const pathLength = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  return (
    <m.button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      initial={false}
      animate={visible ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.6, y: 16 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.92 }}
      className={cn(
        'fixed bottom-6 right-6 z-50 grid size-12 place-items-center rounded-full bg-white/90 text-sight-600 shadow-lg shadow-ieee-950/10 ring-1 ring-black/5 backdrop-blur cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sight-400 dark:bg-ink-800/90 dark:text-sight-400 dark:ring-white/10',
        !visible && 'pointer-events-none',
      )}
    >
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
        <circle
          cx="24"
          cy="24"
          r="22"
          fill="none"
          strokeWidth="2"
          className="stroke-black/5 dark:stroke-white/10"
        />
        <m.circle
          cx="24"
          cy="24"
          r="22"
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          className="stroke-sight-600 dark:stroke-sight-400"
          style={{ pathLength }}
        />
      </svg>
      <svg
        className="size-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m18 15-6-6-6 6" />
      </svg>
    </m.button>
  );
};
