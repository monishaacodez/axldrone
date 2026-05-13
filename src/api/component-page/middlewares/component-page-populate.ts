/**
 * Deep populate for GET /api/component-pages and /api/component-pages/:id
 */

import type { Core } from '@strapi/strapi';
import { getDeepPopulate } from '../../../utils/deepPopulate';

export default (config, { strapi }: { strapi: Core.Strapi }) => {
  return async (ctx, next) => {
    if (ctx.request.method === 'GET' && !ctx.query.populate) {
      ctx.query.populate = getDeepPopulate('api::component-page.component-page', strapi, 12);
    }
    await next();
  };
};
