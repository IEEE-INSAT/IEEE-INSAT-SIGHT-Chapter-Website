import { RouteObject } from "react-router-dom";
import { LandingPage } from "./page";

export const landingRoute: RouteObject = {
  id: "Home",
  path: "/",
  element: <LandingPage />,
};
