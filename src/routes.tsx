import { RouteObject } from "react-router-dom";
import { landingRoute } from "./pages/landing/index";
import { eventsRoutes } from "./pages/events";
import { App } from "./App";
import { storiesRoutes } from "./pages/stories";
import { awardsRoute } from "./pages/awards";
import { activitiesRoutes } from "./pages/activities";
// import membershipRoute from "./pages/membership";
import { partnershipRoute } from "./pages/Partnerships";
import { docsRoute } from "./pages/docs";

export const routes: RouteObject = {
  path: "/",
  element: <App />,
  children: [
    landingRoute,
    eventsRoutes,
    storiesRoutes,
    awardsRoute,
    activitiesRoutes,

    // membershipRoute,
    partnershipRoute,
    docsRoute,
  ],
};
