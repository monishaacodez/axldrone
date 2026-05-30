/**
 * contact router
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::contact.contact' as any, {
  config: {
    find: {
      middlewares: ['api::contact.contact-populate'],
    },
  },
});
