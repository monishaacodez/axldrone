/**
 * Deep populate for GET /api/products and /api/products/:id
 */

import type { Core } from '@strapi/strapi';
import { getDeepPopulate } from '../../../utils/deepPopulate';

export default (config, { strapi }: { strapi: Core.Strapi }) => {
  return async (ctx, next) => {
    if (ctx.request.method === 'GET' && !ctx.query.populate) {
      ctx.query.populate = getDeepPopulate('api::product.product', strapi, 12);
    }
    await next();
  };
};
