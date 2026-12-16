import { Info } from 'lucide-react';
import { defineField, defineType } from 'sanity';

export const ABOUT_PAGE_TYPE = 'aboutPage';

export const aboutPageType = defineType({
  name: ABOUT_PAGE_TYPE,
  title: 'About Page',
  type: 'document',
  icon: Info,
  fields: [
    defineField({
      name: 'title',
      title: 'Page title',
      type: 'string',
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: 'intro',
      title: 'Introduction',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.max(300),
    }),
    defineField({
      name: 'mission',
      title: 'Mission',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required().max(500),
    }),
    defineField({
      name: 'vision',
      title: 'Vision',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required().max(500),
    }),
    defineField({
      name: 'teamHeading',
      title: 'Team section heading',
      type: 'string',
      initialValue: 'Meet the team',
      validation: (rule) => rule.max(80),
    }),
  ],
  preview: {
    select: { title: 'title' },
    prepare: ({ title }) => ({ title: title ?? 'About Page' }),
  },
});
