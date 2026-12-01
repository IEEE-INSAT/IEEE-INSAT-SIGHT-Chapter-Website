import { ABOUT_GROUP } from '../contants';

export const subunits = {
  id: 'Our Team',
  path: '/team',
  lazy: () => import('./page'),
  group: ABOUT_GROUP,
};
