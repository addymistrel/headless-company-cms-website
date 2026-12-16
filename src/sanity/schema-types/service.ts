import { BriefcaseBusiness } from 'lucide-react';
import { defineArrayMember, defineField, defineType } from 'sanity';

export const SERVICE_TYPE = 'service';

export const CURRENCY_OPTIONS = [
  { title: 'US Dollar (USD)', value: 'USD' },
  { title: 'Euro (EUR)', value: 'EUR' },
  { title: 'British Pound (GBP)', value: 'GBP' },
  { title: 'Indian Rupee (INR)', value: 'INR' },
];

export const PRICE_UNIT_OPTIONS = [
  { title: 'Per project', value: 'project' },
  { title: 'Per month', value: 'month' },
  { title: 'Per hour', value: 'hour' },
];

const priceFields = [
  defineField({
    name: 'price',
    title: 'Starting price',
    type: 'number',
    group: 'pricing',
    validation: (rule) => rule.required().min(0),
  }),
  defineField({
    name: 'currency',
    title: 'Currency',
    type: 'string',
    group: 'pricing',
    options: { list: CURRENCY_OPTIONS, layout: 'radio', direction: 'horizontal' },
    initialValue: 'USD',
    validation: (rule) => rule.required(),
  }),
  defineField({
    name: 'priceUnit',
    title: 'Price unit',
    type: 'string',
    group: 'pricing',
    options: { list: PRICE_UNIT_OPTIONS, layout: 'radio', direction: 'horizontal' },
    initialValue: 'project',
    validation: (rule) => rule.required(),
  }),
];

const contentFields = [
  defineField({
    name: 'title',
    title: 'Title',
    type: 'string',
    group: 'content',
    validation: (rule) => rule.required().max(80),
  }),
  defineField({
    name: 'description',
    title: 'Description',
    type: 'text',
    rows: 4,
    group: 'content',
    validation: (rule) => rule.required().max(400),
  }),
  defineField({
    name: 'features',
    title: 'What is included',
    type: 'array',
    group: 'content',
    of: [defineArrayMember({ type: 'string', validation: (rule) => rule.max(80) })],
    validation: (rule) => rule.max(8),
  }),
  defineField({
    name: 'image',
    title: 'Image',
    type: 'image',
    group: 'content',
    options: { hotspot: true },
    fields: [
      defineField({
        name: 'alt',
        title: 'Alternative text',
        type: 'string',
        validation: (rule) => rule.required(),
      }),
    ],
    validation: (rule) => rule.required(),
  }),
];

const displayFields = [
  defineField({
    name: 'isHighlighted',
    title: 'Highlight on home page',
    type: 'boolean',
    group: 'display',
    initialValue: false,
  }),
  defineField({
    name: 'order',
    title: 'Display order',
    description: 'Lower numbers appear first.',
    type: 'number',
    group: 'display',
    initialValue: 0,
    validation: (rule) => rule.integer().min(0),
  }),
];

export const serviceType = defineType({
  name: SERVICE_TYPE,
  title: 'Service',
  type: 'document',
  icon: BriefcaseBusiness,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'pricing', title: 'Pricing' },
    { name: 'display', title: 'Display' },
  ],
  fields: [...contentFields, ...priceFields, ...displayFields],
  orderings: [
    {
      title: 'Display order',
      name: 'orderAsc',
      by: [
        { field: 'order', direction: 'asc' },
        { field: 'title', direction: 'asc' },
      ],
    },
  ],
  preview: {
    select: { title: 'title', price: 'price', currency: 'currency', media: 'image' },
    prepare: ({ title, price, currency, media }) => ({
      title,
      subtitle: price === undefined ? 'No price set' : `From ${price} ${currency ?? ''}`.trim(),
      media,
    }),
  },
});
