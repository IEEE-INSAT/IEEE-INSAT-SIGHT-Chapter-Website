import { ABOUT_GROUP } from '../contants';

export const whoAreWeRoute = {
  id: 'Who We Are',
  path: '/who-are-we',
  lazy: () => import('./page'),
  group: ABOUT_GROUP,
};
