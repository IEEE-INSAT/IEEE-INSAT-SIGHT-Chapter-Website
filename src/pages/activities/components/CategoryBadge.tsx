import { categoryStyle } from './categoryStyles';
import { cn } from '@/utils/cn';

export const CategoryBadge = ({
  category,
  className,
}: {
  category: string;
  className?: string;
}) => {
  const { icon: Icon, className: tone } = categoryStyle(category);
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset whitespace-nowrap',
        tone,
        className,
      )}
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {category}
    </span>
  );
};
