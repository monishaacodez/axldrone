import { createReadOnlySubmissionLifecycle } from '../../../../utils/readOnlySubmissionLifecycle';
import { sanitizeCareerApplication } from '../../../../utils/formSubmissionValidation';

const readOnly = createReadOnlySubmissionLifecycle();

export default {
  ...readOnly,
  async beforeCreate(event) {
    const raw = event.params?.data;
    if (!raw || typeof raw !== 'object') return;
    const clean = sanitizeCareerApplication(raw as Record<string, unknown>);
    Object.assign(raw, clean);
  },
};
