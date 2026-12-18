import type { SchemaTypeDefinition } from 'sanity';

import { aboutPageType } from './about-page';
import { blogPostType } from './blog-post';
import { contactMessageType } from './contact-message';
import { contactPageType } from './contact-page';
import { homePageType } from './home-page';
import { serviceType } from './service';
import { siteSettingsType } from './site-settings';
import { teamMemberType } from './team-member';

export const schemaTypes: SchemaTypeDefinition[] = [
  siteSettingsType,
  homePageType,
  aboutPageType,
  serviceType,
  teamMemberType,
  blogPostType,
  contactPageType,
  contactMessageType,
];
