import { Outlet, RouteObject } from "react-router-dom";

export const docsRoute: RouteObject = {
  path: "docs",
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
