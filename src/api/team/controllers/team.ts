/**
 * team controller
 */

import { factories } from '@strapi/strapi';

// NOTE: Strapi's generated typings for ContentType UID are strict.
// In this repo, the `team` collection type exists but isn't picked up by
// the union type during build, so we cast to unblock the TS compiler.
export default factories.createCoreController('api::team.team' as any);
