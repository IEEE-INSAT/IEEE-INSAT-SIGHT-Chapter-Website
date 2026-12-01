import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Magnetic } from '@/components/motion';
import { cn } from '@/utils/cn';

type Props = {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  /** Show the trailing arrow (external links get a diagonal one). */
  arrow?: boolean;
  magnetic?: boolean;
} & ({ to: string; href?: never } | { href: string; to?: never });

const sizes = {
  sm: '!px-4 !py-2 text-xs',
  md: '',
  lg: '!px-7 !py-3.5 text-base',
};

/**
 * The site's call-to-action: shine sweep + sliding arrow on hover, press feedback,
 * and a light magnetic pull on desktop.
 */
export const ActionButton = ({
  children,
  variant = 'primary',
  size = 'md',
  className,
  arrow = true,
  magnetic = true,
  ...target
}: Props) => {
  const external = 'href' in target && !!target.href && /^https?:/.test(target.href);
  const Arrow = external ? ArrowUpRight : ArrowRight;
  const classes = cn(
    variant === 'primary' && 'btn-primary',
    variant === 'secondary' && 'btn-secondary',
    variant === 'ghost' && 'btn-ghost',
    'group/btn',
    sizes[size],
    className,
  );
  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {arrow && (
        <span className="relative z-10 -mr-1 inline-flex size-5 items-center justify-center overflow-hidden">
          <Arrow className="size-4 transition-transform duration-300 ease-out group-hover/btn:translate-x-5" />
          <Arrow className="absolute size-4 -translate-x-5 transition-transform duration-300 ease-out group-hover/btn:translate-x-0" />
        </span>
      )}
    </>
  );

  const element =
    'to' in target && target.to ? (
      <Link to={target.to} className={classes}>
        {content}
      </Link>
    ) : (
      <a
        href={target.href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    );

  return magnetic ? <Magnetic strength={0.18}>{element}</Magnetic> : element;
};
