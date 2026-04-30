/**
 * Applies deep populate for GET /api/global when no explicit populate query is sent.
 *
 * Permissions: In Strapi Admin → Settings → Users & permissions → Roles → Public,
 * enable `find` (Global single type) so the frontend can read navigation data.
 */

import type { Core } from '@strapi/strapi';
import { getDeepPopulate } from '../../../utils/deepPopulate';

export default (config, { strapi }: { strapi: Core.Strapi }) => {
  return async (ctx, next) => {
    if (ctx.request.method === 'GET' && !ctx.query.populate) {
      ctx.query.populate = getDeepPopulate('api::global.global', strapi, 12);
    }
    await next();
  };
};
