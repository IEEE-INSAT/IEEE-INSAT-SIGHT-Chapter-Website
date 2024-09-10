import { isRouteErrorResponse, useRouteError } from "react-router-dom";
import { Item } from "../landing/components/Masonry";

const ToolsPage = () => {
  return (
    <div className="flex justify-center items-center mb-14">
      <div className="w-fit max-w-full flex flex-row flex-wrap justify-start gap-5 text-slate-100 font-semibold">
        {/* <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6 mb-4"> */}

        {/* <NavLink to="email" className={(active) => `${active && "underline"}`}> */}
        <Item
          title="Email Templates"
          subtitle="use our official email templates"
          to="email"
          className={({ isActive }) => (isActive ? "brightness-125" : "")}
        />

        {/* </NavLink> */}
      </div>
    </div>
  );
};

export { ToolsPage };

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
