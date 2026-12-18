import { Mail } from 'lucide-react';
import { defineField, defineType } from 'sanity';

export const CONTACT_MESSAGE_TYPE = 'contactMessage';

export const CONTACT_MESSAGE_STATUSES = [
  { title: 'New', value: 'new' },
  { title: 'Read', value: 'read' },
  { title: 'Replied', value: 'replied' },
] as const;

export const contactMessageType = defineType({
  name: CONTACT_MESSAGE_TYPE,
  title: 'Contact Message',
  type: 'document',
  icon: Mail,
  fields: [
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: { list: [...CONTACT_MESSAGE_STATUSES], layout: 'radio', direction: 'horizontal' },
      initialValue: 'new',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'name', title: 'Name', type: 'string', readOnly: true }),
    defineField({ name: 'email', title: 'Email', type: 'string', readOnly: true }),
    defineField({ name: 'message', title: 'Message', type: 'text', rows: 8, readOnly: true }),
    defineField({
      name: 'submittedAt',
      title: 'Submitted at',
      type: 'datetime',
      readOnly: true,
    }),
  ],
  orderings: [
    {
      title: 'Newest first',
      name: 'submittedAtDesc',
      by: [{ field: 'submittedAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: { title: 'name', subtitle: 'email', status: 'status' },
    prepare: ({ title, subtitle, status }) => ({
      title: title ?? 'Unknown sender',
      subtitle: [status?.toUpperCase(), subtitle].filter(Boolean).join(' · '),
    }),
  },
});
