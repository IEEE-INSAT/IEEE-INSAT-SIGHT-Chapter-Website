import { Asset, UnresolvedLink } from "contentful";

export const ACTIVITY_CONTENT_TYPE_ID = "activities";

export type ActivitySkeleton = {
  contentTypeId: "activities";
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
  chapters: UnresolvedLink<"Entry">[];
}

export interface ChaptersSkeleton {
  contentTypeId: "chapters";
  fields: ChapterFields;
}

export interface ChapterFields {
  name: string;
  logo: Asset;
  website: string;
  description: string;
}
