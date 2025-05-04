import { isRouteErrorResponse, useRouteError } from 'react-router-dom';
import { StoriesLayout } from './components/StoriesLayout';
import { Milestones } from './components/MileStones';

export const ActivitiesPage = () => {
  return (
    <StoriesLayout>
      <Milestones />
    </StoriesLayout>
  );
};

export { ActivitiesPage as Component };
export function ErrorBoundary() {
  const error = useRouteError();
  return isRouteErrorResponse(error) ? (
    <h1>
      {error.status} {error.statusText}
    </h1>
  ) : (
    <h1>{JSON.stringify(error)}</h1>
  );
}
