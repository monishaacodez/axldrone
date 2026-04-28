/**
 * `home-populate` middleware
 */

import type { Core } from '@strapi/strapi';
import { getDeepPopulate } from '../../../utils/deepPopulate';

export default (config, { strapi }: { strapi: Core.Strapi }) => {
  return async (ctx, next) => {
    // Apply only for GET requests (safe)
    if (ctx.request.method === 'GET') {

      // Don't override if user already passed populate
      if (!ctx.query.populate) {
        ctx.query.populate = getDeepPopulate('api::home.home', strapi, 3);
           
      }
      
    }

    await next();
  };
};