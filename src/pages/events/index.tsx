import { RouteObject } from "react-router-dom";
import { EventPage } from "./event";
import { EventsPage } from "./page";

export const eventsRoutes: RouteObject = {
  path: "events",
  id: "Events",
  children: [
    {
      index: true,
      element: <EventsPage />,
    },
    {
      path: ":id",
      element: <EventPage />,
    },
  ],
};
