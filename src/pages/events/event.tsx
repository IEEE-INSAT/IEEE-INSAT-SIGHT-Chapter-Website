import { useParams } from "react-router-dom";

export const EventPage = () => {
  const { id } = useParams();

  return <div>Event Details {id}</div>;
};
