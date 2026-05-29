/**
 * `support-populate` middleware
 */

import type { Core } from '@strapi/strapi';
import { getDeepPopulate } from '../../../utils/deepPopulate';

export default (config, { strapi }: { strapi: Core.Strapi }) => {
  return async (ctx, next) => {
    if (ctx.request.method === 'GET') {
      ctx.query.populate = getDeepPopulate('api::support.support', strapi, 10);
    }
    await next();
  };
};
