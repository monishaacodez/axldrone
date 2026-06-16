import type { Core } from '@strapi/strapi';

type InquiryRecord = {
  fullName?: string | null;
  designation?: string | null;
  phone?: string | null;
  email?: string | null;
  companyName?: string | null;
  country?: string | null;
  inquiryType?: string | null;
  message?: string | null;
  sourcePageUrl?: string | null;
  consent?: boolean | null;
};

function pickValue(value: unknown) {
  if (value == null) return '';
  const text = String(value).trim();
  return text || '—';
}

function buildPlainText(inquiry: InquiryRecord) {
  return [
    'New contact form submission',
    '',
    `Full Name: ${pickValue(inquiry.fullName)}`,
    `Designation: ${pickValue(inquiry.designation)}`,
    `Phone: ${pickValue(inquiry.phone)}`,
    `Email: ${pickValue(inquiry.email)}`,
    `Company: ${pickValue(inquiry.companyName)}`,
    `Country: ${pickValue(inquiry.country)}`,
    `Inquiry Type: ${pickValue(inquiry.inquiryType)}`,
    `Source Page: ${pickValue(inquiry.sourcePageUrl)}`,
    `Consent: ${inquiry.consent ? 'Yes' : 'No'}`,
    '',
    'Message:',
    pickValue(inquiry.message),
  ].join('\n');
}

function buildHtml(inquiry: InquiryRecord) {
  const rows = [
    ['Full Name', pickValue(inquiry.fullName)],
    ['Designation', pickValue(inquiry.designation)],
    ['Phone', pickValue(inquiry.phone)],
    ['Email', pickValue(inquiry.email)],
    ['Company', pickValue(inquiry.companyName)],
    ['Country', pickValue(inquiry.country)],
    ['Inquiry Type', pickValue(inquiry.inquiryType)],
    ['Source Page', pickValue(inquiry.sourcePageUrl)],
    ['Consent', inquiry.consent ? 'Yes' : 'No'],
    ['Message', pickValue(inquiry.message)],
  ];

  const tableRows = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;border:1px solid #e5e7eb;font-weight:600;">${label}</td><td style="padding:8px 12px;border:1px solid #e5e7eb;">${value}</td></tr>`
    )
    .join('');

  return `
    <div style="font-family:Arial,sans-serif;color:#111827;">
      <h2 style="margin:0 0 16px;">New contact form submission</h2>
      <table style="border-collapse:collapse;width:100%;max-width:640px;">${tableRows}</table>
    </div>
  `;
}

export async function resolveContactNotificationEmail(strapi: Core.Strapi) {
  const contact = (await strapi.db.query('api::contact.contact').findOne({
    select: ['notificationEmail'],
  })) as { notificationEmail?: string | null } | null;

  if (contact?.notificationEmail?.trim()) {
    return contact.notificationEmail.trim();
  }

  const envEmail = process.env.CONTACT_NOTIFICATION_EMAIL?.trim();
  if (envEmail) return envEmail;

  const author = (await strapi.db.query('api::author.author').findOne({
    where: {
      email: {
        $notNull: true,
        $ne: '',
      },
    },
    select: ['email'],
    orderBy: { id: 'asc' },
  })) as { email?: string | null } | null;

  if (author?.email?.trim()) {
    return author.email.trim();
  }

  return '';
}

export async function sendContactInquiryEmail(
  strapi: Core.Strapi,
  inquiry: InquiryRecord,
  options: { subjectPrefix?: string } = {},
) {
  const to = await resolveContactNotificationEmail(strapi);
  if (!to) {
    strapi.log.warn(
      'Contact inquiry saved but no notification email is configured (Contact → notificationEmail, CONTACT_NOTIFICATION_EMAIL, or Author email).'
    );
    return;
  }

  const submitterName = pickValue(inquiry.fullName);
  const submitterEmail = pickValue(inquiry.email);
  const prefix = options.subjectPrefix?.trim() || 'New contact inquiry';
  const subject =
    submitterName !== '—'
      ? `${prefix} from ${submitterName}`
      : prefix;

  await strapi.plugin('email').service('email').send({
    to,
    replyTo: submitterEmail !== '—' ? submitterEmail : undefined,
    subject,
    text: buildPlainText(inquiry),
    html: buildHtml(inquiry),
  });
}
