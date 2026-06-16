import { createReadOnlySubmissionLifecycle } from '../../../../utils/readOnlySubmissionLifecycle';
import { sanitizeRequestQuoteInquiry } from '../../../../utils/formSubmissionValidation';

const readOnly = createReadOnlySubmissionLifecycle();

export default {
  ...readOnly,
  async beforeCreate(event) {
    const raw = event.params?.data;
    if (!raw || typeof raw !== 'object') return;
    const clean = sanitizeRequestQuoteInquiry(raw as Record<string, unknown>);
    Object.assign(raw, clean);
  },
};
