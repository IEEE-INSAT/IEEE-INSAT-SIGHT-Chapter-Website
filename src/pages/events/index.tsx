import { Outlet, RouteObject } from "react-router-dom";
import { EventPage } from "./event";
import { EventsPage } from "./page";

export const eventsRoutes: RouteObject = {
  path: "events",
  id: "Events",
  element: <Outlet />,
  children: [
    {
      id: "EventsIndex",
      index: true,
      element: <EventsPage />,
    },

    {
      id: "Event",
      path: ":id",
      element: <EventPage />,
    },
  ],
};
