import { contentfulClient } from "@/utils/contentful";
import { useParams } from "react-router-dom";
import { EventSkeleton } from "./types";
import { useQuery } from "@tanstack/react-query";
import { EventBody } from "./components/EventBody";

const fetchEvent = async (id: string) => {
  return contentfulClient.getEntry<EventSkeleton>(id);
};

export const EventPage = () => {
  const { id } = useParams();
  const { error, isLoading, data } = useQuery({
    queryKey: ["event", id],
    enabled: !!id,
    queryFn: () => fetchEvent(id),
  });
  return (
    <div>
      Event Details {id}
      {data && <EventBody event={data?.fields} />}
    </div>
  );
};
