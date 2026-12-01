export type ActivityCategory =
  | 'Humanitarian'
  | 'Technical'
  | 'Professional'
  | 'Community'
  | 'Pre-U STEM'
  | 'Workshop';

export interface TimelineActivity {
  id: string;
  title: string;
  /** ISO date (yyyy-mm-dd) */
  start: string;
  end?: string;
  link?: string;
  image?: string;
  description: string;
  category: ActivityCategory | string;
}

export interface Officer {
  name: string;
  role: string;
  email?: string;
  linkedin?: string;
  /** Optional photo URL; falls back to a Contentful match by name, then initials. */
  photo?: string;
}
