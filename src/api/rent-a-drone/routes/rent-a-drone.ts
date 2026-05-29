/**
 * rent-a-drone router
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::rent-a-drone.rent-a-drone' as any, {
  config: {
    find: {
      middlewares: ['api::rent-a-drone.rent-a-drone-populate'],
    },
  },
});
