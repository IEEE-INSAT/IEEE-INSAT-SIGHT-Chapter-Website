import { Outlet } from "react-router-dom";
import { ABOUT_GROUP } from "../contants";

export const docsRoute = {
  path: "/docs",
  group: ABOUT_GROUP,
  id: "Docs",
  element: <Outlet />,
  children: [
    {
      id: "DocsIndex",
      index: true,
      lazy: () => import("./page"),
    },

    {
      id: "Doc",
      path: ":id",
      lazy: () => import("./doc"),
    },
  ],
};
