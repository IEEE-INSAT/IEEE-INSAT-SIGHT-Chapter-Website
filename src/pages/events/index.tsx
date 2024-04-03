import { Outlet, RouteObject } from "react-router-dom";

export const eventsRoutes: RouteObject = {
  path: "events",
  id: "Events",
  element: <Outlet />,
  children: [
    {
      id: "EventsIndex",
      index: true,
      lazy: () => import("./page"),
    },

    {
      id: "Event",
      path: ":id",
      lazy: () => import("./event"),
    },
  ],
};
