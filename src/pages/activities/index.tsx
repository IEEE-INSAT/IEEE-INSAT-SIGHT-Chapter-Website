import { RouteObject } from "react-router-dom";

export const activitiesRoutes: RouteObject = {
  path: "activities",
  id: "Activities",
  //   element: <ActivitiesPage />,
  lazy: () => import("./page"),
};
