'use strict';

/**
 * Seeds career job collection entries for /career/[slug]/ detail pages.
 * Run: cd axldrone && npm run seed:career:jobs
 */

const CAREER_JOBS = [
  {
    slug: 'business-development-manager-retail-sales',
    title: 'Business Development Manager (Retail Sales)',
    location: 'Kochi, Kerala',
    reportsTo: 'Head of Sales / Director',
    experience: '5–8 years',
    objectives:
      "The BDM will be the primary architect of Axldrone's retail footprint. Your goal is to build, lead, and scale a high-performance retail sales organization from the ground up in Kochi and surrounding regions. You will be responsible for hitting aggressive revenue targets through dealer acquisition, retail partnerships, and direct-to-consumer strategies.",
    detailSections: [
      {
        sectionTitle: 'Qualifications',
        lines: [
          "Education: MBA or Bachelor's degree in Business, Marketing, or Engineering.",
          'Proven Track Record: Demonstrated experience in scaling a retail network and consistently hitting 100%+ of sales targets.',
          'Industry Knowledge: While drone experience is a plus, a background in Consumer Durables (Croma, Reliance Digital types), Agri-Tech, or Telecom is highly valued.',
          'Language: Fluency in Hindi and English is mandatory for the Kochi market.',
        ],
      },
      {
        sectionTitle: 'Soft skills',
        lines: [
          'The "Hustler" Mindset: A self-starter who is comfortable with ambiguity and rapid growth.',
          'Negotiation: Ability to close high-value deals with regional distributors.',
          'Tech Enthusiast: Must be able to explain complex drone specs (flight time, payload, sensor types) in simple retail terms.',
        ],
      },
    ],
    applyLink: '#apply',
    showBannerButton: true,
    bannerButtonText: 'Back to listing',
    bannerDescription:
      "Join us in building intelligent drone systems that solve real-world challenges. At Axldrone, you'll work on cutting-edge technology, take ownership of meaningful projects, and collaborate with a team driven to push boundaries every day.",
  },
  {
    slug: 'senior-electronics-engineer',
    title: 'Senior Electronics Engineer',
    location: 'Kochi, Kerala',
    detailSections: [
      {
        sectionTitle: 'Qualifications',
        lines: [
          '5+ years in electronics design and embedded hardware development.',
          'Hands-on experience with schematic capture and PCB layout tools.',
          'Knowledge of power electronics, sensors, and communication interfaces.',
        ],
      },
      {
        sectionTitle: 'Soft skills',
        lines: [
          'Strong analytical and problem-solving skills.',
          'Excellent communication and interpersonal abilities.',
          'Ability to work effectively in a team-oriented environment.',
        ],
      },
    ],
    applyLink: '#apply',
    showBannerButton: true,
    bannerButtonText: 'Back to listing',
  },
  {
    slug: 'marketing-director',
    title: 'Marketing Director',
    location: 'Kochi, Kerala',
    detailSections: [
      {
        sectionTitle: 'Qualifications',
        lines: [
          '8+ years in strategic marketing with leadership experience.',
          'Strong brand and performance marketing fundamentals.',
          'Ability to translate technical products into compelling narratives.',
        ],
      },
      {
        sectionTitle: 'Soft skills',
        lines: [
          'Strong leadership and team management abilities.',
          'Excellent communication and presentation skills.',
          'Ability to drive marketing initiatives and campaigns.',
        ],
      },
    ],
    applyLink: '#apply',
    showBannerButton: true,
    bannerButtonText: 'Back to listing',
  },
  {
    slug: 'assembly-technician',
    title: 'Assembly Technician',
    location: 'Kochi, Kerala',
    detailSections: [
      {
        sectionTitle: 'Qualifications',
        lines: [
          'Diploma/ITI or equivalent technical background.',
          'Experience in precision assembly or electronics manufacturing.',
          'Attention to detail and a strong quality-first mindset.',
        ],
      },
      {
        sectionTitle: 'Soft skills',
        lines: [
          'Strong attention to detail and quality standards.',
          'Good communication and teamwork skills.',
          'Ability to follow instructions and work in a structured environment.',
        ],
      },
    ],
    applyLink: '#apply',
    showBannerButton: true,
    bannerButtonText: 'Back to listing',
  },
  {
    slug: 'zoho-administrator',
    title: 'Zoho Administrator',
    location: 'Kochi, Kerala',
    detailSections: [
      {
        sectionTitle: 'Qualifications',
        lines: [
          'Hands-on Zoho admin experience across core modules.',
          'Strong problem-solving and process-mapping capability.',
          'Experience integrating Zoho with third-party systems is a plus.',
        ],
      },
      {
        sectionTitle: 'Soft skills',
        lines: [
          'Excellent communication and collaboration skills.',
          'Strong organizational and time management abilities.',
          'Ability to provide technical support and training to users.',
        ],
      },
    ],
    applyLink: '#apply',
    showBannerButton: true,
    bannerButtonText: 'Back to listing',
  },
  {
    slug: 'production-factory-manager',
    title: 'Production / Factory Manager',
    location: 'Palakkad, Kerala',
    detailSections: [
      {
        sectionTitle: 'Qualifications',
        lines: [
          '7+ years in production or factory management roles.',
          'Strong understanding of manufacturing KPIs and quality systems.',
          'Experience in aerospace, electronics, or precision manufacturing preferred.',
        ],
      },
      {
        sectionTitle: 'Soft skills',
        lines: [
          'Strong leadership and operational planning skills.',
          'Excellent communication across production and leadership teams.',
          'Commitment to safety, quality, and continuous improvement.',
        ],
      },
    ],
    applyLink: '#apply',
    showBannerButton: true,
    bannerButtonText: 'Back to listing',
  },
];

