import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Server => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  // url: "http://192.168.0.116:1337",
  app: {
    keys: env.array('APP_KEYS'),
  },
  transfer: {
    remote: {
      enabled: env.bool('STRAPI_TRANSFER_REMOTE_ENABLED', true),
    },
  },
});

export default config;
