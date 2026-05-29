'use strict';

const mysql = require('mysql2/promise');

function rel(media) {
  if (!media) return null;
  if (typeof media === 'number') return { id: media };
  if (media.id) return { id: media.id };
  return null;
}

function normalizeButton(btn) {
  if (!btn) return null;
  return {
    text: btn.text || '',
    link: btn.link || '#',
    variant: btn.variant || 'primary',
    openInNewTab: Boolean(btn.openInNewTab),
    type: btn.type || 'link',
  };
}

/** Old story items used highlightedText + afterHighlight; new CMS uses tabLabel with `{accent}` markers. */
function mergeLegacyStoryTabLabel(highlight, after) {
  const h = (highlight || '').trim();
  const a = after == null ? '' : String(after);
  const pieces = [];
  if (h) pieces.push(`{${h}}`);
  if (a.trim()) pieces.push(a.replace(/^\s+/, ''));
  return pieces.join(' ');
}

function mergeLegacySplitRevealHeadline(before, highlight, after) {
  const b = before == null ? '' : String(before);
  const h = (highlight || '').trim();
  const a = after == null ? '' : String(after);
  const pieces = [];
  if (b.trim()) pieces.push(b.replace(/\s+$/, ''));
  if (h) pieces.push(`{${h}}`);
  if (a.trim()) pieces.push(a.replace(/^\s+/, ''));
  return pieces.join(' ');
}

function normalizeHistoryHome(data) {
  const banner = (data.banner || []).map((b) => ({
    title: b.title || '',
    description: b.description || '',
    backgroundVideoUrl: b.backgroundVideoUrl || '',
    backgroundImage: rel(b.backgroundImage) || rel(b.droneImage),
    backgroundImageAlt: b.backgroundImageAlt || b.droneImageAlt || '',
    buttons: (b.buttons || []).map(normalizeButton).filter(Boolean),
  }));

  const Blocks = (data.Blocks || []).map((block) => {
    const base = { ...block };
    delete base.id;

    if (block.__component === 'blocks.our-drones') {
      base.drones = (block.drones || []).map((d) => ({
        title: d.title || '',
        description: d.description || '',
        image: rel(d.image),
        theme: d.theme || 'dark',
        links: (d.links || []).map(normalizeButton).filter(Boolean),
      }));
    }

    if (block.__component === 'blocks.solutions-section') {
      base.items = (block.items || []).map((i) => ({
        title: i.title || '',
        description: i.description || '',
        image: rel(i.image),
      }));
    }

    if (block.__component === 'blocks.build-section') {
      base.image = rel(block.image);
      base.buttons = (block.buttons || []).map(normalizeButton).filter(Boolean);
    }

    if (block.__component === 'blocks.drone-components-section') {
      base.items = (block.items || []).map((i) => ({
        title: i.title || '',
        description: i.description || '',
        image: rel(i.image),
      }));
      base.buttons = (block.buttons || []).map(normalizeButton).filter(Boolean);
    }

    if (block.__component === 'blocks.software-features-section') {
      base.items = (block.items || []).map((i) => ({
        title: i.title || '',
        description: i.description || '',
        image: rel(i.image),
      }));
    }

    if (block.__component === 'blocks.split-reveal-section') {
      base.headlineText =
        (block.headlineText && String(block.headlineText).trim()) ||
        mergeLegacySplitRevealHeadline(
          block.beforeHighlight,
          block.highlightedText,
          block.afterHighlight,
        );
      delete base.beforeHighlight;
      delete base.highlightedText;
      delete base.afterHighlight;
    }

    if (block.__component === 'blocks.story-section') {
      base.items = (block.items || []).map((i) => {
        const tabLabel =
          (i.tabLabel && String(i.tabLabel).trim()) ||
          mergeLegacyStoryTabLabel(i.highlightedText, i.afterHighlight) ||
          (i.desc || '');
        return {
          tabLabel,
          video: i.video || '',
        };
      });
    }

    if (block.__component === 'blocks.testimonials-section') {
      base.items = (block.items || []).map((i) => ({
        quote: i.quote || '',
        name: i.name || '',
        role: i.role || '',
        image: rel(i.image),
      }));
    }

    if (block.__component === 'blocks.partner-logos-section' || block.__component === 'blocks.industry-logos-section') {
      base.logos = (block.logos || []).map((l) => ({
        alt: l.alt || '',
        src: rel(l.src),
      }));
    }

    if (block.__component === 'blocks.news-section') {
      base.items = (block.items || []).map((i) => ({
        title: i.title || '',
        desc: i.desc || '',
        link: i.link || '#',
        image: rel(i.image),
      }));
    }

    if (block.__component === 'blocks.cta-section') {
      base.buttons = (block.buttons || []).map(normalizeButton).filter(Boolean);
    }

    return base;
  });

  return { banner, Blocks };
}

async function run() {
  const historyId = Number(process.argv[2] || 131);
  const db = await mysql.createConnection({
    host: process.env.DATABASE_HOST || '127.0.0.1',
    port: Number(process.env.DATABASE_PORT || 3306),
    user: process.env.DATABASE_USERNAME || 'root',
    password: process.env.DATABASE_PASSWORD || '',
    database: process.env.DATABASE_NAME || 'strapi_db',
  });

  const [rows] = await db.query('SELECT related_document_id, data FROM strapi_history_versions WHERE id = ?', [historyId]);
  await db.end();

  if (!rows.length) throw new Error(`history id ${historyId} not found`);

  const docId = rows[0].related_document_id;
  const parsed = JSON.parse(rows[0].data || '{}');
  const payload = normalizeHistoryHome(parsed);

  const { createStrapi, compileStrapi } = require('@strapi/strapi');
  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  app.log.level = 'error';

  try {
    await app.documents('api::home.home').update({
      documentId: docId,
      data: payload,
      status: 'published',
    });
    console.log(`Restored home document ${docId} from history id ${historyId}`);
  } finally {
    await app.destroy();
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});