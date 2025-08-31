import { RouteObject } from 'react-router-dom';
import { landingRoute } from './pages/landing/index';
import { eventsRoutes } from './pages/events';
import { App } from './App';
import { storiesRoutes } from './pages/stories';
import { awardsRoute } from './pages/awards';
import { activitiesRoutes } from './pages/activities';
// import { partnershipRoute } from './pages/Partnerships';
import { docsRoute } from './pages/docs';
import { whoAreWeRoute } from './pages/whoAreWe';
import { subunits } from './pages/chapters';
import { toolsRoute } from './pages/tools';
import { joinUsRoute } from './pages/joinus';

type WithGroup<T extends RouteObject> = Omit<T, 'children'> & {
  group?: string;
  children?: WithGroup<T>[];
};

type RouteObjectWithGroup = WithGroup<RouteObject>;

export const routes: RouteObjectWithGroup[] = [
  {
    path: '/',
    element: <App />,
    children: [
      landingRoute,
      whoAreWeRoute,
      storiesRoutes,
      subunits,
      awardsRoute,
      eventsRoutes,

      activitiesRoutes,
      docsRoute,

      // partnershipRoute,
      toolsRoute,

      joinUsRoute,
    ],
  },
];
