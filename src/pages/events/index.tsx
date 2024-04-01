import { Outlet, RouteObject } from "react-router-dom";
import { EventPage } from "./event";
import { EventsPage } from "./page";
import { AnimateTransitionAtTheCurrentLevel } from "@/components/AnimateTransitionAtTheCurrentLevel";

export const eventsRoutes: RouteObject = {
  path: "events",
  id: "Events",
  element: (
    <AnimateTransitionAtTheCurrentLevel level={3}>
      <Outlet />
    </AnimateTransitionAtTheCurrentLevel>
  ),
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
