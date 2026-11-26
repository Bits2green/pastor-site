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

async function uploadImages() {
  console.log('🚀 Uploading images to Sanity...')

  // Define image uploads with their target document + field
  const uploads = [
    // Site Settings - logo
    { file: 'public/images/logo.webp', docId: 'siteSettings', field: 'logo', label: 'Logo (webp)' },
    // Site Settings - impact background
    { file: 'public/images/prayer.jpeg', docId: 'siteSettings', field: 'impactBackgroundImage', label: 'Impact Background (prayer)' },
    // Book - cover
    { file: 'public/images/the-right-match-book.png', docId: 'book-the-right-match', field: 'coverImage', label: 'Book Cover' },
    // Events - posters
    { file: 'public/images/at-his-feet-poster.png', docId: 'event-at-his-feet-2026', field: 'coverImage', label: 'At His Feet Poster' },
    { file: 'public/images/singles-dinner-poster.png', docId: 'event-singles-dinner-2026', field: 'coverImage', label: 'Singles Dinner Poster' },
    // Gallery / general images (attach as standalone assets for future use)
    { file: 'public/images/pastor-samuel.jpg', label: 'Pastor Samuel Portrait', standalone: true },
    { file: 'public/images/Fellowship.jpeg', label: 'Fellowship', standalone: true },
    { file: 'public/images/Ministering.jpeg', label: 'Ministering', standalone: true },
    { file: 'public/images/declaring.jpeg', label: 'Declaring', standalone: true },
    { file: 'public/images/gallery-1.jpeg', label: 'Gallery 1', standalone: true },
    { file: 'public/images/gallery-2.jpeg', label: 'Gallery 2', standalone: true },
  ]

  for (const u of uploads) {
    try {
      if (!fs.existsSync(u.file)) {
        console.log(`  ⚠️ Skipping ${u.label}: file not found`)
        continue
      }

      // Upload the asset
      const asset = await client.assets.upload('image', fs.createReadStream(u.file), {
        filename: u.file.split('/').pop(),
        contentType: u.file.endsWith('.png') ? 'image/png' : u.file.endsWith('.jpg') || u.file.endsWith('.jpeg') ? 'image/jpeg' : 'image/webp',
      })
      console.log(`  ✅ Uploaded ${u.label}: ${asset._id}`)

      // Attach to document if specified
      if (u.docId) {
        await client.patch(u.docId).set({
          [u.field]: { _type: 'image', asset: { _ref: asset._id, _type: 'reference' } },
        }).commit()
        console.log(`  🔗 Attached ${u.label} to ${u.docId}.${u.field}`)
      }
    } catch (err) {
      console.error(`  ❌ Error with ${u.label}:`, err.message)
    }
  }

  console.log('🎉 All images uploaded!')
}

uploadImages().catch(console.error)
