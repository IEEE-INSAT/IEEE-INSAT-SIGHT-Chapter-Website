import { contentfulClient } from "@/utils/contentful";
import { useQuery } from "@tanstack/react-query";
import { EVENT_CONTENT_TYPE_ID, EventSkeleton } from "./types";
import { EventGridLayout } from "./components/EventGridLayout";
import { EventCard } from "./components/EventCard";
import { useFakeLoading } from "@/utils/fakeLoading";
import { EventCardSkeleton } from "./components/EventCardSkeleton";
import { isRouteErrorResponse, useRouteError } from "react-router-dom";

export const fetchEvents = async () => {
  return contentfulClient.getEntries<EventSkeleton>({
    content_type: EVENT_CONTENT_TYPE_ID,
  });
};

export const fetchAsset = async () => {
  const asset = await contentfulClient.getAsset("");
  asset.fields.file?.url;
};
export const EventsPage = () => {
  const {
    error,
    isLoading: queryLoading,
    data,
  } = useQuery({
    queryKey: ["events"],
    queryFn: fetchEvents,
  });
  const fakeLoading = useFakeLoading("events");
  const isLoading = (queryLoading || fakeLoading) && !error;
  const renderData = data && !error && !isLoading;
  return (
    <EventGridLayout>
      {isLoading && [1, 2, 3, 4].map((i) => <EventCardSkeleton key={i} />)}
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
        data.items.map((item) => (
          <EventCard key={item.sys.id} event={item.fields} id={item.sys.id} />
        ))}
    </EventGridLayout>
  );
};

export { EventsPage as Component };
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
