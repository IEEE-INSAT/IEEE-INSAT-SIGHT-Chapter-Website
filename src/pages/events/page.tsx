import { contentfulClient } from "@/utils/contentful";
import { useQuery } from "@tanstack/react-query";
import { EVENT_CONTENT_TYPE_ID, EventSkeleton } from "./types";
import { EventGridLayout } from "./components/EventGridLayout";
import { EventCard } from "./components/EventCard";

const fetchEvents = async () => {
  return contentfulClient.getEntries<EventSkeleton>({
    content_type: EVENT_CONTENT_TYPE_ID,
  });
};

export const EventsPage = () => {
  const { error, isLoading, data } = useQuery({
    queryKey: ["events"],
    queryFn: fetchEvents,
  });
  console.log(data);
  if (data) data.items.map((item) => console.log(item.fields));
  return (
    <div>
      <EventGridLayout>
        {isLoading && <div>Loading...</div>}
        {error && <div>Error: {error.message}</div>}
        {data &&
          data.items.map((item) => (
            <EventCard key={item.sys.id} event={item.fields} id={item.sys.id} />
          ))}
      </EventGridLayout>
    </div>
  );
};
