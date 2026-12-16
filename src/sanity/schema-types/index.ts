import type { SchemaTypeDefinition } from 'sanity';

import { serviceType } from './service';
import { siteSettingsType } from './site-settings';

export const schemaTypes: SchemaTypeDefinition[] = [siteSettingsType, serviceType];
