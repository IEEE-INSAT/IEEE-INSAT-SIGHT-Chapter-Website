import { Briefcase, Cpu, GraduationCap, HeartHandshake, Users, Wrench } from 'lucide-react';

/** Icon + text (never colour alone) for each activity category. */
export const CATEGORY_STYLES: Record<string, { icon: typeof Cpu; className: string }> = {
  Humanitarian: {
    icon: HeartHandshake,
    className:
      'bg-sight-50 text-sight-800 ring-sight-600/20 dark:bg-sight-400/10 dark:text-sight-200 dark:ring-sight-400/25',
  },
  Technical: {
    icon: Cpu,
    className:
      'bg-ieee-50 text-ieee-800 ring-ieee-600/15 dark:bg-ieee-400/10 dark:text-ieee-200 dark:ring-ieee-400/25',
  },
  Professional: {
    icon: Briefcase,
    className:
      'bg-indigo-50 text-indigo-800 ring-indigo-600/15 dark:bg-indigo-400/10 dark:text-indigo-200 dark:ring-indigo-400/25',
  },
  Community: {
    icon: Users,
    className:
      'bg-emerald-50 text-emerald-800 ring-emerald-600/15 dark:bg-emerald-400/10 dark:text-emerald-200 dark:ring-emerald-400/25',
  },
  'Pre-U STEM': {
    icon: GraduationCap,
    className:
      'bg-amber-50 text-amber-800 ring-amber-600/20 dark:bg-amber-400/10 dark:text-amber-200 dark:ring-amber-400/25',
  },
  Workshop: {
    icon: Wrench,
    className:
      'bg-gray-100 text-gray-800 ring-gray-600/15 dark:bg-white/10 dark:text-gray-200 dark:ring-white/15',
  },
};

export const categoryStyle = (category: string) =>
  CATEGORY_STYLES[category] ?? CATEGORY_STYLES.Workshop;
