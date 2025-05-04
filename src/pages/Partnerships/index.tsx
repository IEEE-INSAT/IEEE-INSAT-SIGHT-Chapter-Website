import { CONTACT_GROUP } from '../contants';

export const partnershipRoute = {
  path: 'partnerships',
  id: 'Partner With Us',
  group: CONTACT_GROUP,
  lazy: () => import('./page'),
};
