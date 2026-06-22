'use strict';

/**
 * Sets Global.mailchimpSubscribeUrl from MAILCHIMP_SUBSCRIBE_URL (or first CLI arg).
 * Does not overwrite an existing non-empty value unless FORCE_MAILCHIMP_SEED=1.
 *
 * Run: cd axldrone && npm run seed:global:mailchimp
 * Or:  MAILCHIMP_SUBSCRIBE_URL="https://..." npm run seed:global:mailchimp
 */

async function main() {
  const url = (process.argv[2] || process.env.MAILCHIMP_SUBSCRIBE_URL || '').trim();
  if (!url) {
    console.error(
      'Missing URL. Set MAILCHIMP_SUBSCRIBE_URL or pass the action URL as the first argument.',
    );
    process.exit(1);
    return;
  }

  const { createStrapi, compileStrapi } = require('@strapi/strapi');

  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  app.log.level = 'error';

  try {
    const existing = await app.db.query('api::global.global').findOne({ where: {} });
    if (!existing?.documentId) {
      console.error('Global entry not found. Create Global in Strapi admin first.');
      process.exit(1);
      return;
    }

    const current =
      typeof existing.mailchimpSubscribeUrl === 'string'
        ? existing.mailchimpSubscribeUrl.trim()
        : '';

    if (current && process.env.FORCE_MAILCHIMP_SEED !== '1') {
      console.log('Global.mailchimpSubscribeUrl already set — skipped (use FORCE_MAILCHIMP_SEED=1 to overwrite).');
      return;
    }

    await app.documents('api::global.global').update({
      documentId: existing.documentId,
      data: { mailchimpSubscribeUrl: url },
    });

    console.log('Updated Global.mailchimpSubscribeUrl.');
  } finally {
    await app.destroy();
  }

  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
