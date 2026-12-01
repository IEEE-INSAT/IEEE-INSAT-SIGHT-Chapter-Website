import { ReactNode } from 'react';
import { Reveal } from '@/components/motion';
import { cn } from '@/utils/cn';

/** Large, consistent section header: eyebrow pill, display title, supporting copy. */
export const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = 'center',
  action,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'center' | 'left';
  action?: ReactNode;
  className?: string;
}) => (
  <Reveal
    className={cn(
      'mb-12 lg:mb-16',
      align === 'center' ? 'mx-auto max-w-3xl text-center' : 'flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between',
      className,
    )}
  >
    <div className={cn(align === 'left' && 'max-w-3xl')}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-5 text-4xl font-extrabold leading-[1.05] text-gray-900 md:text-5xl lg:text-6xl dark:text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-lg leading-relaxed text-gray-600 md:text-xl dark:text-gray-400">
          {description}
        </p>
      )}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </Reveal>
);

/** Standard roomy section wrapper. */
export const Section = ({
  id,
  children,
  className,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) => (
  <section
    id={id}
    className={cn('scroll-mt-24 mx-auto max-w-[85rem] px-4 py-20 sm:px-6 lg:px-8 lg:py-32', className)}
  >
    {children}
  </section>
);
