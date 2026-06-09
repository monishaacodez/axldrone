import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Plugin => ({
  'form-export': {
    enabled: true,
    resolve: './src/plugins/form-export',
  },
  email: {
    config: {
      provider: env('SMTP_HOST') ? 'nodemailer' : 'sendmail',
      providerOptions: env('SMTP_HOST')
        ? {
            host: env('SMTP_HOST'),
            port: env.int('SMTP_PORT', 587),
            secure: env.bool('SMTP_SECURE', false),
            auth: {
              user: env('SMTP_USERNAME'),
              pass: env('SMTP_PASSWORD'),
            },
          }
        : {},
      settings: {
        defaultFrom: env('SMTP_DEFAULT_FROM', env('SMTP_USERNAME', 'no-reply@axldrone.com')),
        defaultReplyTo: env('SMTP_DEFAULT_REPLY_TO', env('SMTP_USERNAME', 'info@axldrone.com')),
      },
    },
  },
});

export default config;
