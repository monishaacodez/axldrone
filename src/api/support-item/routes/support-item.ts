/**
 * support-item router
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::support-item.support-item', {
  config: {
    find: {
      middlewares: ['api::support-item.support-item-populate'],
    },
    findOne: {
      middlewares: ['api::support-item.support-item-populate'],
    },
  },
});
