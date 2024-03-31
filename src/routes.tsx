import { Outlet, RouteObject } from "react-router-dom";
import PageLayout from "./components/layout/pageLayout";
import { LandingPage } from "./pages/landing";
import { Providers } from "./providers";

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
    {
      path: "/",
      element: <LandingPage />,
      id: "Home",
    },
    {
      path: "/page1",
      id: "Page1",
      element: <div>Page1</div>,
    },
    {
      path: "/page2",
      id: "Page2",
      element: <div>Page2</div>,
    },
  ],
};
