import { OUR_WORK_GROUP } from "../contants";

export const activitiesRoutes = {
  path: "activities",
  id: "Activities",
  group: OUR_WORK_GROUP,
  //   element: <ActivitiesPage />,
  lazy: () => import("./page"),
};
