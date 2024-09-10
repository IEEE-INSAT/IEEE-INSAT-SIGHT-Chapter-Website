import {
  isRouteErrorResponse,
  useParams,
  useRouteError,
} from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { EventBody } from "./components/EventBody";
import { fetchEvents } from "./page";
import { EventPageLayout } from "./components/EventPageLayout";
import { EventHeader } from "./components/EventHeader";

import { TracingBeam } from "@/components/TracingBeam";

// const fetchEvent = async (id: string) => {
//   return contentfulClient.getEntry<EventSkeleton>(id);
// };

export const EventPage = () => {
  const { id } = useParams();
  const { error, isLoading, data } = useQuery({
    enabled: !!id,
    // queryKey: ["event", id],
    // queryFn: () => fetchEvent(id),
    queryFn: fetchEvents,
    queryKey: ["events"],
  });

  const event = data?.items.find((item) => item.sys.id === id);
  const showData = event && !error && !isLoading;

  return (
    <EventPageLayout>
      {isLoading && (
        <div
          className=" mx-auto text-center animate-spin size-8 border-[3px] border-current border-t-transparent  rounded-full text-white"
          role="status"
          aria-label="loading"
        >
          <span className="sr-only">Loading...</span>
        </div>
      )}

      {error && (
        <div
          className="bg-red-500 text-sm text-white rounded-lg p-4 col-span-2"
          role="alert"
        >
          <span className="font-bold">Error</span> We're sorry, an internal
          error has occured
        </div>
      )}

      {showData && (
        <>
          <EventHeader event={event?.fields} />
          <TracingBeam className="pl-11 ">
            <EventBody event={event?.fields} />
          </TracingBeam>
        </>
      )}
    </EventPageLayout>
  );
};

export { EventPage as Component };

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
