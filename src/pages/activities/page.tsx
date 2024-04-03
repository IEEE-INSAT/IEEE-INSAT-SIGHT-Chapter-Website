import { contentfulClient } from "@/utils/contentful";
import { ActivityCard } from "./components/ActivityCard";
import { ActivitiesPageLayout } from "./components/layout";
import { ACTIVITY_CONTENT_TYPE_ID, ActivitySkeleton } from "./types";
import { useQuery } from "@tanstack/react-query";
import { useFakeLoading } from "@/utils/fakeLoading";
import { ActivityCardSkeleton } from "./components/ActivityCardSkeleton";
import { isRouteErrorResponse, useRouteError } from "react-router-dom";

const fetchActivities = async () => {
  return contentfulClient.getEntries<ActivitySkeleton>({
    content_type: ACTIVITY_CONTENT_TYPE_ID,
  });
};

const ActivitiesPage = () => {
  const {
    data,
    isLoading: queryLoading,
    error,
  } = useQuery({
    queryKey: ["activities"],
    queryFn: fetchActivities,
  });
  const fakeLoading = useFakeLoading("events");
  const isLoading = (queryLoading || fakeLoading) && !error;
  const renderData = data && !error && !isLoading;
  return (
    <ActivitiesPageLayout>
      {isLoading &&
        [1, 2, 3].map((i) => (
          <ActivityCardSkeleton key={i}></ActivityCardSkeleton>
        ))}
      {error && (
        <div
          className="bg-red-500 text-sm text-white rounded-lg p-4 col-span-2"
          role="alert"
        >
          <span className="font-bold">Error</span> We're sorry, an internal
          error has occured
        </div>
      )}
      {renderData &&
        data.items
          .sort((a, b) => {
            const dateA = new Date(a.fields.date);
            const dateB = new Date(b.fields.date);
            return dateA > dateB ? -1 : 1;
          })
          .map((item) => (
            <ActivityCard key={item.sys.id} activity={item.fields} />
          ))}
    </ActivitiesPageLayout>
  );
};

export { ActivitiesPage as Component };
export function ErrorBoundary() {
  let error = useRouteError();
  return isRouteErrorResponse(error) ? (
    <h1>
      {error.status} {error.statusText}
    </h1>
  ) : (
    <h1>{JSON.stringify(error)}</h1>
  );
}
