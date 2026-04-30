// src/utils/deepPopulate.ts

export const getDeepPopulate = (
  uid: string,
  strapi: any,
  depth = 3,
  visited = new Set()
): any => {
  // Use '*' for the final depth to satisfy polymorphic requirements
  if (visited.has(uid) || depth <= 0) return '*';

  visited.add(uid);

  const model = strapi.getModel(uid);
  if (!model) return '*';

  const populate: any = {};

  const ignoreFields = [
    'createdBy',
    'updatedBy',
    'localizations',
    'createdAt',
    'updatedAt',
    'publishedAt',
    'related', // 👈 ADD THIS: Prevents the "Invalid key related" error
    'folder'   // 👈 ADD THIS: Prevents issues with media folders
  ];

  for (const [key, attr] of Object.entries(model.attributes)) {
    const attribute: any = attr;

    if (ignoreFields.includes(key)) continue;

    if (attribute.type === 'relation') {
      populate[key] = {
        populate: getDeepPopulate(attribute.target, strapi, depth - 1, visited),
      };
    }

    else if (attribute.type === 'component') {
      // Fresh visited set so recursive components (e.g. shared.menu-item) populate at every depth
      populate[key] = {
        populate: getDeepPopulate(attribute.component, strapi, depth - 1, new Set()),
      };
    }

    else if (attribute.type === 'dynamiczone') {
      populate[key] = {
        on: attribute.components.reduce((acc: any, comp: string) => {
          acc[comp] = {
            populate: getDeepPopulate(comp, strapi, depth - 1, visited),
          };
          return acc;
        }, {}),
      };
    }

    else if (attribute.type === 'media') {
      // ✅ Use true instead of '*' for media to avoid internal field errors
      populate[key] = true;
    }
  }

  return populate;
};