/**
 * software router
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::software.software', {
  config: {
    find: {
      middlewares: ['api::software.software-populate'],
    },
    findOne: {
      middlewares: ['api::software.software-populate'],
    },
  },
});
