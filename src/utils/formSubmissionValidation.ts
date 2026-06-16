import { errors } from '@strapi/utils';

const { ApplicationError } = errors;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function trimString(value: unknown, maxLen = 500) {
  const s = typeof value === 'string' ? value.trim() : '';
  if (!s) return '';
  return s.length > maxLen ? s.slice(0, maxLen) : s;
}

export function requireString(value: unknown, label: string, maxLen = 500) {
  const s = trimString(value, maxLen);
  if (!s) throw new ApplicationError(`${label} is required.`);
  return s;
}

export function requireEmail(value: unknown) {
  const s = requireString(value, 'Email', 254).toLowerCase();
  if (!EMAIL_RE.test(s)) throw new ApplicationError('Enter a valid email address.');
  return s;
}

export function requirePhone(value: unknown, label = 'Mobile') {
  const raw = requireString(value, label, 32);
  const digits = raw.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 15) {
    throw new ApplicationError(`${label} must be 8–15 digits.`);
  }
  return raw;
}

export function requireConsent(value: unknown) {
  if (value !== true) {
    throw new ApplicationError('Privacy consent is required.');
  }
}

export type CareerApplicationInput = {
  jobTitle: string;
  jobSlug: string;
  fullName: string;
  qualification: string;
  experience: string;
  email: string;
  mobile: string;
  currentCity: string;
  currentCTC: string;
  resumeFileName: string;
  consent: boolean;
};

export function sanitizeCareerApplication(data: Record<string, unknown>): CareerApplicationInput {
  return {
    jobTitle: requireString(data.jobTitle, 'Job title', 200),
    jobSlug: trimString(data.jobSlug, 120),
    fullName: requireString(data.fullName, 'Full name', 200),
    qualification: requireString(data.qualification, 'Qualification', 200),
    experience: requireString(data.experience, 'Work experience', 50),
    email: requireEmail(data.email),
    mobile: requirePhone(data.mobile, 'Mobile'),
    currentCity: trimString(data.currentCity, 120),
    currentCTC: trimString(data.currentCTC, 80),
    resumeFileName: trimString(data.resumeFileName, 255),
    consent: (() => {
      requireConsent(data.consent);
      return true;
    })(),
  };
}

export type SupportDownloadInput = {
  name: string;
  email: string;
  mobile: string;
  productTitle: string;
};

export function sanitizeSupportDownloadInquiry(
  data: Record<string, unknown>,
): SupportDownloadInput {
  return {
    name: requireString(data.name, 'Name', 200),
    email: requireEmail(data.email),
    mobile: requirePhone(data.mobile, 'Mobile'),
    productTitle: trimString(data.productTitle, 200),
  };
}

const COUNTRY_VALUES = new Set(['India', 'United States', 'United Kingdom', 'Other']);
const INQUIRY_TYPE_VALUES = new Set(['General', 'Sales', 'Support']);

function pickEnum(value: unknown, allowed: Set<string>) {
  const text = typeof value === 'string' ? value.trim() : '';
  return allowed.has(text) ? text : undefined;
}

export type RequestQuoteInquiryInput = {
  fullName: string;
  designation: string;
  phone: string;
  email: string;
  companyName: string;
  country?: string;
  inquiryType?: string;
  message: string;
  consent: boolean;
  sourcePageUrl: string;
};

export function sanitizeRequestQuoteInquiry(
  data: Record<string, unknown>,
): RequestQuoteInquiryInput {
  const country = pickEnum(data.country, COUNTRY_VALUES);
  const inquiryType = pickEnum(data.inquiryType, INQUIRY_TYPE_VALUES);

  return {
    fullName: trimString(data.fullName, 200),
    designation: trimString(data.designation, 200),
    phone: requirePhone(data.phone, 'Phone'),
    email: requireEmail(data.email),
    companyName: trimString(data.companyName, 200),
    ...(country ? { country } : {}),
    ...(inquiryType ? { inquiryType } : {}),
    message: trimString(data.message, 5000),
    sourcePageUrl: trimString(data.sourcePageUrl, 2000),
    consent: (() => {
      requireConsent(data.consent);
      return true;
    })(),
  };
}
