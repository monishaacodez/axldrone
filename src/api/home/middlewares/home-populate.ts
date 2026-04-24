/**
 * `home-populate` middleware
 */

import type { Core } from '@strapi/strapi';
import { getDeepPopulate } from '../../../utils/deepPopulate';
import { log } from 'console';

export default (config, { strapi }: { strapi: Core.Strapi }) => {
  return async (ctx, next) => {

    strapi.log.info('In home-populate middleware');
    console.log(ctx.query.populate);    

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