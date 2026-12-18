import { House, Info, Mail, Settings } from 'lucide-react';
import type { ComponentType } from 'react';

import { ABOUT_PAGE_TYPE } from './schema-types/about-page';
import { CONTACT_PAGE_TYPE } from './schema-types/contact-page';
import { HOME_PAGE_TYPE } from './schema-types/home-page';
import { SITE_SETTINGS_TYPE } from './schema-types/site-settings';

export interface ISingleton {
  readonly type: string;
  readonly title: string;
  readonly icon: ComponentType;
}

export const SINGLETONS: readonly ISingleton[] = [
  { type: SITE_SETTINGS_TYPE, title: 'Site Settings', icon: Settings },
  { type: HOME_PAGE_TYPE, title: 'Home Page', icon: House },
  { type: ABOUT_PAGE_TYPE, title: 'About Page', icon: Info },
  { type: CONTACT_PAGE_TYPE, title: 'Contact Page', icon: Mail },
];

export const SINGLETON_TYPES: ReadonlySet<string> = new Set(SINGLETONS.map(({ type }) => type));

export const SINGLETON_ALLOWED_ACTIONS: ReadonlySet<string> = new Set([
  'publish',
  'discardChanges',
  'restore',
]);
