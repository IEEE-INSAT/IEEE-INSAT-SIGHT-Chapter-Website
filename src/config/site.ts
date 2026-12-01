/**
 * Single source of truth for the IEEE SIGHT INSAT website identity.
 * Content (team, activities, events) still lives in the shared IEEE INSAT
 * Contentful space; everything is filtered down to the SIGHT chapter below.
 */
export const SITE = {
  shortName: 'IEEE SIGHT INSAT',
  name: 'IEEE SIGHT INSAT Student Branch',
  longName: 'IEEE Special Interest Group on Humanitarian Technology — INSAT Student Branch',
  tagline: '#TechForGood',
  founded: '2024',
  // TODO: replace with the SIGHT group's own mailbox if it has one.
  email: 'sb.insat@ieee.org',
  // TODO: replace with a SIGHT-specific membership form if you have one.
  joinFormUrl:
    'https://docs.google.com/forms/u/3/d/e/1FAIpQLSfgR79iKGnFJZ60ePAcOsHa5gpydbphx6FN0UA3AaEfywikHg/viewform',
  socials: {
    facebook: 'https://www.facebook.com/profile.php?id=61564680404099',
    instagram: 'https://www.instagram.com/ieee_sight_insat/',
  },
  links: {
    sightGlobal: 'https://sight.ieee.org/',
    studentBranch: 'https://insat.ieee.tn/',
  },
} as const;

/** Contentful entry id of the "IEEE Special Interest Group on Humanitarian Technology" chapter. */
export const SIGHT_CHAPTER_ID = '61bAYB09H6jq5h9ezBz6sr';

/** Events store their chapter as free text, so match it loosely. */
export const isSightChapterName = (chapter?: string) =>
  !!chapter && /sight|humanitarian/i.test(chapter);
