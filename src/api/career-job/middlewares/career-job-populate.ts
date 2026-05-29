/**
 * Deep populate for GET /api/career-jobs (banner.Button, qualifications, etc.)
 * Always applies — frontend sends `pLevel` but not `populate`, and nested
 * components need explicit populate on this collection type.
 */

import type { Core } from '@strapi/strapi';
import { getDeepPopulate } from '../../../utils/deepPopulate';

export default (config, { strapi }: { strapi: Core.Strapi }) => {
  return async (ctx, next) => {
    if (ctx.request.method === 'GET') {
      const depthRaw = Number(ctx.query.pLevel);
      const depth = Number.isFinite(depthRaw) && depthRaw > 0 ? Math.min(depthRaw, 12) : 10;
      ctx.query.populate = getDeepPopulate('api::career-job.career-job', strapi, depth);
    }
    await next();
  };
};
