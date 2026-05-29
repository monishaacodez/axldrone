/**
 * team service
 */

import { factories } from '@strapi/strapi';

// See `controllers/team.ts` for rationale.
export default factories.createCoreService('api::team.team' as any);
