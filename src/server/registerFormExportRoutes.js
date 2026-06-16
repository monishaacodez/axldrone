'use strict';

const path = require('path');

/**
 * Register form CSV export admin routes on the main Strapi app.
 * Kept outside the plugin server entry so routes always load (Strapi only reads .js plugin servers).
 */
module.exports = function registerFormExportRoutes(strapi) {
  const formExport = require(path.join(
    strapi.dirs.app.root,
    'src/plugins/form-export/server/utils/formExportCsv',
  ));

  const policies = ['admin::isAuthenticatedAdmin'];

  strapi.server.routes({
    type: 'admin',
    prefix: '/form-export',
    routes: [
      {
        method: 'GET',
        path: '/contact-inquiries',
        handler: async (ctx) => {
          const csv = await formExport.buildContactInquiryExportCsv(
            strapi,
            'contact-page',
          );
          formExport.sendCsvDownload(ctx, csv, 'contact-inquiries.csv');
        },
        config: { policies },
      },
      {
        method: 'GET',
        path: '/request-quote-inquiries',
        handler: async (ctx) => {
          const csv = await formExport.buildFormExportCsv(
            strapi,
            'api::request-quote-inquiry.request-quote-inquiry',
            formExport.REQUEST_QUOTE_COLUMNS,
          );
          formExport.sendCsvDownload(ctx, csv, 'request-a-quote.csv');
        },
        config: { policies },
      },
      {
        method: 'GET',
        path: '/career-applications',
        handler: async (ctx) => {
          const csv = await formExport.buildFormExportCsv(
            strapi,
            'api::career-application.career-application',
            formExport.CAREER_APPLICATION_COLUMNS,
            { populate: ['resume'] },
          );
          formExport.sendCsvDownload(ctx, csv, 'career-applications.csv');
        },
        config: { policies },
      },
      {
        method: 'GET',
        path: '/support-download-inquiries',
        handler: async (ctx) => {
          const csv = await formExport.buildFormExportCsv(
            strapi,
            'api::support-download-inquiry.support-download-inquiry',
            formExport.SUPPORT_DOWNLOAD_COLUMNS,
          );
          formExport.sendCsvDownload(ctx, csv, 'support-download-inquiries.csv');
        },
        config: { policies },
      },
      {
        method: 'GET',
        path: '/all',
        handler: async (ctx) => {
          const csv = await formExport.buildAllFormsExportCsv(strapi);
          formExport.sendCsvDownload(ctx, csv, 'all-form-submissions.csv');
        },
        config: { policies },
      },
    ],
  });
};
