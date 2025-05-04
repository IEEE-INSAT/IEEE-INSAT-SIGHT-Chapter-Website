import { Asset, UnresolvedLink } from 'contentful';

export const ACTIVITY_CONTENT_TYPE_ID = 'activities';
export const UPCOMING_CONTENT_TYPE_ID = 'upcoming';
export type ActivitySkeleton = {
  contentTypeId: 'activities';
  fields: ActivityFields;
};

export interface ActivityFields {
  title: string;
  description: string;
  date: string;
  endDate?: string;
  website: string;
  tags: string[];
  coverImage: Asset;
  chapters: UnresolvedLink<'Entry'>[];
}

export interface UpcomingFields {
  title: string;
  description: string;
  date: string;
  tags: string[];
  chapters: UnresolvedLink<'Entry'>[];
}

export type UpcomingSkeleton = {
  contentTypeId: 'upcoming';
  fields: UpcomingFields;
};
