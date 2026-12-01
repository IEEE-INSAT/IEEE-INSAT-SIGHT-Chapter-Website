import { ContentPageLayout } from '@/components/layout/contentPageLayout';
import { isRouteErrorResponse, useRouteError } from 'react-router-dom';
import { contentfulClient } from '@/utils/contentful';
import { useQuery } from '@tanstack/react-query';
import { ChapterFields, ChaptersSkeleton } from './types';
import { Chapter } from './components/Chapter';
import { SIGHT_CHAPTER_ID } from '@/config/site';
import { OFFICERS } from '@/data/officers';
import { normaliseName, useOfficerPhotos } from '@/data/useOfficerPhotos';

const TeamPage = () => {
  const { data: chapter } = useQuery({
    queryKey: ['chapter', 'sight'],
    queryFn: async () =>
      (await contentfulClient.getEntry<ChaptersSkeleton>(SIGHT_CHAPTER_ID))
        .fields as unknown as ChapterFields,
  });
  const { data: photos } = useOfficerPhotos();

  return (
    <ContentPageLayout
      title="Our Team"
      description="The volunteers who keep IEEE SIGHT INSAT moving, from planning field projects to running workshops."
    >
      <div className="relative max-w-5xl px-4 sm:px-6 lg:px-8 mx-auto">
        <Chapter chapter={chapter} officers={OFFICERS} photos={photos} photoKey={normaliseName} />
      </div>
    </ContentPageLayout>
  );
};

export { TeamPage as Component };

export function ErrorBoundary() {
  const error = useRouteError();
  return isRouteErrorResponse(error) ? (
    <h1>
      {error.status} {error.statusText}
    </h1>
  ) : (
    <h1>{JSON.stringify(error)}</h1>
  );
}
