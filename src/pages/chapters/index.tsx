import { ABOUT_GROUP } from '../contants';

export const subunits = {
  id: 'Subunits',
  path: '/units',
  lazy: () => import('./page'),
  group: ABOUT_GROUP,
};
