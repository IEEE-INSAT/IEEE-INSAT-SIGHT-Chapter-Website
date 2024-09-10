import { isRouteErrorResponse, useRouteError } from "react-router-dom";
import { Testimonials } from "./components/Testimonials";
import { Benefits } from "./components/benefits";

const MembershipPage = () => {
  return (
    <div>
      <Benefits />
      <Testimonials />
    </div>
  );
};

export { MembershipPage as Component };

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
