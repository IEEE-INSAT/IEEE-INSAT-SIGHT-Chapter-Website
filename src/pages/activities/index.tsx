import { Outlet, RouteObject } from "react-router-dom";
import { ActivitiesPage } from "./page";

export const activitiesRoutes: RouteObject = {
  path: "activities",
  id: "Activities",
  element: <Outlet />,
  children: [
    {
      id: "ActivitiesIndex",
      index: true,
      element: <ActivitiesPage />,
    },

    {
      id: "Activity",
      path: ":id",
      element: <></>,
    },
  ],
};
