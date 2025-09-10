import { GoogleFormIframe } from '@/components/layout/googleFormIframe';
import { isRouteErrorResponse, useRouteError } from 'react-router-dom';

const JoinUsPage = () => {
  return (
    <GoogleFormIframe formUrl="https://docs.google.com/forms/u/3/d/e/1FAIpQLSfgR79iKGnFJZ60ePAcOsHa5gpydbphx6FN0UA3AaEfywikHg/viewform"></GoogleFormIframe>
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
