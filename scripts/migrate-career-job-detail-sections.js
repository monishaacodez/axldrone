'use strict';

/**
 * Move legacy qualifications / softSkills into repeatable detailSections.
 *
 * Run once: cd axldrone && npm run migrate:career:job:sections
 */

const UID = 'api::career-job.career-job';

function toTextLineRows(lines) {
  return (lines || []).map((text) => ({ __component: 'career.text-line', text }));
}

function buildSectionsFromLegacy(job) {
  /** @type {{ sectionTitle: string, lines: { text: string }[] }[]} */
  const sections = [];

  const qualifications = Array.isArray(job.qualifications) ? job.qualifications : [];
  if (qualifications.length) {
    sections.push({
      sectionTitle: 'Qualifications',
      lines: qualifications.map((row) => ({
        text: typeof row?.text === 'string' ? row.text : String(row?.text ?? ''),
      })).filter((row) => row.text.trim()),
    });
  }

  const softSkills = Array.isArray(job.softSkills) ? job.softSkills : [];
  if (softSkills.length) {
    sections.push({
      sectionTitle: 'Soft skills',
      lines: softSkills.map((row) => ({
        text: typeof row?.text === 'string' ? row.text : String(row?.text ?? ''),
      })).filter((row) => row.text.trim()),
    });
  }

  return sections
    .filter((section) => section.sectionTitle && section.lines.length)
    .map((section) => ({
      __component: 'career.job-detail-section',
      sectionTitle: section.sectionTitle,
      lines: toTextLineRows(section.lines.map((line) => line.text)),
    }));
}

async function main() {
  const { createStrapi, compileStrapi } = require('@strapi/strapi');
  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  app.log.level = 'error';

  try {
    const rows = await app.db.query(UID).findMany({});
    console.log(`Found ${rows.length} career job(s).`);

    for (const row of rows) {
      if (!row?.documentId) continue;

      const job = await app.documents(UID).findOne({
        documentId: row.documentId,
        populate: {
          detailSections: { populate: ['lines'] },
          qualifications: true,
          softSkills: true,
        },
      });

      if (!job) continue;

      const existing = Array.isArray(job.detailSections) ? job.detailSections : [];
      if (existing.length) {
        console.log(`  • ${row.documentId}: already has detailSections (${existing.length})`);
        continue;
      }

      const detailSections = buildSectionsFromLegacy(job);
      if (!detailSections.length) {
        console.log(`  • ${row.documentId}: nothing to migrate`);
        continue;
      }

      await app.documents(UID).update({
        documentId: row.documentId,
        data: { detailSections },
        status: job.publishedAt ? 'published' : 'draft',
      });

      console.log(
        `  • ${row.documentId}: migrated ${detailSections.length} section(s)`,
      );
    }

    console.log('Career job detailSections migration complete.');
  } finally {
    await app.destroy();
  }
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
