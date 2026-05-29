/**
 * support router
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::support.support', {
  config: {
    find: {
      middlewares: ['api::support.support-populate'],
    },
  },
});
