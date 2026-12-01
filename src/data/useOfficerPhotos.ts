import { useQuery } from '@tanstack/react-query';
import { contentfulClient, getContentfulImageUrl } from '@/utils/contentful';
import { SIGHT_CHAPTER_ID } from '@/config/site';
import { TEAM_CONTENT_TYPE_ID, TeamFields, TeamSkeleton } from '@/pages/landing/types';

/** Lower-case ASCII letters only, so "Ben Ali " and "ben-ali" match. */
export const normaliseName = (name: string) =>
  name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z]/g, '');

/** Photos already uploaded to Contentful for SIGHT members, keyed by normalised name. */
export const useOfficerPhotos = () =>
  useQuery({
    queryKey: ['sight-officer-photos'],
    staleTime: 10 * 60_000,
    queryFn: async () => {
      const team = await contentfulClient.getEntries<TeamSkeleton>({
        content_type: TEAM_CONTENT_TYPE_ID,
        ...({ 'fields.chapter.sys.id': SIGHT_CHAPTER_ID } as object),
      });
      return new Map(
        team.items
          .map(item => item.fields as unknown as TeamFields)
          .filter(fields => fields.picture?.fields?.file?.url)
          .map(fields => [
            normaliseName(fields.name),
            getContentfulImageUrl(
              fields.picture.fields.file?.url as string,
              'webp',
              300,
              300,
              'thumb',
            ),
          ]),
      );
    },
  });
