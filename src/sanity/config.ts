import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'
import { queries } from './queries'

export const sanityConfig = {
  projectId: import.meta.env.SANITY_PROJECT_ID || 'your-project-id',
  dataset: import.meta.env.SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: import.meta.env.PROD,
}

export const sanityClient = createClient(sanityConfig)
export { queries }

const builder = imageUrlBuilder(sanityClient)

export function urlFor(source: any) {
  return builder.image(source)
}