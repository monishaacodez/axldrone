import pluginPkg from '../../package.json';
import { PLUGIN_ID } from './pluginId';

const pluginName = pluginPkg.strapi.name;

export default {
  register(app: { registerPlugin: (config: Record<string, unknown>) => void }) {
    app.registerPlugin({
      id: PLUGIN_ID,
      name: pluginName,
      isReady: true,
    });
  },
  bootstrap() {},
  async registerTrads({
    locales,
  }: {
    locales: string[];
  }) {
    const importedTrads = await Promise.all(
      locales.map(async (locale) => {
        try {
          const { default: data } = await import(`./translations/${locale}.json`);
          return { data, locale };
        } catch {
          return { data: {}, locale };
        }
      }),
    );
    return importedTrads;
  },
};
