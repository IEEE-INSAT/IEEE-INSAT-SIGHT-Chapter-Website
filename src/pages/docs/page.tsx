import { contentfulClient } from '@/utils/contentful';
import { EVENT_CONTENT_TYPE_ID, EventSkeleton } from './types';

import { isRouteErrorResponse, useRouteError } from 'react-router-dom';
import { ContentPageLayout } from '@/components/layout/contentPageLayout';
import { ComingSoon } from '@/components/coming-soon';

export const fetchEvents = async () => {
  return contentfulClient.getEntries<EventSkeleton>({
    content_type: EVENT_CONTENT_TYPE_ID,
  });
};

export const DocsPage = () => {
  return (
    <ContentPageLayout
      title="Documentation"
      description="These are our official documents that may help our members do their work, feel free to get inspiration from them"
    >
      <ComingSoon />
    </ContentPageLayout>
  );
};

export { DocsPage as Component };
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
