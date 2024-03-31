import { Outlet, RouteObject } from "react-router-dom";
import PageLayout from "./components/layout/pageLayout";
import { Providers } from "./providers";
import { landingRoute } from "./pages/landing/index";
import { eventsRoutes } from "./pages/events";
// import storiesRoutes from "./pages/stories";
// import awardsRoute from "./pages/awards";
// import activitiesRoute from "./pages/activities";
// import membershipRoute from "./pages/membership";
// import partnershipRoute from "./pages/partnerships";

export const routes: RouteObject = {
  path: "/",
  element: (
    <Providers>
      <PageLayout>
        <Outlet />
      </PageLayout>
    </Providers>
  ),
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
