import { mergeConfig } from 'vite';

export default (config :any) => {
  return mergeConfig(config, {
    server: {
      allowedHosts: [
        'protuberant-patriarchal-thuy.ngrok-free.dev'
      ],
    },
  });
};