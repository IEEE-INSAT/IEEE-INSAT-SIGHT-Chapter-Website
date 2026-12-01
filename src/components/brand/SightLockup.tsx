import { m } from 'motion/react';
import { cn } from '@/utils/cn';
import { EASE_OUT } from '@/components/motion/easing';

/**
 * HTML recreation of the official IEEE SIGHT INSAT lockup:
 * IEEE (bold blue) + SIGHT (light orange), a rule, the full name, and the
 * angled orange "INSAT Student Branch" tag. Crisp at any size, theme-aware.
 */
const TAG_SHAPE = '[clip-path:polygon(5%_0,100%_0,100%_62%,95%_100%,0_100%,0_38%)]';

export const SightLockup = ({
  size = 'hero',
  animated = false,
  className,
}: {
  size?: 'nav' | 'footer' | 'hero';
  animated?: boolean;
  className?: string;
}) => {
  if (size === 'nav') {
    return (
      <span
        className={cn('flex items-center gap-3 select-none', className)}
        aria-label="IEEE SIGHT INSAT Student Branch"
      >
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.7rem] md:text-[2rem] leading-none tracking-tight">
            <span className="font-extrabold text-ieee-600 dark:text-white">IEEE</span>{' '}
            <span className="font-light text-sight-600 dark:text-sight-400">SIGHT</span>
          </span>
          <span className="mt-1.5 h-px w-full bg-ieee-600/70 dark:bg-white/30" />
          <span
            className={cn(
              'mt-1.5 self-start bg-sight-600 px-2.5 py-0.5 text-[0.6rem] md:text-[0.65rem] font-bold uppercase tracking-[0.14em] text-white',
              TAG_SHAPE,
            )}
          >
            INSAT Student Branch
          </span>
        </span>
      </span>
    );
  }

  const hero = size === 'hero';
  const piece = (delay: number, from: Record<string, number | string> = { opacity: 0, y: 20 }) =>
    animated
      ? {
          initial: from,
          animate: { opacity: 1, x: 0, y: 0, scaleX: 1 },
          transition: { duration: 0.9, delay, ease: EASE_OUT },
        }
      : {};

  return (
    <div
      className={cn('inline-flex flex-col items-center text-center select-none', className)}
      role="img"
      aria-label="IEEE SIGHT: Special Interest Group on Humanitarian Technology, INSAT Student Branch"
    >
      <div
        className={cn(
          'flex items-baseline font-display leading-[0.9] tracking-tight',
          hero
            ? 'gap-[0.22em] text-[clamp(4.25rem,15vw,12.5rem)]'
            : 'gap-[0.22em] text-5xl md:text-6xl',
        )}
      >
        <m.span
          {...piece(0.05, { opacity: 0, x: -60 })}
          className="font-extrabold text-ieee-600 dark:text-white"
        >
          IEEE
        </m.span>
        <m.span
          {...piece(0.18, { opacity: 0, x: 60 })}
          className="font-light text-sight-600 dark:text-sight-400"
        >
          SIGHT
        </m.span>
      </div>

      <m.div
        {...piece(0.45, { opacity: 0, scaleX: 0 })}
        className={cn(
          'w-full origin-center bg-ieee-600 dark:bg-white/40',
          hero ? 'my-[clamp(0.75rem,2vw,1.5rem)] h-[3px]' : 'my-3 h-0.5',
        )}
      />

      <m.p
        {...piece(0.6)}
        className={cn(
          'font-display font-medium leading-tight text-sight-600 dark:text-sight-300',
          hero ? 'text-[clamp(1.2rem,3.2vw,2.6rem)]' : 'text-lg md:text-xl',
        )}
      >
        Special Interest Group on
        <br />
        Humanitarian Technology
      </m.p>

      <m.span
        {...piece(0.8, { opacity: 0, y: 16 })}
        className={cn(
          'mt-[0.6em] inline-block bg-sight-600 font-display font-bold text-white shadow-xl shadow-sight-600/30',
          TAG_SHAPE,
          hero
            ? 'px-[1.4em] py-[0.35em] text-[clamp(1rem,2.6vw,2.1rem)]'
            : 'px-5 py-1.5 text-base md:text-lg',
        )}
      >
        INSAT Student Branch
      </m.span>
    </div>
  );
};
