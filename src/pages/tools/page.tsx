import { NavLink, isRouteErrorResponse, useRouteError } from "react-router-dom";

const ToolsPage = () => {
  return (
    <>
      <div className="w-full flex flex-row justify-center gap-5 text-slate-100 font-semibold">
        <NavLink to="email" className={(active) => `${active && "underline"}`}>
          Email Template Tool
        </NavLink>
      </div>
    </>
  );
};

export { ToolsPage };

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
