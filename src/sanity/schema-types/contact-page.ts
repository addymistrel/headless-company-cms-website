import { Mail } from 'lucide-react';
import { defineField, defineType } from 'sanity';

export const CONTACT_PAGE_TYPE = 'contactPage';

export const contactPageType = defineType({
  name: CONTACT_PAGE_TYPE,
  title: 'Contact Page',
  type: 'document',
  icon: Mail,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'details', title: 'Contact details' },
    { name: 'form', title: 'Form' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Page title',
      type: 'string',
      group: 'content',
      initialValue: 'Get in touch',
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: 'intro',
      title: 'Intro',
      type: 'text',
      rows: 3,
      group: 'content',
      validation: (rule) => rule.max(240),
    }),
    defineField({
      name: 'email',
      title: 'Email address',
      type: 'string',
      group: 'details',
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: 'phone',
      title: 'Phone number',
      type: 'string',
      group: 'details',
      validation: (rule) => rule.max(30),
    }),
    defineField({
      name: 'address',
      title: 'Address',
      type: 'text',
      rows: 3,
      group: 'details',
      validation: (rule) => rule.max(200),
    }),
    defineField({
      name: 'formHeading',
      title: 'Form heading',
      type: 'string',
      group: 'form',
      initialValue: 'Send us a message',
      validation: (rule) => rule.max(80),
    }),
    defineField({
      name: 'successMessage',
      title: 'Success message',
      description: 'Shown after a visitor sends the form.',
      type: 'text',
      rows: 2,
      group: 'form',
      initialValue: 'Thanks for reaching out. We will get back to you soon.',
      validation: (rule) => rule.max(200),
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Contact Page' }),
  },
});
