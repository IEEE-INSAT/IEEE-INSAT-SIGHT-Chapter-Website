import { Asset } from "contentful";

export const ACTIVITY_CONTENT_TYPE_ID = "activities";

export type ActivitySkeleton = {
  contentTypeId: "activities";
  fields: ActivityFields;
};

export interface ActivityFields {
  title: string;
  description: string;
  date: string;
  website: string;
  tags: string[];
  coverImage: Asset;
  logo: Asset;
  chapter: string;
}
