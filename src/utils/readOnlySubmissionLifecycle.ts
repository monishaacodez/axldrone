import { errors } from '@strapi/utils';

const { ApplicationError } = errors;

/** Blocks edits to form submission records in the admin and API. */
export function createReadOnlySubmissionLifecycle() {
  return {
    async beforeUpdate() {
      throw new ApplicationError('Form submissions cannot be edited.');
    },
  };
}
