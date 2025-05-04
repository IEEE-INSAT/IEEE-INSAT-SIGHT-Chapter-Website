import { Outlet } from 'react-router-dom';
import PageLayout from './components/layout/pageLayout';
import { Providers } from './providers';
import { AnimateTransition } from './components/AnimateTransition';

export const App = () => {
  return (
    <Providers>
      <PageLayout>
        <AnimateTransition>
          <Outlet />
        </AnimateTransition>
      </PageLayout>
    </Providers>
  );
};
