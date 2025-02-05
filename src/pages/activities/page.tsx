import { contentfulClient } from "@/utils/contentful";
import { ActivityCard } from "./components/ActivityCard";
import { ActivitiesPageLayout, GridLayout } from "./components/layout";
import {
  ACTIVITY_CONTENT_TYPE_ID,
  ActivitySkeleton,
  UPCOMING_CONTENT_TYPE_ID,
  UpcomingSkeleton,
} from "./types";
import { ChapterFields } from "../chapters/types";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { ActivityCardSkeleton } from "./components/ActivityCardSkeleton";
import { isRouteErrorResponse, useRouteError } from "react-router-dom";
import { Fragment } from "react/jsx-runtime";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { useFakeLoading } from "@/utils/fakeLoading";
import { UpcomingCardSkeleton } from "./components/UpcomingCardSkeleton";
import { UpcomingCard } from "./components/UpcomingCard";
import { NodataIcon } from "@/components/NoData";

const fetchActivities = async ({ pageParam }: { pageParam: number }) => {
  const limit = 6;
  const skip = (pageParam - 1) * limit;
  return contentfulClient.getEntries<ActivitySkeleton>({
    content_type: ACTIVITY_CONTENT_TYPE_ID,
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    order: "-fields.date",
    limit: limit,
    skip: skip,
    include: 1,
  });
};

const fetchUpcoming = async () => {
  return contentfulClient.getEntries<UpcomingSkeleton>({
    content_type: UPCOMING_CONTENT_TYPE_ID,
    include: 1,
  });
};

const ActivitiesPage = () => {
  const {
    isLoading: upcomingIsLoading,
    data: upcomingData,
    error: upcomingError,
  } = useQuery({
    queryKey: ["upcoming"],
    queryFn: fetchUpcoming,
  });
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
  const fakeLoading = useFakeLoading();
  const renderData = data && !error;
  return (
    <ActivitiesPageLayout>
      <GridLayout title="Upcoming">
        {upcomingError && (
          <div
            className="bg-red-500 text-sm text-white rounded-lg p-4 col-span-2"
            role="alert"
          >
            <span className="font-bold">Error</span> We're sorry, an internal
            error has occured
          </div>
        )}
        {upcomingIsLoading &&
          [1, 2, 3].map((number) => <UpcomingCardSkeleton key={number} />)}

        {upcomingData?.items.map((item) => (
          <UpcomingCard
            key={item.sys.id}
            activity={item.fields}
            chapters={
              new Map<string, ChapterFields>(
                upcomingData.includes?.Entry?.map((entry) => [
                  entry.sys.id,
                  entry.fields  as unknown as ChapterFields,
                ])
              )
            }
          />
        ))}
        {upcomingData?.items.length === 0 && (
          <div className="col-span-3 flex-col flex gap-3 items-center justify-center">
            <NodataIcon />
            <p className="text-slate-400 font-medium ">
              No Upcoming Events, Stay tuned for more updates
            </p>
          </div>
        )}
      </GridLayout>
      <GridLayout title="Past Activities">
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
                        entry.fields as unknown as ChapterFields,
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
      </GridLayout>
    </ActivitiesPageLayout>
  );
};

export { ActivitiesPage as Component };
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
