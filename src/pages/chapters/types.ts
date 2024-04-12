import { Asset } from "contentful";

export interface ChaptersSkeleton {
  contentTypeId: "chapters";
  fields: ChapterFields;
}

export interface ChapterFields {
  name: string;
  logo: Asset;
  website: string;
  description: string;
  isSb: boolean;
  year: string;
  instagram?: string;
  facebook?: string;
}
