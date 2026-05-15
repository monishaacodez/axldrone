'use strict';

/**
 * Migrates split highlight Strapi fields to single `{marker}` text fields.
 *
 * Updates (when legacy fields are present and new field is empty):
 * - api::home.home → Blocks (split-reveal-section, story-section items)
 * - api::software.software → Blocks (software-app-intro, split-reveal-section)
 * - api::product.product → splitReveal
 * - api::component-page.component-page → splitReveal
 *
 * Run from Strapi root:
 *   cd axldrone && npm run migrate:highlight-markers
 *
 * Backup: writes scripts/backups/highlight-markers-migrate-<timestamp>.json with prior Home/Software snapshots.
 */

const fs = require('fs-extra');
const path = require('path');

function mergeTriple(before, highlight, after) {
  const b = before == null ? '' : String(before);
  const h = (highlight || '').trim();
  const a = after == null ? '' : String(after);
  const pieces = [];
  if (b.trim()) pieces.push(b.replace(/\s+$/, ''));
  if (h) pieces.push(`{${h}}`);
  if (a.trim()) pieces.push(a.replace(/^\s+/, ''));
  return pieces.join(' ');
}

function mergeStoryTab(highlight, after) {
  return mergeTriple('', highlight, after);
}

function mapHomeBlock(block) {
  if (!block || !block.__component) return block;
  const b = { ...block };
  if (block.__component === 'blocks.split-reveal-section') {
    const headlineText =
      (block.headlineText && String(block.headlineText).trim()) ||
      mergeTriple(block.beforeHighlight, block.highlightedText, block.afterHighlight);
    delete b.beforeHighlight;
    delete b.highlightedText;
    delete b.afterHighlight;
    b.headlineText = headlineText || '';
  }
  if (block.__component === 'blocks.story-section' && Array.isArray(block.items)) {
    b.items = block.items.map((it) => {
      const tabLabel =
        (it.tabLabel && String(it.tabLabel).trim()) ||
        mergeStoryTab(it.highlightedText, it.afterHighlight) ||
        (it.desc ? String(it.desc) : '');
      return { tabLabel, video: it.video || '' };
    });
  }
  return b;
}

function mapSoftwareBlock(block) {
  if (!block || !block.__component) return block;
  const b = { ...block };
  if (block.__component === 'blocks.software-app-intro') {
    const introLine =
      (block.introLine && String(block.introLine).trim()) ||
      mergeTriple(block.beforeHighlight, block.highlightedText, block.afterHighlight);
    delete b.beforeHighlight;
    delete b.highlightedText;
    delete b.afterHighlight;
    b.introLine = introLine || '';
  }
  if (block.__component === 'blocks.split-reveal-section') {
    const headlineText =
      (block.headlineText && String(block.headlineText).trim()) ||
      mergeTriple(block.beforeHighlight, block.highlightedText, block.afterHighlight);
    delete b.beforeHighlight;
    delete b.highlightedText;
    delete b.afterHighlight;
    b.headlineText = headlineText || '';
  }
  return b;
}

function mapSplitRevealComponent(sr) {
  if (!sr || typeof sr !== 'object') return sr;
  const headlineText =
    (sr.headlineText && String(sr.headlineText).trim()) ||
    mergeTriple(sr.splitBefore, sr.splitHighlight, sr.splitAfter);
  if (!headlineText) return sr;
  const out = { ...sr };
  delete out.splitBefore;
  delete out.splitHighlight;
  delete out.splitAfter;
  out.headlineText = headlineText;
  return out;
}

async function main() {
  const { createStrapi, compileStrapi } = require('@strapi/strapi');
  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  app.log.level = 'error';

  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupDir = path.resolve(__dirname, 'backups');
  await fs.mkdirp(backupDir);
  const backupPath = path.join(backupDir, `highlight-markers-migrate-${stamp}.json`);
  const backup = {};

  try {
    const homeRow = await app.db.query('api::home.home').findOne({ where: {} });
    if (homeRow?.documentId) {
      const homeDoc = await app.documents('api::home.home').findOne({
        documentId: homeRow.documentId,
        populate: ['Blocks', 'Blocks.items'],
      });
      backup.home = { documentId: homeRow.documentId, Blocks: homeDoc?.Blocks };
      const blocks = Array.isArray(homeDoc?.Blocks) ? homeDoc.Blocks.map(mapHomeBlock) : homeDoc?.Blocks;
      await app.documents('api::home.home').update({
        documentId: homeRow.documentId,
        data: { Blocks: blocks },
        status: 'published',
      });
      console.log('Updated api::home.home Blocks');
    } else {
      console.log('No Home document found; skipping home.');
    }

    const swRow = await app.db.query('api::software.software').findOne({ where: {} });
    if (swRow?.documentId) {
      const swDoc = await app.documents('api::software.software').findOne({
        documentId: swRow.documentId,
        populate: ['Blocks'],
      });
      backup.software = { documentId: swRow.documentId, Blocks: swDoc?.Blocks };
      const blocks = Array.isArray(swDoc?.Blocks) ? swDoc.Blocks.map(mapSoftwareBlock) : swDoc?.Blocks;
      await app.documents('api::software.software').update({
        documentId: swRow.documentId,
        data: { Blocks: blocks },
        status: 'published',
      });
      console.log('Updated api::software.software Blocks');
    } else {
      console.log('No Software document found; skipping software.');
    }

    const products = await app.db.query('api::product.product').findMany({ where: {} });
    for (const row of products || []) {
      if (!row?.documentId) continue;
      const doc = await app.documents('api::product.product').findOne({
        documentId: row.documentId,
        populate: ['splitReveal'],
      });
      if (!doc?.splitReveal) continue;
      const nextSr = mapSplitRevealComponent(doc.splitReveal);
      if (nextSr === doc.splitReveal) continue;
      await app.documents('api::product.product').update({
        documentId: row.documentId,
        data: { splitReveal: nextSr },
        status: 'published',
      });
      console.log(`Updated product splitReveal: ${row.slug || row.documentId}`);
    }

    const compPages = await app.db.query('api::component-page.component-page').findMany({ where: {} });
    for (const row of compPages || []) {
      if (!row?.documentId) continue;
      const doc = await app.documents('api::component-page.component-page').findOne({
        documentId: row.documentId,
        populate: ['splitReveal'],
      });
      if (!doc?.splitReveal) continue;
      const nextSr = mapSplitRevealComponent(doc.splitReveal);
      if (nextSr === doc.splitReveal) continue;
      await app.documents('api::component-page.component-page').update({
        documentId: row.documentId,
        data: { splitReveal: nextSr },
        status: 'published',
      });
      console.log(`Updated component-page splitReveal: ${row.slug || row.documentId}`);
    }

    await fs.writeJson(backupPath, backup, { spaces: 2 });
    console.log(`Backup written to ${backupPath}`);
  } finally {
    await app.destroy();
  }

  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
