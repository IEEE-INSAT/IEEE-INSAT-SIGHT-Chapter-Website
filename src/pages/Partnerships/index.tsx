import { RouteObject } from "react-router-dom";

export const partnershipRoute: RouteObject = {
  path: "partnerships",
  id: "Partner With Us",
  lazy: () => import("./page"),
};
