import { Asset } from "contentful";

export const AWARD_CONTENT_TYPE_ID = "awards";

export type AwardSkeleton = {
  contentTypeId: "awards";
  fields: AwardFields;
};

export interface AwardFields {
  awardName: string;
  date: string;
  description: string;
  certificate: Asset;
}
