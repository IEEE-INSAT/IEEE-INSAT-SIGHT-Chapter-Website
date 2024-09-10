import { isRouteErrorResponse, useRouteError } from "react-router-dom";

export const EventPage = () => {
  return <div></div>;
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
