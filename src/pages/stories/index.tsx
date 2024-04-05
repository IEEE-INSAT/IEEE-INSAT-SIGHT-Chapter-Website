import { Outlet, RouteObject } from "react-router-dom";

export const storiesRoutes: RouteObject = {
  path: "stories",
  id: "Our Stories",
  element: <Outlet />,
  children: [
    {
      id: "StoriesIndex",
      index: true,
      lazy: () => import("./page"),
    },

    {
      id: "Story",
      path: ":id",
      // lazy: () => import("./event"),
    },
  ],
};
