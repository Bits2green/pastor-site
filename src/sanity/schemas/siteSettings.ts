import { defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'siteTitle',
      title: 'Site Title',
      type: 'string',
      initialValue: 'Pastor Samuel Macharia Ministries',
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
    }),
    defineField({
      name: 'heroFeatured',
      title: 'Hero Featured Resource',
      type: 'reference',
      to: [
        { type: 'sermon' },
        { type: 'book' },
        { type: 'course' },
        { type: 'readingPlan' },
      ],
    }),
    defineField({
      name: 'heroCTAs',
      title: 'Hero CTAs',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'text', type: 'string', title: 'Button Text' },
            { name: 'url', type: 'url', title: 'Link' },
            { name: 'variant', type: 'string', title: 'Style', options: { list: ['primary', 'secondary', 'outline'] } },
          ],
        },
      ],
    }),
    defineField({
      name: 'impactStats',
      title: 'Impact Statistics',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'number', type: 'string', title: 'Number (e.g., "14+")' },
            { name: 'label', type: 'string', title: 'Label (e.g., "Nations")' },
          ],
        },
      ],
      validation: (Rule) => Rule.max(4),
    }),
    defineField({
      name: 'impactBackgroundImage',
      title: 'Impact Section Background Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'donateCTA',
      title: 'Donate CTA Text',
      type: 'text',
      rows: 3,
      initialValue: 'Our resources are 100% free, thanks to people like you.',
    }),
    defineField({
      name: 'donateUrl',
      title: 'Donate Link',
      type: 'url',
    }),
    defineField({
      name: 'missionStatement',
      title: 'Mission Statement (Footer)',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social Media Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'platform', type: 'string', title: 'Platform', options: { list: ['youtube', 'instagram', 'facebook', 'twitter', 'tiktok', 'spotify', 'apple-podcasts', 'google-podcasts', 'rumble', 'gab', 'truth-social'] } },
            { name: 'url', type: 'url', title: 'Profile URL' },
          ],
        },
      ],
    }),
    defineField({
      name: 'footerColumns',
      title: 'Footer Link Columns',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'heading', type: 'string', title: 'Column Heading' },
            { name: 'links', type: 'array', of: [{ type: 'object', fields: [{ name: 'text', type: 'string' }, { name: 'url', type: 'url' }] }] },
          ],
        },
      ],
    }),
    defineField({
      name: 'newsletterForm',
      title: 'Newsletter Form Settings',
      type: 'object',
      fields: [
        { name: 'heading', type: 'string', title: 'Form Heading' },
        { name: 'subtext', type: 'text', title: 'Subtext', rows: 2 },
        { name: 'frequencyOptions', type: 'array', of: [{ type: 'object', fields: [{ name: 'value', type: 'string' }, { name: 'label', type: 'string' }] }] },
      ],
    }),
  ],
})