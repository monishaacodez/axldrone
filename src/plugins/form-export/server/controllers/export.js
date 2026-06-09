'use strict';

const {
  buildAllFormsExportCsv,
  buildFormExportCsv,
  CAREER_APPLICATION_COLUMNS,
  CONTACT_INQUIRY_COLUMNS,
  sendCsvDownload,
  SUPPORT_DOWNLOAD_COLUMNS,
} = require('../utils/formExportCsv');

module.exports = {
  async contactInquiries(ctx) {
    const csv = await buildFormExportCsv(
      strapi,
      'api::contact-inquiry.contact-inquiry',
      CONTACT_INQUIRY_COLUMNS,
    );
    sendCsvDownload(ctx, csv, 'contact-inquiries.csv');
  },

  async careerApplications(ctx) {
    const csv = await buildFormExportCsv(
      strapi,
      'api::career-application.career-application',
      CAREER_APPLICATION_COLUMNS,
    );
    sendCsvDownload(ctx, csv, 'career-applications.csv');
  },

  async supportDownloadInquiries(ctx) {
    const csv = await buildFormExportCsv(
      strapi,
      'api::support-download-inquiry.support-download-inquiry',
      SUPPORT_DOWNLOAD_COLUMNS,
    );
    sendCsvDownload(ctx, csv, 'support-download-inquiries.csv');
  },

  async allForms(ctx) {
    const csv = await buildAllFormsExportCsv(strapi);
    sendCsvDownload(ctx, csv, 'all-form-submissions.csv');
  },
};
