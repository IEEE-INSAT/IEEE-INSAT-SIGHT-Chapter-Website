import { contentfulClient } from "@/utils/contentful";
import { ActivityCard } from "./components/ActivityCard";
import { ActivitiesPageLayout } from "./components/layout";
import { ACTIVITY_CONTENT_TYPE_ID, ActivitySkeleton } from "./types";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { useFakeLoading } from "@/utils/fakeLoading";
import { ActivityCardSkeleton } from "./components/ActivityCardSkeleton";
import { isRouteErrorResponse, useRouteError } from "react-router-dom";
import { Fragment } from "react/jsx-runtime";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";

const fetchActivities = async ({ pageParam }: { pageParam: number }) => {
  const limit = 10;
  const skip = (pageParam - 1) * limit;
  return contentfulClient.getEntries<ActivitySkeleton>({
    content_type: ACTIVITY_CONTENT_TYPE_ID,
    // @ts-ignore
    order: "-fields.date",
    limit: limit,
    skip: skip,
  });
};

const ActivitiesPage = () => {
  // const {
  //   data,
  //   isLoading: queryLoading,
  //   error,
  // } = useQuery({
  //   queryKey: ["activities"],
  //   queryFn: fetchActivities,
  // });
  // const fakeLoading = useFakeLoading("events");
  // const isLoading = (queryLoading || fakeLoading) && !error;
  // const renderData = data && !error && !isLoading;
  const { data, error, fetchNextPage, isFetchingNextPage, status } =
    useInfiniteQuery({
      queryKey: ["activities"],
      queryFn: fetchActivities,
      initialPageParam: 1,
      getNextPageParam: (lastPage, pages) =>
        lastPage.total <= 0 ? undefined : pages.length + 1,
    });
  const { ref } = useIntersectionObserver({
    onChange: (isIntersecting) => {
      if (isIntersecting && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
    threshold: 1,
  });
  const renderData = data && !error;
  return (
    <ActivitiesPageLayout>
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
        data.pages.map((page, index) => (
          <Fragment key={index}>
            {page.items.map((item) => (
              <ActivityCard key={item.sys.id} activity={item.fields} />
            ))}
          </Fragment>
        ))}

      {status === "pending" ||
        (isFetchingNextPage &&
          [1, 2, 3, 4, 5, 6].map((i) => (
            <ActivityCardSkeleton key={i}></ActivityCardSkeleton>
          )))}
      <div ref={ref} className="h-1 w-0"></div>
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
