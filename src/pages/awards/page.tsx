import { ContentPageLayout } from "@/components/layout/contentPageLayout";
import { isRouteErrorResponse, useRouteError } from "react-router-dom";
import { AwardsGridLayout } from "./components/awardsGridLayout";
import { contentfulClient } from "@/utils/contentful";
import { AWARD_CONTENT_TYPE_ID, AwardSkeleton } from "./types";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { AwardCard } from "./components/awardCard";
import { AwardCardSkeleton } from "./components/awardCardSkeleton";
import { Fragment } from "react/jsx-runtime";
import { useFakeLoading } from "@/utils/fakeLoading";
import { OtherAwards } from "./components/OtherAwards";

const fetchAwards = async ({ pageParam }: { pageParam: number }) => {
  const limit = 10;
  const skip = (pageParam - 1) * limit;
  return contentfulClient.getEntries<AwardSkeleton>({
    content_type: AWARD_CONTENT_TYPE_ID,
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    order: "-fields.date",
    limit: limit,
    skip: skip,
  });
};

const AwardsPage = () => {
  const { data, error, fetchNextPage, isLoading, isFetchingNextPage, status } =
    useInfiniteQuery({
      queryKey: ["awards"],
      queryFn: fetchAwards,
      initialPageParam: 1,
      getNextPageParam: (lastPage, pages) =>
        lastPage.total <= 0 ? undefined : pages.length + 1,
    });
  const fakeLoading = useFakeLoading();
  const { ref } = useIntersectionObserver({
    onChange: (isIntersecting) => {
      if (isIntersecting && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
    threshold: 1,
  });

  const renderData = data && !error && !fakeLoading;
  return (
    <ContentPageLayout
      title="Awards"
      description="Some of the biggest awards we received since 2013"
    >
      <AwardsGridLayout>
        {error && (
          <div
            className="bg-red-500 text-sm text-white rounded-lg p-4 col-span-4"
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
                <AwardCard key={item.sys.id} award={item.fields} />
              ))}
            </Fragment>
          ))}

        {(status === "pending" ||
          isLoading ||
          isFetchingNextPage ||
          fakeLoading ||
          !data ||
          fakeLoading) &&
          [1, 2, 3, 4, 5, 6, 7, 8].map((i) => <AwardCardSkeleton key={i} />)}
        <div ref={ref} className="h-1 w-0"></div>
      </AwardsGridLayout>
      <OtherAwards />
    </ContentPageLayout>
  );
};

export { AwardsPage as Component };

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
