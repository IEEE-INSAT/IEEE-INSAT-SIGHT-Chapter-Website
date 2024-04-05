import { RouteObject } from "react-router-dom";

export const partnershipRoute: RouteObject = {
  path: "partnerships",
  id: "Parter With Us",
  lazy: () => import("./page"),
};