function toDetailSections(sections) {
  return (sections || []).map((section) => ({
    sectionTitle: section.sectionTitle,
    lines: (section.lines || []).map((text) => ({ text })),
  }));
}

function buildPayload(job) {
  return {
    title: job.title,
    slug: job.slug,
    location: job.location || '',
    reportsTo: job.reportsTo || '',
    experience: job.experience || '',
    objectives: job.objectives || '',
    applyLink: job.applyLink || '#apply',
    bannerDescription: job.bannerDescription || '',
    showBannerButton: job.showBannerButton ?? true,
    bannerButtonText: job.bannerButtonText || 'Back to listing',
    detailSections: toDetailSections(job.detailSections),
  };
}

async function ensurePublicCareerJobPermissions(strapi) {
  const publicRole = await strapi.query('plugin::users-permissions.role').findOne({
    where: { type: 'public' },
  });
  if (!publicRole?.id) return;

  for (const action of ['find', 'findOne']) {
    const actionName = `api::career-job.career-job.${action}`;
    const existing = await strapi.query('plugin::users-permissions.permission').findOne({
      where: { action: actionName, role: publicRole.id },
    });
    if (existing) continue;
    await strapi.query('plugin::users-permissions.permission').create({
      data: { action: actionName, role: publicRole.id },
    });
    console.log(`Created permission: ${actionName}`);
  }
}

async function main() {
  const { createStrapi, compileStrapi } = require('@strapi/strapi');
  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  app.log.level = 'error';

  try {
    await ensurePublicCareerJobPermissions(app);

    for (const job of CAREER_JOBS) {
      const existing = await app.db.query('api::career-job.career-job').findOne({
        where: { slug: job.slug },
      });

      if (existing) {
        console.log(`Career job "${job.slug}" already exists; skipping.`);
        continue;
      }

      await app.documents('api::career-job.career-job').create({
        data: buildPayload(job),
        status: 'published',
      });
      console.log(`Created published career job: ${job.slug}`);
    }

    console.log('Career jobs seed complete.');
  } finally {
    await app.destroy();
  }

  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
