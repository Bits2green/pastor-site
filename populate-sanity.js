import { createClient } from '@sanity/client'
import fs from 'fs'

// Load env
const env = fs.readFileSync('.env', 'utf-8')
env.split('\n').forEach(line => {
  const [key, ...val] = line.split('=')
  if (key && val.length) process.env[key.trim()] = val.join('=').trim()
})

const client = createClient({
  projectId: process.env.SANITY_PROJECT_ID,
  dataset: process.env.SANITY_DATASET,
  apiVersion: '2024-01-01',
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
})

async function populate() {
  console.log('🚀 Populating Sanity...')

  // 1. Site Settings (singleton)
  console.log('📝 Creating Site Settings...')
  const siteSettings = {
    _type: 'siteSettings',
    _id: 'siteSettings',
    siteTitle: 'Pastor Samuel Macharia Ministries',
    tagline: 'Disciplining Nations Through Biblical Teaching',
    missionStatement: 'Dedicated to preaching the uncompromising Word of God, winning souls, making disciples, and raising Kingdom leaders across nations.',
    heroCTAs: [
      { text: 'Watch Youtube Channel', url: 'https://www.youtube.com/@SOLDOUTMINISTRY', variant: 'primary' },
      { text: 'Reserve New Book', url: '/books/the-right-match', variant: 'secondary' },
    ],
    impactStats: [
      { number: '8+', label: 'Years in Ministry' },
      { number: '50K+', label: 'Lives Impacted' },
      { number: '1', label: 'Published Book' },
      { number: '14+', label: 'Nations Reached' },
    ],
    donateCTA: 'Our resources are 100% free, thanks to people like you.',
    donateUrl: '/donate',
    socialLinks: [
      { platform: 'youtube', url: 'https://www.youtube.com/@SOLDOUTMINISTRY' },
      { platform: 'instagram', url: 'https://instagram.com/soldoutministry' },
      { platform: 'facebook', url: 'https://facebook.com/soldoutministry' },
    ],
    footerColumns: [
      {
        heading: 'Ministry',
        links: [
          { text: 'About Pastor Samuel', url: '/about' },
          { text: 'International Ministries', url: '/about#international' },
          { text: 'Testimonies', url: '/about#testimonies' },
          { text: 'Soldout Ministry', url: '/about#soldout' },
          { text: 'Booking Request', url: '/about#booking' },
        ],
      },
      {
        heading: 'Resources',
        links: [
          { text: 'Blog', url: '/blog' },
          { text: 'Prayer & Fasting', url: '/prayer' },
          { text: 'Podcast', url: '/podcast' },
          { text: 'Reading Plans', url: '/reading-plans' },
          { text: 'E-Courses', url: '/courses' },
          { text: 'Books', url: '/books' },
          { text: 'Churches & Groups', url: '/resources#churches' },
        ],
      },
      {
        heading: 'Give',
        links: [
          { text: 'Donate', url: '/donate' },
          { text: 'Charity Projects', url: '/donate#charity' },
        ],
      },
      {
        heading: 'Contact',
        links: [
          { text: 'Contact Us', url: '/contact' },
          { text: 'Prayer Requests', url: '/contact#prayer' },
        ],
      },
    ],
    newsletterForm: {
      heading: 'Stay Connected',
      subtext: 'Receive weekly encouragement, new resource alerts, and ministry updates.',
      frequencyOptions: [
        { value: 'weekly', label: 'Weekly Digest' },
        { value: 'daily', label: 'Daily Devotional' },
        { value: 'events', label: 'Event Announcements' },
      ],
    },
  }

  await client.createIfNotExists(siteSettings)
  console.log('✅ Site Settings created')

  // 2. Book: The Right Match
  console.log('📚 Creating Book...')
  const book = {
    _type: 'book',
    title: 'The Right Match',
    slug: { current: 'the-right-match' },
    subtitle: 'A Guide to Choosing the Right Marriage Partner',
    description: `Finding a spouse is not just about finding someone you are attracted to. It is about making one of life's most important choices wisely. What should you look for in a potential spouse? How do you distinguish attraction from genuine compatibility?

Because choosing a spouse is too important to leave to feelings alone.`,
    purchaseUrl: 'https://soldoutministry.church/books/the-right-match',
    freeDownloadUrl: null,
    isbn: '978-9966-XXX-XX-X',
    pageCount: 180,
    publishedDate: '2026-12-04',
    featured: true,
    order: 1,
  }
  await client.createIfNotExists({ ...book, _id: 'book-the-right-match' })
  console.log('✅ Book created')

  // 3. Events
  console.log('📅 Creating Events...')

  const event1 = {
    _type: 'event',
    title: 'At His Feet with Minister Blessing Wesa',
    slug: { current: 'at-his-feet-nov-2026' },
    startDate: '2026-11-27T21:30:00+03:00',
    endDate: '2026-11-28T06:00:00+03:00',
    location: 'Soldout Ministry, Biashara Plaza Rooftop, Moi Avenue, Nairobi',
    isOnline: false,
    description: 'Theme: Another Helper. Guest Minister: Pastor Sam Macharia. A night of radical prayer, worship and divine encounter.',
    registrationUrl: null,
    featured: true,
    order: 1,
  }

  const event2 = {
    _type: 'event',
    title: 'Singles Dinner with Pastors Samuel & Brenda Macharia',
    slug: { current: 'singles-dinner-dec-2026' },
    startDate: '2026-12-04T18:00:00+03:00',
    endDate: '2026-12-04T22:00:00+03:00',
    location: 'Biashara Plaza Rooftop, Moi Avenue, Nairobi',
    isOnline: false,
    description: 'Theme: The Right Match. Elegant & Decent Dress Code. Includes official launch of The Right Match book. Entry: KSh 1,000/- (M-Pesa 0700 595 823)',
    registrationUrl: null,
    featured: true,
    order: 2,
  }

  await client.createIfNotExists({ ...event1, _id: 'event-at-his-feet-2026' })
  await client.createIfNotExists({ ...event2, _id: 'event-singles-dinner-2026' })
  console.log('✅ Events created')

  console.log('🎉 All content populated successfully!')
}

populate().catch(console.error)