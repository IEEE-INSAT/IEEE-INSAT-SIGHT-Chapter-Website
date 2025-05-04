import { RouteObject } from 'react-router-dom';

export const landingRoute: RouteObject = {
  id: 'Home',
  path: '/',
  lazy: () => import('./page'),
};
