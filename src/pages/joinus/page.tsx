import { GoogleFormIframe } from "@/components/layout/googleFormIframe";
import { isRouteErrorResponse, useRouteError } from "react-router-dom";

const JoinUsPage = () => {
  return (
    <GoogleFormIframe formUrl="https://docs.google.com/forms/d/e/1FAIpQLSf9mLAC4Bmzg-Mt0hKCpOjWaYISc3-7Ewpq42CnKN0ay7PQMA/viewform"></GoogleFormIframe>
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
