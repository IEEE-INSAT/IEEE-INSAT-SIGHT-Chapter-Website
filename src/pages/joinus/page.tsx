import { GoogleFormIframe } from "@/components/layout/googleFormIframe";
import { isRouteErrorResponse, useRouteError } from "react-router-dom";

const JoinUsPage = () => {
  return (
    <GoogleFormIframe formUrl="https://docs.google.com/forms/d/e/1FAIpQLSfbqwLZfHDX0s2lD8CcDccjaTKggBiehpbrzPunOKf4W4NNNQ/viewform"></GoogleFormIframe>
  );
};

export { JoinUsPage as Component };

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
