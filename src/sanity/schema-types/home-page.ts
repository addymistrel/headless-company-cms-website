import { House } from 'lucide-react';
import { defineField, defineType } from 'sanity';

export const HOME_PAGE_TYPE = 'homePage';

const LINK_PATTERN = /^(\/(?!\/)|https?:\/\/)/;

const callToActionField = (name: string, title: string): ReturnType<typeof defineField> =>
  defineField({
    name,
    title,
    type: 'object',
    group: 'hero',
    options: { collapsible: true, collapsed: false },
    fields: [
      defineField({
        name: 'label',
        title: 'Label',
        type: 'string',
        validation: (rule) => rule.max(40),
      }),
      defineField({
        name: 'href',
        title: 'Link',
        description: 'A page on this site such as /contact, or a full https:// URL.',
        type: 'string',
        validation: (rule) =>
          rule.custom((value?: string) =>
            !value || LINK_PATTERN.test(value)
              ? true
              : 'Use a path like /contact or an https:// URL',
          ),
      }),
    ],
  });

export const homePageType = defineType({
  name: HOME_PAGE_TYPE,
  title: 'Home Page',
  type: 'document',
  icon: House,
  groups: [
    { name: 'hero', title: 'Banner', default: true },
    { name: 'sections', title: 'Sections' },
  ],
  fields: [
    defineField({
      name: 'heroTitle',
      title: 'Banner title',
      type: 'string',
      group: 'hero',
      validation: (rule) => rule.required().max(100),
    }),
    defineField({
      name: 'heroSubtitle',
      title: 'Banner subtitle',
      type: 'text',
      rows: 3,
      group: 'hero',
      validation: (rule) => rule.required().max(240),
    }),
    callToActionField('primaryCta', 'Primary button'),
    callToActionField('secondaryCta', 'Secondary button'),
    defineField({
      name: 'heroImage',
      title: 'Banner image',
      type: 'image',
      group: 'hero',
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
      name: 'servicesHeading',
      title: 'Services section heading',
      type: 'string',
      group: 'sections',
      initialValue: 'What we do',
      validation: (rule) => rule.max(80),
    }),
    defineField({
      name: 'postsHeading',
      title: 'Blog section heading',
      type: 'string',
      group: 'sections',
      initialValue: 'Latest from the blog',
      validation: (rule) => rule.max(80),
    }),
  ],
  preview: {
    select: { title: 'heroTitle', media: 'heroImage' },
    prepare: ({ title, media }) => ({ title: title ?? 'Home Page', subtitle: 'Home Page', media }),
  },
});
