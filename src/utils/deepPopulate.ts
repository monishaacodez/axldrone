// src/utils/deepPopulate.ts

export const getDeepPopulate = (
  uid: string,
  strapi: any,
  depth = 3,
  visited = new Set()
): any => {

  if (visited.has(uid) || depth <= 0) return true;

  visited.add(uid);

  const model = strapi.getModel(uid);
  if (!model) return true;

  const populate: any = {};

  const ignoreFields = [
    'createdBy',
    'updatedBy',
    'localizations',
    'createdAt',
    'updatedAt',
    'publishedAt'
  ];

  for (const [key, attr] of Object.entries(model.attributes)) {
    const attribute: any = attr;

    // 🚨 skip system + dangerous fields
    if (ignoreFields.includes(key)) continue;

    if (attribute.type === 'relation') {
      populate[key] = {
        populate: getDeepPopulate(attribute.target, strapi, depth - 1, visited),
      };
    }

    else if (attribute.type === 'component') {
      populate[key] = {
        populate: getDeepPopulate(attribute.component, strapi, depth - 1, visited),
      };
    }

    else if (attribute.type === 'dynamiczone') {
      populate[key] = {
        populate: attribute.components.reduce((acc: any, comp: string) => {
          acc[comp] = {
            populate: getDeepPopulate(comp, strapi, depth - 1, visited),
          };
          return acc;
        }, {}),
      };
    }

    else if (attribute.type === 'media') {
      populate[key] = true;
    }
  }

  return populate;
};