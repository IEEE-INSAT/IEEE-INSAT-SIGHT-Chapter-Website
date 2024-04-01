import { Outlet, useLocation } from "react-router-dom";
import PageLayout from "./components/layout/pageLayout";
import { Providers } from "./providers";
import { m } from "framer-motion";
import { AnimateTransitionAtTheCurrentLevel } from "./components/AnimateTransitionAtTheCurrentLevel";

export const App = () => {
  const { pathname } = useLocation();
  return (
    <Providers>
      <PageLayout>
        <AnimateTransitionAtTheCurrentLevel level={2}>
          <Outlet />
        </AnimateTransitionAtTheCurrentLevel>
      </PageLayout>
    </Providers>
  );
};
