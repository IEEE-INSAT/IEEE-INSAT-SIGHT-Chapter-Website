import { Outlet } from "react-router-dom";
import { ABOUT_GROUP } from "../contants";

export const storiesRoutes = {
  path: "stories",
  id: "Our Stories",
  group: ABOUT_GROUP,
  element: <Outlet />,
  children: [
    {
      id: "StoriesIndex",
      index: true,
      lazy: () => import("./page"),
    },

    // {
    //   id: "Story",
    //   path: ":id",
    //   // lazy: () => import("./event"),
    // },
  ],
};
