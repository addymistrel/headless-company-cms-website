import { FileText } from 'lucide-react';
import { defineArrayMember, defineField, defineType } from 'sanity';

import { TEAM_MEMBER_TYPE } from './team-member';

export const BLOG_POST_TYPE = 'blogPost';

const altTextField = defineField({
  name: 'alt',
  title: 'Alternative text',
  type: 'string',
  validation: (rule) => rule.required(),
});

export const blogPostType = defineType({
  name: BLOG_POST_TYPE,
  title: 'Blog Post',
  type: 'document',
  icon: FileText,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'meta', title: 'Details' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.required().max(120),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      description: 'The URL of the post: /blog/your-slug',
      type: 'slug',
      group: 'meta',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'reference',
      group: 'meta',
      to: [{ type: TEAM_MEMBER_TYPE }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
      group: 'meta',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Preview text',
      description: 'Shown on the blog list and in search results.',
      type: 'text',
      rows: 3,
      group: 'content',
      validation: (rule) => rule.required().max(220),
    }),
    defineField({
      name: 'mainImage',
      title: 'Cover image',
      type: 'image',
      group: 'content',
      options: { hotspot: true },
      fields: [altTextField],
    }),
    defineField({
      name: 'body',
      title: 'Content',
      type: 'array',
      group: 'content',
      of: [
        defineArrayMember({ type: 'block' }),
        defineArrayMember({ type: 'image', options: { hotspot: true }, fields: [altTextField] }),
      ],
      validation: (rule) => rule.required(),
    }),
  ],
  orderings: [
    {
      title: 'Newest first',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: { title: 'title', author: 'author.name', date: 'publishedAt', media: 'mainImage' },
    prepare: ({ title, author, date, media }) => ({
      title,
      subtitle: [author, date?.slice(0, 10)].filter(Boolean).join(' · '),
      media,
    }),
  },
});
