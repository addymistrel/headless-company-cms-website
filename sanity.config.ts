import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';

import { schemaTypes } from './src/sanity/schema-types';
import { CONTACT_MESSAGE_TYPE } from './src/sanity/schema-types/contact-message';
import { SINGLETON_ALLOWED_ACTIONS, SINGLETON_TYPES } from './src/sanity/singletons';
import { structure } from './src/sanity/structure';

export default defineConfig({
  name: 'default',
  title: 'Company Website CMS',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? '',
  dataset: process.env.SANITY_STUDIO_DATASET ?? 'production',
  plugins: [structureTool({ structure })],
  schema: {
    types: schemaTypes,
    templates: (templates) =>
      templates.filter(
        ({ schemaType }) => !SINGLETON_TYPES.has(schemaType) && schemaType !== CONTACT_MESSAGE_TYPE,
      ),
  },
  document: {
    actions: (actions, { schemaType }) =>
      SINGLETON_TYPES.has(schemaType)
        ? actions.filter(({ action }) => action && SINGLETON_ALLOWED_ACTIONS.has(action))
        : actions,
  },
});
