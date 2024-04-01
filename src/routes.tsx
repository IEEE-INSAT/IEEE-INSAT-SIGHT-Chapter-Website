import { RouteObject } from "react-router-dom";
import { landingRoute } from "./pages/landing/index";
import { eventsRoutes } from "./pages/events";
import { App } from "./App";
// import storiesRoutes from "./pages/stories";
// import awardsRoute from "./pages/awards";
// import activitiesRoute from "./pages/activities";
// import membershipRoute from "./pages/membership";
// import partnershipRoute from "./pages/partnerships";

export const routes: RouteObject = {
  path: "/",
  element: <App />,
  children: [
    landingRoute,
    eventsRoutes,
    // storiesRoutes,
    // awardsRoute,
    // activitiesRoute,
    // membershipRoute,
    // partnershipRoute,
  ],
};
