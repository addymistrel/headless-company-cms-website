import { Settings } from 'lucide-react';
import type { ComponentType } from 'react';

import { SITE_SETTINGS_TYPE } from './schema-types/site-settings';

export interface ISingleton {
  readonly type: string;
  readonly title: string;
  readonly icon: ComponentType;
}

export const SINGLETONS: readonly ISingleton[] = [
  { type: SITE_SETTINGS_TYPE, title: 'Site Settings', icon: Settings },
];

export const SINGLETON_TYPES: ReadonlySet<string> = new Set(SINGLETONS.map(({ type }) => type));

export const SINGLETON_ALLOWED_ACTIONS: ReadonlySet<string> = new Set([
  'publish',
  'discardChanges',
  'restore',
]);
