/**
 * Deep populate for GET /api/contact
 */

import type { Core } from '@strapi/strapi';
import { getDeepPopulate } from '../../../utils/deepPopulate';

export default (config, { strapi }: { strapi: Core.Strapi }) => {
  return async (ctx, next) => {
    if (ctx.request.method === 'GET') {
      const depthRaw = Number(ctx.query.pLevel);
      const depth = Number.isFinite(depthRaw) && depthRaw > 0 ? Math.min(depthRaw, 12) : 10;
      ctx.query.populate = getDeepPopulate('api::contact.contact', strapi, depth);
    }
    await next();
  };
};
