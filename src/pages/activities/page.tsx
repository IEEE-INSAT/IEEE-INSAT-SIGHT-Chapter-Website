import { contentfulClient } from "@/utils/contentful";
import { ActivityCard } from "./components/ActivityCard";
import { ActivitiesPageLayout } from "./components/layout";
import {
  ACTIVITY_CONTENT_TYPE_ID,
  ActivitySkeleton,
  ChapterFields,
} from "./types";
import { useInfiniteQuery } from "@tanstack/react-query";
import { ActivityCardSkeleton } from "./components/ActivityCardSkeleton";
import { isRouteErrorResponse, useRouteError } from "react-router-dom";
import { Fragment } from "react/jsx-runtime";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { useFakeLoading } from "@/utils/fakeLoading";

const fetchActivities = async ({ pageParam }: { pageParam: number }) => {
  const limit = 10;
  const skip = (pageParam - 1) * limit;
  return contentfulClient.getEntries<ActivitySkeleton>({
    content_type: ACTIVITY_CONTENT_TYPE_ID,
    // @ts-ignore
    order: "-fields.date",
    limit: limit,
    skip: skip,
    // @ts-ignore
    include: 1,
  });
};

const ActivitiesPage = () => {
  const { data, error, fetchNextPage, isLoading, isFetchingNextPage, status } =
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
  data?.pages[0].items[0];
  const fakeLoading = useFakeLoading();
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
              <ActivityCard
                chapters={
                  new Map<string, ChapterFields>(
                    page.includes?.Entry?.map((entry) => [
                      entry.sys.id,
                      entry.fields,
                    ])
                  )
                }
                key={item.sys.id}
                activity={item.fields}
              />
            ))}
          </Fragment>
        ))}

      {(status === "pending" ||
        fakeLoading ||
        isLoading ||
        isFetchingNextPage) &&
        [1, 2, 3, 4, 5, 6].map((i) => (
          <ActivityCardSkeleton key={i}></ActivityCardSkeleton>
        ))}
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
