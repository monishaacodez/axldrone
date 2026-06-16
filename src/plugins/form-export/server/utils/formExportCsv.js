'use strict';

const UTF8_BOM = '\uFEFF';

function escapeCsvCell(value) {
  if (value == null) return '';
  const raw =
    typeof value === 'boolean' ? (value ? 'true' : 'false') : String(value);
  if (/[",\r\n]/.test(raw)) {
    return `"${raw.replace(/"/g, '""')}"`;
  }
  return raw;
}

function rowsToCsv(rows, columns) {
  const headerLine = columns.map((col) => escapeCsvCell(col.header)).join(',');
  const body = rows.map((row) =>
    columns
      .map((col) => {
        const value = col.getValue ? col.getValue(row) : row[col.key];
        return escapeCsvCell(value);
      })
      .join(','),
  );
  return [headerLine, ...body].join('\r\n');
}

async function fetchAllSubmissionRows(strapi, uid, options = {}) {
  const query = {
    orderBy: { createdAt: 'desc' },
  };
  if (Array.isArray(options.populate) && options.populate.length) {
    query.populate = options.populate;
  }

  const rows = await strapi.db.query(uid).findMany(query);

  if (!Array.isArray(rows)) return [];
  return rows.filter((row) => Boolean(row) && typeof row === 'object');
}

function resumeUrlFromRow(row) {
  const resume = row?.resume;
  if (!resume || typeof resume !== 'object') return '';
  const url = resume.url;
  return typeof url === 'string' ? url.trim() : '';
}

function isContactPageSubmission(row) {
  if (row.formSource === 'contact-page') return true;
  if (row.formSource === 'request-quote') return false;
  const url = String(row.sourcePageUrl || '');
  if (!url) return true;
  return /\/contact\/?($|[?#])/i.test(url);
}

function isRequestQuoteSubmission(row) {
  if (row.formSource === 'request-quote') return true;
  if (row.formSource === 'contact-page') return false;
  const url = String(row.sourcePageUrl || '');
  return Boolean(url) && !/\/contact\/?($|[?#])/i.test(url);
}

async function fetchContactInquiryRows(strapi, { formSource } = {}) {
  const rows = await fetchAllSubmissionRows(
    strapi,
    'api::contact-inquiry.contact-inquiry',
  );
  if (formSource === 'contact-page') {
    return rows.filter(isContactPageSubmission);
  }
  if (formSource === 'request-quote') {
    return rows.filter(isRequestQuoteSubmission);
  }
  return rows;
}

function formatDateValue(row, key) {
  const value = row[key];
  if (!value) return '';
  const date = value instanceof Date ? value : new Date(String(value));
  return Number.isNaN(date.getTime()) ? String(value) : date.toISOString();
}

const CONTACT_INQUIRY_COLUMNS = [
  {
    key: 'createdAt',
    header: 'Submitted At',
    getValue: (r) => formatDateValue(r, 'createdAt'),
  },
  { key: 'fullName', header: 'Full Name' },
  { key: 'designation', header: 'Designation' },
  { key: 'phone', header: 'Phone' },
  { key: 'email', header: 'Email' },
  { key: 'companyName', header: 'Company' },
  { key: 'country', header: 'Country' },
  { key: 'inquiryType', header: 'Inquiry Type' },
  { key: 'message', header: 'Message' },
  { key: 'sourcePageUrl', header: 'Source Page' },
  { key: 'consent', header: 'Consent' },
];

const CAREER_APPLICATION_COLUMNS = [
  {
    key: 'createdAt',
    header: 'Submitted At',
    getValue: (r) => formatDateValue(r, 'createdAt'),
  },
  { key: 'jobTitle', header: 'Job Title' },
  { key: 'jobSlug', header: 'Job Slug' },
  { key: 'fullName', header: 'Full Name' },
  { key: 'qualification', header: 'Qualification' },
  { key: 'experience', header: 'Experience' },
  { key: 'email', header: 'Email' },
  { key: 'mobile', header: 'Mobile' },
  { key: 'currentCity', header: 'Current City' },
  { key: 'currentCTC', header: 'Current CTC' },
  { key: 'resumeFileName', header: 'Resume File Name' },
  {
    key: 'resumeUrl',
    header: 'Resume URL',
    getValue: (r) => resumeUrlFromRow(r),
  },
  { key: 'consent', header: 'Consent' },
];

const SUPPORT_DOWNLOAD_COLUMNS = [
  {
    key: 'createdAt',
    header: 'Submitted At',
    getValue: (r) => formatDateValue(r, 'createdAt'),
  },
  { key: 'name', header: 'Name' },
  { key: 'email', header: 'Email' },
  { key: 'mobile', header: 'Mobile' },
  { key: 'productTitle', header: 'Product' },
];

const ALL_FORMS_COLUMNS = [
  { key: 'formType', header: 'Form Type' },
  {
    key: 'createdAt',
    header: 'Submitted At',
    getValue: (r) => formatDateValue(r, 'createdAt'),
  },
  {
    key: 'fullName',
    header: 'Full Name',
    getValue: (r) => String(r.fullName ?? r.name ?? ''),
  },
  { key: 'email', header: 'Email' },
  {
    key: 'phone',
    header: 'Phone',
    getValue: (r) => String(r.phone ?? r.mobile ?? ''),
  },
  { key: 'designation', header: 'Designation' },
  { key: 'companyName', header: 'Company' },
  { key: 'country', header: 'Country' },
  { key: 'inquiryType', header: 'Inquiry Type' },
  { key: 'message', header: 'Message' },
  { key: 'sourcePageUrl', header: 'Source Page' },
  { key: 'jobTitle', header: 'Job Title' },
  { key: 'jobSlug', header: 'Job Slug' },
  { key: 'qualification', header: 'Qualification' },
  { key: 'experience', header: 'Experience' },
  { key: 'currentCity', header: 'Current City' },
  { key: 'currentCTC', header: 'Current CTC' },
  { key: 'resumeFileName', header: 'Resume File Name' },
  {
    key: 'resumeUrl',
    header: 'Resume URL',
    getValue: (r) => resumeUrlFromRow(r),
  },
  { key: 'productTitle', header: 'Product' },
  { key: 'consent', header: 'Consent' },
];

const REQUEST_QUOTE_COLUMNS = CONTACT_INQUIRY_COLUMNS;

async function buildFormExportCsv(strapi, uid, columns, options = {}) {
  const rows = await fetchAllSubmissionRows(strapi, uid, options);
  return UTF8_BOM + rowsToCsv(rows, columns);
}

async function buildContactInquiryExportCsv(strapi, formSource) {
  const rows = await fetchContactInquiryRows(strapi, { formSource });
  return UTF8_BOM + rowsToCsv(rows, CONTACT_INQUIRY_COLUMNS);
}

async function buildAllFormsExportCsv(strapi) {
  const [contact, requestQuote, career, support] = await Promise.all([
    fetchContactInquiryRows(strapi, { formSource: 'contact-page' }),
    fetchAllSubmissionRows(
      strapi,
      'api::request-quote-inquiry.request-quote-inquiry',
    ),
    fetchAllSubmissionRows(strapi, 'api::career-application.career-application', {
      populate: ['resume'],
    }),
    fetchAllSubmissionRows(
      strapi,
      'api::support-download-inquiry.support-download-inquiry',
    ),
  ]);

  const merged = [
    ...contact.map((row) => ({ ...row, formType: 'Contact Inquiry' })),
    ...requestQuote.map((row) => ({ ...row, formType: 'Request a Quote' })),
    ...career.map((row) => ({ ...row, formType: 'Career Application' })),
    ...support.map((row) => ({ ...row, formType: 'Support Download' })),
  ].sort((a, b) => {
    const aTime = new Date(String(a.createdAt ?? 0)).getTime();
    const bTime = new Date(String(b.createdAt ?? 0)).getTime();
    return bTime - aTime;
  });

  return UTF8_BOM + rowsToCsv(merged, ALL_FORMS_COLUMNS);
}

function sendCsvDownload(ctx, csv, filename) {
  ctx.set('Content-Type', 'text/csv; charset=utf-8');
  ctx.set('Content-Disposition', `attachment; filename="${filename}"`);
  ctx.body = csv;
}

module.exports = {
  buildAllFormsExportCsv,
  buildContactInquiryExportCsv,
  buildFormExportCsv,
  CONTACT_INQUIRY_COLUMNS,
  REQUEST_QUOTE_COLUMNS,
  CAREER_APPLICATION_COLUMNS,
  SUPPORT_DOWNLOAD_COLUMNS,
  sendCsvDownload,
};
