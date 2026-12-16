import { Settings } from 'lucide-react';
import { defineField, defineType } from 'sanity';

export const SITE_SETTINGS_TYPE = 'siteSettings';

export const siteSettingsType = defineType({
  name: SITE_SETTINGS_TYPE,
  title: 'Site Settings',
  type: 'document',
  icon: Settings,
  fields: [
    defineField({
      name: 'companyName',
      title: 'Company name',
      type: 'string',
      validation: (rule) => rule.required().max(60),
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative text',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'description',
      title: 'Site description',
      description: 'Used for search engines and link previews.',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.max(160),
    }),
    defineField({
      name: 'footerText',
      title: 'Footer text',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.max(200),
    }),
  ],
  preview: {
    select: { title: 'companyName', media: 'logo' },
    prepare: ({ title, media }) => ({ title: title ?? 'Site Settings', media }),
  },
});
