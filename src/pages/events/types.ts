import { Asset, EntryFields } from "contentful";

export const EVENT_CONTENT_TYPE_ID = "events";

export type EventSkeleton = {
  contentTypeId: "events";
  fields: EventFields;
};

export interface EventFields {
  title: string;
  subtitle: string;
  body: EntryFields.RichText;
  facebookLink: string;
  website: string;
  instagram: string;
  tags: string[];
  coverImage: Asset;
  backgroundImage: Asset;
  logo: Asset;
  chapter: string;
}
