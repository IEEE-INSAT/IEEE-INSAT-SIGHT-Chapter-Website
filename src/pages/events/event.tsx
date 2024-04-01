import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { EventBody } from "./components/EventBody";
import { fetchEvents } from "./page";
import { EventPageLayout } from "./components/EventPageLayout";
import { EventHeader } from "./components/EventHeader";
import { AdvancedImage } from "@cloudinary/react";
import { cld } from "@/utils/cloudinary";
import { fit } from "@cloudinary/url-gen/actions/resize";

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
  return (
    <EventPageLayout>
      {event && (
        <>
          <EventHeader event={event?.fields} />
          <EventBody event={event?.fields} />
          <EventBody event={event?.fields} />
          <EventBody event={event?.fields} />
        </>
      )}
    </EventPageLayout>
  );
};
