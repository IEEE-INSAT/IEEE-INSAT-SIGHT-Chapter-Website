import { RouteObject } from "react-router-dom";

export const membershipRoute: RouteObject = {
  path: "membership",
  id: "Membership",
  lazy: () => import("./page"),
};
