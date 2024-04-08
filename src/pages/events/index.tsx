import { Outlet } from "react-router-dom";
import { OUR_WORK_GROUP } from "../contants";

export const eventsRoutes = {
  path: "events",
  id: "Events",
  element: <Outlet />,
  group: OUR_WORK_GROUP,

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
