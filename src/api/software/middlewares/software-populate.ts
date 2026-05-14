/**
 * `software-populate` middleware — same deep populate strategy as home.
 */

import type { Core } from '@strapi/strapi';
import { getDeepPopulate } from '../../../utils/deepPopulate';

export default (config, { strapi }: { strapi: Core.Strapi }) => {
  return async (ctx, next) => {
    if (ctx.request.method === 'GET') {
      ctx.query.populate = getDeepPopulate('api::software.software', strapi, 3);
    }
    await next();
  };
};
