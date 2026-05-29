/**
 * career-job router
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::career-job.career-job' as any, {
  config: {
    find: {
      middlewares: ['api::career-job.career-job-populate'],
    },
    findOne: {
      middlewares: ['api::career-job.career-job-populate'],
    },
  },
});
