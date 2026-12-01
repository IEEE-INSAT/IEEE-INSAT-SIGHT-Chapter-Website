import { useQuery } from '@tanstack/react-query';
import { contentfulClient, getContentfulImageUrl } from '@/utils/contentful';
import { SIGHT_CHAPTER_ID } from '@/config/site';
import {
  ACTIVITY_CONTENT_TYPE_ID,
  ActivityFields,
  ActivitySkeleton,
  UPCOMING_CONTENT_TYPE_ID,
  UpcomingFields,
  UpcomingSkeleton,
} from '@/pages/activities/types';
import { SHEET_ACTIVITIES } from './activities';
import { TimelineActivity } from './types';

const today = () => new Date().toISOString().slice(0, 10);

/** Contentful tags are free text ("Workshops", "workshop"); map them onto the timeline categories. */
const normaliseCategory = (tag?: string) => {
  if (!tag) return 'Workshop';
  const t = tag.trim().toLowerCase();
  if (t.startsWith('workshop')) return 'Workshop';
  if (t.startsWith('humanitarian')) return 'Humanitarian';
  if (t.startsWith('technical')) return 'Technical';
  return tag.trim();
};

/** Contentful SIGHT entries (past activities + "upcoming" items) mapped to the timeline shape. */
const fetchContentfulActivities = async (): Promise<TimelineActivity[]> => {
  const [past, upcoming] = await Promise.all([
    contentfulClient.getEntries<ActivitySkeleton>({
      content_type: ACTIVITY_CONTENT_TYPE_ID,
      links_to_entry: SIGHT_CHAPTER_ID,
      limit: 100,
    }),
    contentfulClient.getEntries<UpcomingSkeleton>({
      content_type: UPCOMING_CONTENT_TYPE_ID,
      links_to_entry: SIGHT_CHAPTER_ID,
      limit: 100,
    }),
  ]);

  return [
    ...past.items
      .map(item => ({ id: item.sys.id, f: item.fields as unknown as ActivityFields }))
      .map(({ id, f }) => ({
        id: `cf-${id}`,
        title: f.title,
        start: f.date.slice(0, 10),
        end: f.endDate?.slice(0, 10),
        link: f.website,
        image: f.coverImage?.fields?.file?.url
          ? getContentfulImageUrl(f.coverImage.fields.file.url as string, 'webp', 900, 560)
          : undefined,
        description: f.description,
        category: normaliseCategory(f.tags?.[0]),
      })),
    ...upcoming.items
      .map(item => ({ id: item.sys.id, f: item.fields as unknown as UpcomingFields }))
      .map(({ id, f }) => ({
        id: `cf-${id}`,
        title: f.title,
        start: f.date.slice(0, 10),
        description: f.description,
        category: normaliseCategory(f.tags?.[0]),
      })),
  ];
};

/** Sheet rows win over Contentful entries that happen on the same day (same activity). */
const merge = (sheet: TimelineActivity[], cms: TimelineActivity[]) => {
  const byDate = new Map(sheet.map(a => [a.start, a]));
  const merged = [...sheet];
  for (const entry of cms) {
    const twin = byDate.get(entry.start);
    if (twin) {
      if (!twin.image && entry.image) twin.image = entry.image;
      continue;
    }
    merged.push(entry);
  }
  return merged.sort((a, b) => b.start.localeCompare(a.start));
};

export const useActivities = () => {
  const query = useQuery({
    queryKey: ['sight-activities'],
    queryFn: fetchContentfulActivities,
    staleTime: 5 * 60_000,
  });

  // The sheet data is bundled, so the timeline renders instantly and Contentful fills in.
  const all = merge(
    SHEET_ACTIVITIES.map(a => ({ ...a })),
    query.data ?? [],
  );
  const now = today();
  return {
    ...query,
    all,
    past: all.filter(a => (a.end ?? a.start) < now),
    upcoming: all.filter(a => (a.end ?? a.start) >= now).reverse(),
  };
};

export const formatDateRange = (start: string, end?: string) => {
  const fmt = (iso: string, opts: Intl.DateTimeFormatOptions) =>
    new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', opts);
  if (!end || end === start) return fmt(start, { day: 'numeric', month: 'short', year: 'numeric' });
  const sameMonth = start.slice(0, 7) === end.slice(0, 7);
  return sameMonth
    ? `${fmt(start, { day: 'numeric' })}–${fmt(end, { day: 'numeric', month: 'short', year: 'numeric' })}`
    : `${fmt(start, { day: 'numeric', month: 'short' })} – ${fmt(end, { day: 'numeric', month: 'short', year: 'numeric' })}`;
};
