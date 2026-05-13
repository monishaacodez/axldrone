/**
 * component-page router
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::component-page.component-page', {
  config: {
    find: {
      middlewares: ['api::component-page.component-page-populate'],
    },
    findOne: {
      middlewares: ['api::component-page.component-page-populate'],
    },
  },
});
