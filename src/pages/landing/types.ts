import { Asset, UnresolvedLink } from "contentful";

export const TEAM_CONTENT_TYPE_ID = "team";

export interface TeamSkeleton {
  contentTypeId: "team";
  fields: TeamFields;
}

export interface TeamFields {
  name: string;
  position: string;
  picture: Asset;
  linkedin?: string;
  email?: string;
  order: number;
  chapter: UnresolvedLink<"Entry">;
}
