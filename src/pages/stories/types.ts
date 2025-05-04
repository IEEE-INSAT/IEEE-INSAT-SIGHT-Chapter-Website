import { Asset } from 'contentful';

export const TESTIMONIALS_CONTENT_TYPE_ID = 'testimonials';

export type TestimonialsSkeleton = {
  contentTypeId: 'testimonials';
  fields: TestimonialsFields;
};

export interface TestimonialsFields {
  quote: string;
  name: string;
  position: string;
  photo: Asset;
}

export const MILESTONES_CONTENT_TYPE_ID = 'milestones';

export type MilestonesSkeleton = {
  contentTypeId: 'milestones';
  fields: MilestonesFields;
};

export interface MilestonesFields {
  title: string;
  description: string;
  date: string;
  picture: Asset;
}
