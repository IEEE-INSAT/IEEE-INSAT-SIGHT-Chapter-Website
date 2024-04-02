import { Outlet } from "react-router-dom";
import PageLayout from "./components/layout/pageLayout";
import { Providers } from "./providers";
import { AnimateTransitionAtTheCurrentLevel } from "./components/AnimateTransitionAtTheCurrentLevel";

export const App = () => {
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
