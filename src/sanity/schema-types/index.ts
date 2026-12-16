import type { SchemaTypeDefinition } from 'sanity';

import { aboutPageType } from './about-page';
import { serviceType } from './service';
import { siteSettingsType } from './site-settings';
import { teamMemberType } from './team-member';

export const schemaTypes: SchemaTypeDefinition[] = [
  siteSettingsType,
  aboutPageType,
  serviceType,
  teamMemberType,
];
