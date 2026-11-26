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

async function removeSanityLogo() {
  console.log('🔧 Removing logo from Sanity siteSettings...')

  try {
    // Unset the logo field on siteSettings
    await client.patch('siteSettings').unset(['logo']).commit()
    console.log('✅ Removed logo from siteSettings - will now use local adaptive logos')
  } catch (err) {
    console.error('❌ Error:', err.message)
  }
}

removeSanityLogo().catch(console.error)