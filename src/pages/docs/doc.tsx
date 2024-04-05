import { isRouteErrorResponse, useRouteError } from "react-router-dom";

// const fetchEvent = async (id: string) => {
//   return contentfulClient.getEntry<EventSkeleton>(id);
// };

export const EventPage = () => {
  return <div></div>;
};

export { EventPage as Component };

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
